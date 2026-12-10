# Official Project Scope Submission (copy into the form)
**Team:** Rato, Frank Jay · Sargado, Antonio Jr. · Tolentino, Ronian Dave P.  **Section:** BSIT 4E  **Date:** ____
**Status:** ☑ Confirms Week 9 Project Proposal UNCHANGED (add: "with implementation details finalized: Supabase RLS, swap status tracking, dashboard CRUD")
**Title:** SkillSwap — A Student Skill Trading Platform
**Description:** Students have skills to share but no free, structured way to find peers to trade with; paid courses are costly and tutorials impersonal. SkillSwap is a web platform for college students, student organizations and self-directed learners to list skills they can teach and want to learn, browse and filter listings, and send swap requests that the other student can accept, decline or mark completed.

| Module | Description |
|---|---|
| User Authentication Module | Email sign-up, login and logout via Supabase Auth; used by all users. |
| Skill Profile Module | Students manage display name, bio and the skills they teach or want to learn (full CRUD). |
| Skill Listing Board & Search Module | Public board with keyword search and category, level and availability filters. |
| Swap Request Module | Students propose a trade with a message to another student. |
| Request Management Module | Receivers accept or decline; either party marks accepted swaps completed. |
| User Dashboard Module | Personal view of listings, incoming/outgoing requests and completed exchanges. |

**Front End:** Next.js (App Router), React, Tailwind CSS · **Back End/Database:** Supabase (PostgreSQL, Auth, RLS, Storage), deployed on Vercel
