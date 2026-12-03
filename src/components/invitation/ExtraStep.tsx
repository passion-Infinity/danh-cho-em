"use client";

import { Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "../ui/Button";
import StepFrame from "../ui/StepFrame";

export type ExtraValues = { place: string; time: string; requests: string; message: string };

type Props = {
  value: ExtraValues;
  onChange: (next: ExtraValues) => void;
  onSubmit: () => void;
  onBack: () => void;
  submitting: boolean;
  stepInfo: { step: number; total: number };
};

export default function ExtraStep({ value, onChange, onSubmit, onBack, submitting, stepInfo }: Props) {
  const c = siteConfig.copy.extra;
  const set = (k: keyof ExtraValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...value, [k]: e.target.value });

  return (
    <StepFrame
      step={stepInfo.step}
      total={stepInfo.total}
      title={c.headline}
      subtitle={c.sub}
      onBack={onBack}
    >
      <form
        className="mx-auto flex max-w-lg flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!submitting) onSubmit();
        }}
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-mocha">{c.fields.place.label}</span>
          <input
            className="field"
            value={value.place}
            onChange={set("place")}
            maxLength={120}
            placeholder={c.fields.place.placeholder}
            autoComplete="off"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-mocha">{c.fields.time.label}</span>
          <input
            className="field"
            value={value.time}
            onChange={set("time")}
            maxLength={60}
            placeholder={c.fields.time.placeholder}
            autoComplete="off"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-mocha">{c.fields.requests.label}</span>
          <textarea
            className="field min-h-[88px] resize-y"
            value={value.requests}
            onChange={set("requests")}
            maxLength={400}
            placeholder={c.fields.requests.placeholder}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-mocha">{c.fields.message.label}</span>
          <textarea
            className="field min-h-[112px] resize-y"
            value={value.message}
            onChange={set("message")}
            maxLength={1000}
            placeholder={c.fields.message.placeholder}
          />
        </label>

        <div className="mt-2 flex justify-center">
          <Button type="submit" disabled={submitting} aria-busy={submitting}>
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {submitting ? c.submitting : c.submit}
          </Button>
        </div>
      </form>
    </StepFrame>
  );
}
