# Tracking Plan

## Conventions
- Event names: `object_action`, snake_case, past tense (`resume_downloaded`)
- Properties: snake_case, flat, no PII
- Every event carries `environment` (registered globally)
- One event per user intent; don't fire the same intent from two places

## Events
| Event | Fires when | Properties | Purpse |
|---|---|---|---|
| section_viewed | Section 50% visible, once per page load | section_id | Scroll depth / funnel step |
| resume_downloaded | Resume link clicked | location | **Conversion** |
| linkedin_clicked | Linkedin link clicked | location | **Conversion** |
| github_clicked | Github link clicked | location | **Conversion** |

## Metrics
- North Star: recruiter engagement page
- Funnel: landing -> projects seen -> project opened -> conversion
