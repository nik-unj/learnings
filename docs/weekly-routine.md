# Weekly Routine

Around 12 hours a week alongside work at AV DEVS.

| Day | Session | Activity | Time |
|---|---|---|---:|
| Monday | 1 | Learn new concepts | 1.5 hrs |
| Tuesday | 2 | Practical coding | 1.5 hrs |
| Wednesday | 3 | Course + exercises | 1.5 hrs |
| Thursday | 4 | Build project features | 1.5 hrs |
| Friday | — | Rest / catch-up on a missed session | Flexible |
| Saturday | 5 | Project development | 3 hrs |
| Sunday | 6 | Project (~1.5 h) + interview prep (~1 h) + weekly review (~30 min) | 3 hrs |
| **Total** | | | **12 hrs** |

## Sunday interview-prep hour

- **Month 1:** DSA (arrays, hash maps, strings, two pointers; easy level).
- **From Month 2, alternate weeks:**
  - **DSA week:** 2–3 easy/medium problems by pattern ([NeetCode roadmap](https://neetcode.io/roadmap)).
  - **AI-assisted build week:** 45-minute timed task with your coding agent (e.g. "add pagination + search to this API"), screen-recorded while you narrate. Then watch 5 minutes of it back: did you plan first? Did you verify the output? Could a stranger follow your reasoning?

## Rules

- **60% hands-on.** At least 60% of time is building and debugging, not watching or reading.
- **Missed a session?** Use Friday. Don't stack missed work onto the weekend and burn out.
- **Commit at the end of every session.** Even if it's just notes.
- **Write notes in your own words** in `months/<month>/notes/`. Copy-pasted docs aren't notes.

## Sunday weekly review (30 min)

1. Fill in this week's row in [PROGRESS.md](../PROGRESS.md).
2. Write `journal/YYYY-Www.md` from the [template](../journal/TEMPLATE.md).
3. Check next week's plan in the month README and adjust it if you're ahead or behind.

## Using AI coding tools

Companies now expect you to work *with* coding agents, and many interviews test exactly that. The goal is to be fast with AI *and* able to own the result. Two modes:

**Learning mode** (fundamentals exercises, mainly Month 1 and the first week of each new language):
- Autocomplete and agents off. Type it yourself; struggle a bit, because that's where the learning happens.
- Use chat only to *explain* concepts or errors, not to write the solution.
- Debug for 15–20 minutes before asking for the answer.

**Building mode** (projects, from Month 1 Week 4 onwards):
1. **Plan first.** Write the approach and the files you expect to change, or have the agent draft a plan and edit it yourself.
2. **Generate in small steps.** One feature or one file at a time, not a whole app in one prompt.
3. **Review the diff** like a code reviewer. Anything you can't explain, ask about or rewrite.
4. **Verify.** Run it, write or generate tests, check edge cases. AI output is a draft until verified.
5. **Record it.** Note in the project README where AI helped and how you checked its work. Interviewers ask about this.

Also learn your tools properly: project rules/instructions files, MCP servers (you'll build one in Month 5), and the Dart/Flutter MCP server for Flutter work.
