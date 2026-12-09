# Architecture
- Keep Pro billing identifiers and subscription matching in a shared module used by edge functions and the client, so checkout and AI access cannot drift.
- Grant Pro only after a server-side Stripe check; checkout return parameters are not proof of payment.