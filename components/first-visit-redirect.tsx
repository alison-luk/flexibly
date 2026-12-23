"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppStore } from "@/hooks/use-app-store";

const ALLOWED_WITHOUT_ONBOARDING = ["/welcome", "/resources"];

export function FirstVisitRedirect() {
  const { profile } = useAppStore();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (profile.onboardingDone) return;
    if (ALLOWED_WITHOUT_ONBOARDING.some((p) => pathname.startsWith(p))) return;
    if (pathname === "/") {
      router.replace("/welcome");
    }
  }, [profile.onboardingDone, pathname, router]);

  return null;
}