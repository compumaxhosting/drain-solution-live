"use client";

import { useReportWebVitals } from "next/web-vitals";

export function WebVitals() {
  useReportWebVitals((metric) => {
    if (typeof window.gtag !== "function") return;

    window.gtag("event", metric.name, {
      value:
        metric.name === "CLS"
          ? Math.round(metric.value * 1000)
          : Math.round(metric.value),
      event_label: metric.id,
      non_interaction: true,
      metric_rating: metric.rating,
      metric_navigation_type: metric.navigationType,
    });
  });

  return null;
}
