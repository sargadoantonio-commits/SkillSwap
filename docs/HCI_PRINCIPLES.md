# HCI principles applied in SkillSwap
## Nielsen's 10 usability heuristics
| # | Heuristic | Where it appears |
|---|---|---|
| 1 | Visibility of system status | Loading skeletons and "Searching…" on Explore, "Please wait…" / "Sending…" on buttons, result counts, success and error banners (auto-dismiss), status badges on requests |
| 2 | Match with the real world | Plain labels ("Propose a swap", "I can teach this"), categories students recognize, no technical terms |
| 3 | User control and freedom | Cancel buttons, Esc closes the pop-up, Clear filters, Cancel a pending request, edit/delete own skills |
| 4 | Consistency and standards | One button style, one card style, same terms across pages, standard form patterns |
| 5 | Error prevention | Confirm before delete, decline or cancel; password length check; cannot swap with yourself; 300-character counter; RLS blocks unauthorized changes |
| 6 | Recognition rather than recall | Filters always visible, dropdowns instead of typing, active page highlighted in the navbar, breadcrumbs ("Back to Explore") |
| 7 | Flexibility and efficiency | Category shortcuts on Home, keyword + filters, Enter to submit, Tab order, Show/Hide password |
| 8 | Aesthetic and minimalist design | Limited navy/white palette, whitespace, one primary action per card |
| 9 | Help users recover from errors | Friendly messages ("The email or password is incorrect…") with `role="alert"`, empty states that say what to do next |
| 10 | Help and documentation | Help and FAQ page, helper text under fields, tips inside the swap pop-up |

## Shneiderman's golden rules
Consistency · universal usability (labels, keyboard) · informative feedback · closure (confirmation after sending a request) · error prevention · easy reversal of actions · user in control · reduced memory load.

## Accessibility (WCAG 2.1)
Skip-to-content link · visible focus rings · every input has a label or aria-label · `aria-current` on the active page · `aria-live` for results and alerts · dialog with `aria-modal` · reduced-motion support · responsive layout · sufficient text contrast · `lang="en"`.
