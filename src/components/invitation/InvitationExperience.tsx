"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { storyConfig } from "@/config/story";
import { todayInTimezone, type ISODate } from "@/lib/date";
import { isUnlocked, markUnlocked, patchFirst } from "@/lib/firstPicks";
import { hasHostKey } from "@/lib/mode";
import { sendAnswers } from "@/lib/notify";
import { loadInvitation, saveInvitation } from "@/lib/storage";
import type { SavedInvitation } from "@/lib/types";
import FloatingHearts from "../ui/FloatingHearts";
import AtmosphereStep from "./AtmosphereStep";
import Confirmation from "./Confirmation";
import DateStep from "./DateStep";
import Envelope from "./Envelope";
import ExtraStep from "./ExtraStep";
import FoodBracket from "./FoodBracket";
import OfficialStep from "./OfficialStep";
import Processing from "./Processing";
import LockScreen from "./LockScreen";
import StoryStep from "./story/StoryStep";

type Stage =
  | "lock"
  | "envelope"
  | "story"
  | "date"
  | "food"
  | "atmosphere"
  | "extra"
  | "official"
  | "processing"
  | "confirmation";
const STEP_ORDER: Stage[] = ["date", "food", "atmosphere", "extra", "official"];
const TOTAL = STEP_ORDER.length;

