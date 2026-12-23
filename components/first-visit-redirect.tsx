"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { readState } from "@/lib/store";

const ALLOWED_WITHOUT_ONBOARDING = ["/welcome", "/resources"];

/** Sends first-time visitors from `/` to `/welcome` once per session. */
export function FirstVisitRedirect() {
  const pathname = usePathname();
  const router = useRouter();
  const didRedirect = useRef(false);

  useEffect(() => {
    if (didRedirect.current) return;
    if (pathname !== "/") return;
    const { profile } = readState();
    if (profile.onboardingDone) return;
    didRedirect.current = true;
    router.replace("/welcome");
  }, [pathname, router]);

  return null;
}