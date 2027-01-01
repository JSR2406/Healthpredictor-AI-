# HealthPredictor AI · fictional design system reviewer

A React/Vite interaction design prototype derived from the [original Figma design](https://www.figma.com/design/KAcC6f3hXHGfqwQ5G88UoI/Design-System-for-HealthPredictor-AI). No validated prediction model or patient/device integration exists. The prior design components remain in source for reference but are not mounted by the reviewer or included in its compiled bundle. They contain example clinical claims and mock onboarding that must not be reactivated as real functionality.

## Review workflow
The phone-friendly reviewer demonstrates patient-free evidence states: complete invented display sample, stale, missing, conflicting. Only the complete sample displays arbitrary non-biometric units, with a text/table alternative to the illustration. All other cases withhold values; all cases abstain from risk scores, diagnoses, and clinical recommendations. Observation time/validation are unknown. Device pairing, alerts, sign-up and patient profile are disabled. No personal data is requested or stored; display controls reset on reload. Accessible labels, keyboard-native selects/buttons, visible focus, larger text and high contrast are supported by the interface. The production bundle blocks runtime network connections via its CSP.

## Local verification (Node 24)
```sh
npm ci
npm test
npm run typecheck
npm run build
npm audit
```
Use `npm run dev` for local review or serve the generated `build/` directory; no secrets or providers needed. No hosted release or medical-device capability is claimed.

Before any real health product: qualified clinical/legal review, actual validated model with calibration and representative labeled evaluation, authorized data collection and minimization, identity/consent/access controls, validated provenance and freshness, device integration and independent security, accessibility, workload/recovery and monitoring gates. Do not collect real health data or deliver clinical advice using this prototype.