export default function InvitationExperience() {
  const [stage, setStage] = useState<Stage>(() =>
    siteConfig.access.enabled && !isUnlocked() ? "lock" : "envelope",
  );
  const [today] = useState<ISODate>(() => todayInTimezone(siteConfig.timezone));
  const [date, setDate] = useState<ISODate>(siteConfig.inviteDate);
  const [choice, setChoice] = useState<"suggested" | "custom" | null>(null);
  const [foods, setFoods] = useState<string[]>([]);
  const [atmosphere, setAtmosphere] = useState("");
  const [extra, setExtra] = useState({ place: "", time: "", requests: "", message: "" });
  const [duels, setDuels] = useState<string[]>([]);
  const [rating, setRating] = useState(0);
  const [saved, setSaved] = useState<SavedInvitation | null>(null);
  const [storageFailed, setStorageFailed] = useState(false);
  const [sendStatus, setSendStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [hostView, setHostView] = useState(false);
  useEffect(() => setHostView(hasHostKey(window.location.search)), []);

  // Quietly emails her answers. Retries a few times in the background; she never sees any of it.
  const deliver = useCallback(async (payload: SavedInvitation) => {
    setSendStatus("sending");
    for (const wait of [0, 3000, 10000, 30000]) {
      if (wait) await new Promise((r) => setTimeout(r, wait));
      if (await sendAnswers(payload)) {
        const updated = { ...payload, notified: true };
        saveInvitation(updated);
        setSaved(updated);
        setSendStatus("sent");
        return;
      }
    }
    setSendStatus("failed");
  }, []);

  // Returning visitor: jump straight to her confirmation.
  useEffect(() => {
    const existing = loadInvitation();
    if (!existing) return;
    if (existing.notified) setSendStatus("sent");
    else void deliver(existing); // an earlier send never made it: try again quietly
    setSaved(existing);
    setDate(existing.date);
    setChoice(existing.dateChoice);
    setFoods(existing.foods);
    setAtmosphere(existing.atmosphere);
    setExtra({
      place: existing.place,
      time: existing.time,
      requests: existing.requests,
      message: existing.message,
    });
    setStage("confirmation");
  }, [deliver]);

  const go = useCallback((s: Stage) => {
    setStage(s);
    window.scrollTo({ top: 0 });
  }, []);

  const stepInfo = (s: Stage) => ({ step: STEP_ORDER.indexOf(s) + 1, total: TOTAL });

  // ── first-instinct tracking (set-once, never overwritten) ──────────────
  const onDateChange = (d: ISODate, c: "suggested" | "custom") => {
    if (d !== date || c !== choice) {
      patchFirst((p, once) => {
        once(
          "dateFirstClick",
          c === "suggested"
            ? `${d} (said yes to your day)`
            : d === siteConfig.inviteDate
              ? "tapped 'I have another date in mind...'"
              : `${d} (picked her own day)`,
        );
        p.counts.dateChanges += 1;
      });
    }
    setDate(d);
    setChoice(c);
  };
  const onFoodPick = (id: string) => {
    patchFirst((p, once) => {
      p.counts.foodClicks += 1;
      once("foodFirstClick", id);
    });
  };
  const onFoodComplete = (picked: string[], results: string[]) => {
    setFoods(picked);
    setDuels(results);
  };
  const onAtmoChange = (id: string) => {
    patchFirst((p, once) => {
      p.counts.atmoClicks += 1;
      once("atmoFirstClick", id);
    });
    setAtmosphere(id);
  };

  const submit = (signature: string) => {
    if (!choice || !foods.length || !atmosphere) return;
    patchFirst((p) => {
      p.counts.submits += 1;
    });
    const payload: SavedInvitation = {
      date,
      dateChoice: choice,
      foods,
      atmosphere,
      place: extra.place.trim(),
      time: extra.time.trim(),
      requests: extra.requests.trim(),
      message: extra.message.trim(),
      savedAt: new Date().toISOString(),
      duels,
      rating: rating || undefined,
      signature,
    };
    setStorageFailed(!saveInvitation(payload));
    setSaved(payload);
    go("processing");
  };

  const finishProcessing = useCallback(() => {
    go("confirmation");
    if (saved) void deliver(saved);
  }, [go, saved, deliver]);

  return (
    <div className="relative">
      <FloatingHearts count={stage === "envelope" || stage === "lock" ? 8 : 10} />
      <AnimatePresence mode="wait">
        {stage === "lock" && (
          <LockScreen
            key="lock"
            onUnlock={() => {
              markUnlocked();
              go("envelope");
            }}
          />
        )}
        {stage === "envelope" && (
          <Envelope key="envelope" onOpened={() => go(storyConfig.enabled ? "story" : "date")} />
        )}
        {stage === "story" && (
          <StoryStep
            key="story"
            onDone={(picks) => {
              patchFirst((_, once) => once("story", picks));
              go("date");
            }}
          />
        )}
        {stage === "date" && (
          <DateStep
            key="date"
            today={today}
            date={date}
            choice={choice}
            onChange={onDateChange}
            onNext={() => {
              patchFirst((_, once) => once("dateAtNext", `${date} (${choice})`));
              go("food");
            }}
            stepInfo={stepInfo("date")}
          />
        )}
        {stage === "food" && (
          <FoodBracket
            key="food"
            onPick={onFoodPick}
            onComplete={onFoodComplete}
            onNext={() => {
              patchFirst((_, once) => once("foodAtNext", foods));
              go("atmosphere");
            }}
            onBack={() => go("date")}
            stepInfo={stepInfo("food")}
          />
        )}
        {stage === "atmosphere" && (
          <AtmosphereStep
            key="atmosphere"
            value={atmosphere}
            onChange={onAtmoChange}
            onNext={() => {
              patchFirst((_, once) => once("atmoAtNext", atmosphere));
              go("extra");
            }}
            onBack={() => go("food")}
            stepInfo={stepInfo("atmosphere")}
          />
        )}
        {stage === "extra" && (
          <ExtraStep
            key="extra"
            value={extra}
            onChange={setExtra}
            onNext={() => go("official")}
            onBack={() => go("atmosphere")}
            stepInfo={stepInfo("extra")}
          />
        )}
        {stage === "official" && (
          <OfficialStep
            key="official"
            rating={rating}
            onRating={setRating}
            onSend={submit}
            onBack={() => go("extra")}
            stepInfo={stepInfo("official")}
          />
        )}
        {stage === "processing" && <Processing key="processing" date={date} onDone={finishProcessing} />}
        {stage === "confirmation" && saved && (
          <Confirmation
            key="confirmation"
            data={saved}
            storageFailed={storageFailed}
            sendStatus={hostView ? sendStatus : null}
            canEdit={hostView}
            onRetry={() => saved && void deliver(saved)}
            onEdit={() => go("date")}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
