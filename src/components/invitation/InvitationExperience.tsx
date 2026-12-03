"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { storyConfig } from "@/config/story";
import { todayInTimezone, type ISODate } from "@/lib/date";
import { sendAnswers } from "@/lib/notify";
import { loadInvitation, saveInvitation } from "@/lib/storage";
import type { SavedInvitation } from "@/lib/types";
import FloatingHearts from "../ui/FloatingHearts";
import AtmosphereStep from "./AtmosphereStep";
import Confirmation from "./Confirmation";
import DateStep from "./DateStep";
import Envelope from "./Envelope";
import ExtraStep from "./ExtraStep";
import FoodStep from "./FoodStep";
import StoryStep from "./story/StoryStep";

type Stage = "envelope" | "story" | "date" | "food" | "atmosphere" | "extra" | "confirmation";
const STEP_ORDER: Stage[] = ["date", "food", "atmosphere", "extra"];
const TOTAL = STEP_ORDER.length;

export default function InvitationExperience() {
  const [stage, setStage] = useState<Stage>("envelope");
  const [today] = useState<ISODate>(() => todayInTimezone(siteConfig.timezone));
  const [date, setDate] = useState<ISODate>(siteConfig.inviteDate);
  const [choice, setChoice] = useState<"suggested" | "custom" | null>(null);
  const [foods, setFoods] = useState<string[]>([]);
  const [atmosphere, setAtmosphere] = useState("");
  const [extra, setExtra] = useState({ place: "", time: "", requests: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState<SavedInvitation | null>(null);
  const [storageFailed, setStorageFailed] = useState(false);
  const [sendStatus, setSendStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  // Returning visitor: jump straight to her confirmation.
  useEffect(() => {
    const existing = loadInvitation();
    if (!existing) return;
    setSaved(existing);
    setSendStatus(existing.notified ? "sent" : "failed");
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
  }, []);

  const go = useCallback((s: Stage) => {
    setStage(s);
    window.scrollTo({ top: 0 });
  }, []);

  const stepInfo = (s: Stage) => ({ step: STEP_ORDER.indexOf(s) + 1, total: TOTAL });

  const deliver = useCallback(async (payload: SavedInvitation) => {
    setSendStatus("sending");
    const ok = await sendAnswers(payload);
    setSendStatus(ok ? "sent" : "failed");
    if (ok) {
      const updated = { ...payload, notified: true };
      saveInvitation(updated);
      setSaved(updated);
    }
  }, []);

  const submit = () => {
    if (!choice || !foods.length || !atmosphere) return;
    setSubmitting(true);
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
    };
    setStorageFailed(!saveInvitation(payload));
    setSaved(payload);
    // A short, deliberate beat so it feels like something is being sent.
    window.setTimeout(() => {
      setSubmitting(false);
      go("confirmation");
      void deliver(payload);
    }, 900);
  };

  return (
    <div className="relative">
      <FloatingHearts count={stage === "envelope" ? 8 : 10} />
      <AnimatePresence mode="wait">
        {stage === "envelope" && <Envelope key="envelope" onOpened={() => go(storyConfig.enabled ? "story" : "date")} />}
        {stage === "story" && <StoryStep key="story" onDone={() => go("date")} />}
        {stage === "date" && (
          <DateStep
            key="date"
            today={today}
            date={date}
            choice={choice}
            onChange={(d, c) => {
              setDate(d);
              setChoice(c);
            }}
            onNext={() => go("food")}
            stepInfo={stepInfo("date")}
          />
        )}
        {stage === "food" && (
          <FoodStep
            key="food"
            value={foods}
            onChange={setFoods}
            onNext={() => go("atmosphere")}
            onBack={() => go("date")}
            stepInfo={stepInfo("food")}
          />
        )}
        {stage === "atmosphere" && (
          <AtmosphereStep
            key="atmosphere"
            value={atmosphere}
            onChange={setAtmosphere}
            onNext={() => go("extra")}
            onBack={() => go("food")}
            stepInfo={stepInfo("atmosphere")}
          />
        )}
        {stage === "extra" && (
          <ExtraStep
            key="extra"
            value={extra}
            onChange={setExtra}
            onSubmit={submit}
            onBack={() => go("atmosphere")}
            submitting={submitting}
            stepInfo={stepInfo("extra")}
          />
        )}
        {stage === "confirmation" && saved && (
          <Confirmation
            key="confirmation"
            data={saved}
            storageFailed={storageFailed}
            sendStatus={sendStatus}
            onRetry={() => saved && void deliver(saved)}
            onEdit={() => go("date")}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
