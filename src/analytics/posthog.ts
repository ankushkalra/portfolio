import posthog from "posthog-js";

const APP_ENV = process.env.APP_ENV || "development";

export function initAnalytics() {
  const key = process.env.POSTHOG_KEY;
  if (!key) {
    console.warn("[analytics] POSTHOG_KEY missing, analytics disabled");
    return posthog;
  }

  posthog.init(key, {
    api_host: process.env.POSTHOG_HOST,
    defaults: "2026-01-30",
    person_profiles: "identified_only",
    loaded: (ph) => {
      ph.register({ environment: APP_ENV });
      if (localStorage.getItem("ph_internal") === "1") ph.opt_out_capturing();
    },
    before_send: (event) => {
      if (APP_ENV === "development") {
        console.debug("[analytics]", event?.event, event?.properties);
        return null;
      }

      return event;
    },
  });

  return posthog;
}
