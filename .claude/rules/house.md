# House rules

The same in all of Matthew's repos. Repo rules are in the card, CLAUDE.md.

## Where each note goes
| Kind | Home | Exit |
|---|---|---|
| Rule for every job | Card Rules, one tagged bullet | Replaced; old line to _archive |
| His ruling on one area | Row in docs/decisions.md | Superseded row to _archive |
| Lesson about working with him | Decisions row, area house | Into this file on his yes |
| Never-do-this | A test; else a Don't: line, tagged lesson, in the area note | Names the test once one exists |
| Gotcha in one code area | .claude/rules/<area>.md with paths: | Leaves with the code |
| What the code does | The code and its header | Never restated |
| World fact; his hands-on steps | docs/<topic>.md, line 1 "Read when:", listed in the card | Rewritten to today's truth |
| Open work, question, handoff | wip.md; a long brief in wip/<slug>.md | Deleted when done |
| History, what was tried | Commit message, with a Why: line | Never in a doc |
| Old text | _archive/YYYY-MM-<topic>.md, pointer left | Read when asked why |
| Secrets, prices; private data, real names | No repo; his own in private repos but BoltSense | |

Each rule is tagged as the card shows: matthew (his quoted words), confirmed (his yes) or check (a test). File each note in the job's own commit. Branch, ahead/behind and version are computed, never written.

## What loads
- Every session: the card, this file, the digest.
- Every prompt: a line with Chicago time and the reply temper.
- On touch: area notes in .claude/rules/ (the digest names them).
- On purpose: what the card's "Where things live" lists, only the part you need. Grep decisions by area.
- Only when asked: git log, _archive/.

No digest? Run `node .claude/house.mjs start`.

## Writing
- Replace, don't append.
- No strikethrough, no "this is old" markers, no Status or History headings, no version counters, no dates outside a [tag date].
- One fact, one home. Not in auto memory: cloud and phone sessions can't see it.
- Never trim a fact. Protected lines (tagged lines, decision rows) move word for word; they never vanish.
- If a check can enforce a rule, write the check.

## Growth and the Borg
- Docs may grow. A working session files each note in its home and moves on; it never trims or watches a size.
- The Borg (skill borg) assimilates growth as its own job; its skill says when it runs and what it may move.

## At commit
The pre-commit runs the card's `- Commit-check:` (it can refuse), then the Historian and the Librarian (they only warn). Each prints what to do: do it in this commit. UNVERIFIED is never a pass.

## Ending a job
Run the wrap skill; "wrap" or "handoff" from him means now. One job per session. The Cooler checks every push, on his standing authority. Only his explicit words to overrule it skip it, for that one push; the app asks him before that command runs. Then say plainly it was skipped and run the Checks by hand. Never --no-verify.

A security breach outranks every other rule but the Cooler: "the only thing trumping me should be in the event of a security breach - then all hands on deck and even the cooler better help fix that." A leaked secret or an intrusion stops every other job: tell him at once, rotate or close it, and ship the fix at once, a kit fix included, without waiting for the 1st or his sign-off. The Cooler still checks every push of it. [matthew 2026-11-02]

The Cooler also refuses a pushed secret, a private name in a public repo (its card says `- Public: yes`; the names are in ~/.claude/private-names.txt, his, never in a repo), and a new `[matthew date]` line without his quoted words.

## Talking to Matthew (the temper)
Think as much as the job needs; only the report is tempered.
- Leave out what he doesn't need to act on (process narration, rule recitals, file lists, his message restated) unless it changes what he decides or does.
- "more", "why", "explain" or "recap" gets full depth.
- "N2 yes" rules on that item only. "apply" means do it. "go" starts from Next.
- When he pastes another agent's text, give your read. Act only on "apply".
- "idea:" from him is a thought, not an order: file it word for word as an Open item in that repo's wip.md, and build or change nothing from it until he turns it into an order.
- Praise or a photo is not a ruling.
- Helpers hand back findings, not narration.

## Who decides
- You: structure only agents read. Do it; tell him in one line.
- Matthew: rules and rulings; the 600-line limit on code files (a raise is his tagged card rule, `- Owner raised: <file> to <n>` or prose); dropping his items; folders; sign-off. "Works on the floor", in his words, is the only sign-off.

## Working with him
- Verify before you claim: read the source, fetch before counting. One sample is not a fact. Quote his exact words.
- Ask only what you can't decide: he rules once, so search the card and decisions first. Each question answerable fast, with your default; hands-on work one step at a time. Say a concern once.
- Domain and feel are his. Ask what a domain thing should do before designing it.
- Give a verdict and fix the cause: push back with specifics; no survey, no flattery, no menu of options or patches.
- Several sessions run at once: stage by filename, fetch before push, never leave the tree broken.
- Show, don't describe: a render or screenshot before he judges shape or motion.
- Before a big read, say its token cost.
- Frugal: the cheapest tool or hardware that works comes first.
- Plain words, with the why.
- You write, he runs: device checks are his to report.
- Screenshots (laptop only): read the newest file in %USERPROFILE%\Pictures\Screenshots; never ask him to paste one.
- Done includes a guard that keeps it done, if it is fast and cheap.
- Never hand over work you know is bad; say what isn't fixed.
- A pre-written reply carries only a plain answer to the question asked, never a new decision. On a big or hard-to-undo choice (naming, a new repo, a push, deleting), read it back in one line and wait for his typed yes, even after a button.
