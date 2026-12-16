---
trigger: always_on
description: Cross-PC Antigravity synchronization, Git update documentation, and verification workflow for ReloTally.
---

# ReloTally — Cross-PC Git & Update Workflow Rule

This repository is worked on from **multiple machines (Office PC & Home PC)** using Antigravity. Follow this workflow strictly on every session:

## 1. Session Start Protocol
1. Run `git status` and `git pull --rebase origin main` before making edits (if working tree is clean).
2. Read `HANDOFF.md` and the latest entry in `CHANGELOG.md` to understand exact project status and next steps.

## 2. Mandatory Update Documentation (Every Meaningful Change)
Whenever you add a feature, fix a bug, update tax/economic data, or modify pages/config:
1. **Update `CHANGELOG.md`:** Add a dated entry at the top explaining clearly:
   - **What changed** (files/features added or modified)
   - **Why** (business/SEO/AdSense/technical reason)
   - **Verification** (commands run and results, e.g. `npm run build`, tests)
2. **Update `HANDOFF.md`:** Refresh the `Completed Milestones`, `Exact Next Steps`, and `Last Session Summary` sections so the other PC's Antigravity can resume immediately with zero guesswork.

## 3. Git Commit & Push Discipline
- Never commit broken builds or failing tests. Always verify `npm run build` (and unit tests when configured) before committing.
- Write clear, structured commit messages summarizing **what** changed and **why** (multi-line body is encouraged so GitHub commit history itself explains every update).
- Never commit secrets, `.env.local`, or API keys.
- Push to `origin main` when finishing a milestone or when the user asks to sync.
