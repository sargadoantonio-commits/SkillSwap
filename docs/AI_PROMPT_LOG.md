AI-Assisted Development Documentation: SkillSwap

Team: Frank Jay Rato, Antonio Sargado Jr., Ronian Dave P. Tolentino · BSIT 4E · IT 415 Final Project AI tool used for the records below: Claude (claude.ai chat). Add your own ChatGPT / Codex / Claude Code records if you used them.

#	Phase	Purpose
1	Scaffolding + backend/database	Generate the whole SkillSwap project and Supabase schema from the midterm proposal
2	Frontend	Make the UI neater, more formal and professional
3	Frontend	Expand into a complete, capstone-style interface
4	Debugging	Fix "supabaseKey is required"
5	Debugging	Fix "Invalid API key" on sign up
6	Refactoring	Apply HCI principles (Nielsen heuristics, accessibility)
7	Debugging	Fix npm "ENOSPC: no space left on device"
Record 1: Scaffolding + backend/database
Prompt used: "do all the task the skillswap is our proposed in midterm" (with the midterm proposal, Final Project Guidelines, scope form and exam instructions attached).
Purpose / Tool: Generate the Next.js + Tailwind project, the Supabase schema (profiles, skills, swap_requests with foreign keys and Row Level Security), README, scope submission text and video script. Tool: Claude.
Evaluation: Partially correct. The project compiled with next build and schema.sql ran successfully in the Supabase SQL Editor. But the code read a different environment variable name than the one Supabase now shows for new projects (see Records 4 and 5), and the first Supabase project did not have "Grant API access to new tables" ticked, which we had to handle.
What we changed: Created .env.local with our own Supabase URL and key; ran the schema in our own Supabase project; used the structure and policies as generated. [Add any file edits you made.]
Record 2: Frontend
Prompt used: "i dont like the design i want more neat more formal and i want a proffesional design"
Purpose / Tool: Restyle the app with a formal navy and white theme. Tool: Claude.
Evaluation: Correct. Tailwind theme, navbar, cards and buttons were restyled and the project still compiled. It stayed fairly plain, which led to Record 3.
What we changed: [Describe any colors, wording or layout you adjusted.]
Record 3: Frontend
Prompt used: "do more complete ui and like capstone type ui"
Purpose / Tool: Build the pages listed in our proposal: home with sections, login, explore with filter sidebar, skill detail page, swap pop-up, and a dashboard with five sections (overview, my skills, swap requests, completed swaps, profile with photo upload). Tool: Claude.
Evaluation: Mostly correct. All pages compiled and the data flow matches our schema. We still tested the full flow ourselves (sign up, add skill, swap request) because generated code is not proof it works. [Write what you found when you tested.]
What we changed: [List your edits.]
Record 4: Debugging
Prompt used: (screenshot of the browser) "Unhandled Runtime Error: supabaseKey is required"
Purpose / Tool: Find why the app could not connect to Supabase. Tool: Claude.
Evaluation: Correct. The diagnosis was that .env.local named the key NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (copied from Supabase) while src/lib/supabase.js reads NEXT_PUBLIC_SUPABASE_ANON_KEY. After the variable was renamed and the server restarted, the error disappeared.
What we changed: Renamed the variable in .env.local and restarted npm run dev.
Record 5: Debugging
Prompt used: (screenshot of sign-up form) "Invalid API key"
Purpose / Tool: Find why sign up was rejected even though the key was present. Tool: Claude.
Evaluation: Partially correct at first, then correct. The first suggestion was to re-copy the key. The reliable fix was to use the legacy anon key (starts with eyJ) from Project Settings → API Keys → Legacy API keys, because the project uses @supabase/supabase-js 2.45, which predates the new sb_publishable_ keys.
What we changed: Replaced the key in .env.local with the legacy anon key and restarted the server. We never used the secret or service_role key.
Record 6: Refactoring (HCI)
Prompt used: "make sure it has the principle of human computer interaction"
Purpose / Tool: Apply Nielsen's heuristics and WCAG-style accessibility: loading and busy states, confirmations before delete/decline/cancel, friendly error messages, Esc to close dialogs, labels on all inputs, skip link, active-page highlight, Help and FAQ page, and docs/HCI_PRINCIPLES.md. Tool: Claude.
Evaluation: Correct for the code (compiled cleanly). We verified the behaviors by using the app. [Confirm which ones you tested.]
What we changed: [List your edits.]
Record 7: Debugging
Prompt used: (terminal output) "npm error ENOSPC: no space left on device"
Purpose / Tool: Fix a failed npm install next@14 upgrade. Tool: Claude.
Evaluation: Correct. The error meant the C: drive was full. The advice was to free space with Disk Cleanup and clear the npm cache before reinstalling; the existing install still worked.
What we changed: Ran npm cache clean --force and freed disk space.