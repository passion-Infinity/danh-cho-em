"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { siteConfig } from "@/config/site";
import { useExperienceMode } from "@/hooks/useExperienceMode";
import InvitationExperience from "./invitation/InvitationExperience";
import Loader from "./ui/Loader";

/**
 * The birthday experience is code-split: its JavaScript (and every birthday
 * message) is only downloaded once the date has actually arrived.
 */
const BirthdayExperience = dynamic(() => import("./birthday/BirthdayExperience"), {
  ssr: false,
  loading: () => <Loader dark />,
});

export default function ExperienceSwitcher() {
  const mode = useExperienceMode();

  useEffect(() => {
    document.body.classList.toggle("birthday-mode", mode === "birthday");
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", mode === "birthday" ? "#3E3029" : "#F1E9DD");
  }, [mode]);

  if (mode === null) return <Loader label={siteConfig.copy.loading} />;
  return mode === "birthday" ? <BirthdayExperience /> : <InvitationExperience />;
}
