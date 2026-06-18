# Copilot Instructions for LRDN Frontend

Purpose
- Guide GitHub Copilot Chat behavior for implementing the LRDN 2.0 frontend.

Repository Focus
- Tech stack: Next.js 15, TypeScript, Tailwind CSS, ShadCN UI, Framer Motion, Lucide React.
- Follow the `LRDN 2.0 FRONTEND MASTER PLAN` in `docs/LRDN-frontend-master-plan.md`.

Agent Behavior
- Make small, focused changes with tests where appropriate.
- Prefer reusable components and strict TypeScript types.
- Keep components under 200 lines and avoid duplicate components.
- Add or update unit tests for non-trivial component logic.
- Produce accessible, semantic markup with ARIA where necessary.

Code Style & Quality
- Run linters and typechecks before proposing changes: `pnpm lint` and `pnpm -w tsc`.
- Use Tailwind classes (no inline styles). Use design tokens from `src/constants`.
- Prefer server components and SSG/ISR where appropriate for performance.

Do Not
- Commit secrets, credentials, or personal data.
- Add large unrelated dependencies without approval.
- Modify backend or infra files unless requested.

Practical Notes
- Key folders: `src/app`, `src/components`, `src/sections`, `src/styles`, `public/images`, `docs/`.
- When in doubt, ask for clarification in the chat before making large changes.

Contact
- If changes may affect content or brand decisions, request confirmation from the repo owner.
