import posthog from "posthog-js";

export const EVENTS = {
  LINKEDIN_CLICKED: "linkedin_clicked",
  GITHUB_CLICKED: "github_clicked",
  RESUME_DOWNLOADED: "resume_downloaded",
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];

// Event name -> required properties
interface EventProperties {
  linkedin_clicked: { location: "hero" };
  github_clicked: { location: "hero" };
  resume_downloaded: { location: "hero" };
}

export function track<E extends EventName>(
  event: E,
  properties: EventProperties[E]
) {
  posthog.capture(event, properties);
}
