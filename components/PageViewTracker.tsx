"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useStatsStore } from "@/store/useStatsStore";

export default function PageViewTracker() {
  const pathname = usePathname();
  const trackPageView = useStatsStore((s) => s.trackPageView);

  useEffect(() => {
    trackPageView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}
