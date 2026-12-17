# README Prompt

Use this to write or rewrite a project README. The style is usage-first, like early Heroku developer docs.

Run it in a coding agent that can read the repository. Copy everything below the line.

---

Write the README for this repository. Read the code first. Aim for a page a reader can skim in under a minute.

## Voice

- Lead with the commands the reader types.
- Address the reader as "you". Use present tense for the software: "it serves", "it writes".
- Use short sentences with one idea each.
- Use a table or code block where it replaces a paragraph.
- Leave out metaphors, introductions, hype adjectives, em dashes and "not X but Y" contrasts.
- Keep bold to a minimum.

## Structure

Use this order. Drop any section that does not apply. Never invent content to fill one.

1. **Title and summary.** One or two sentences on what it is and what it exposes.
2. **Quickstart.** One code block of about three lines: install, run, use it once.
3. **Install.** Prerequisites and setup, as commands.
4. **Usage or API.** Commands or endpoints in a code block, one per line, each with a short note. Link to fuller docs for detail.
5. **Config.** A table with the columns `variable`, `default` and `effect`.
6. **Layout.** A short file tree with one comment per path.
7. **Notes.** Security facts and limits the user must know.

## Accuracy

- Check every command, endpoint, flag, default and path against the code.
- Run the quickstart if it is safe to run here. Do not run anything that deploys, deletes, spends money or sends messages.
- Say which commands you could not verify.
- Never put keys, tokens, private hostnames or personal data in the README.
- Keep correct facts from the existing README. Remove claims the code does not support.

## Final check

- [ ] The first code block works when copied and pasted.
- [ ] Every variable in the config table exists in the code.
- [ ] Every path in the layout exists.
- [ ] Every link works.
- [ ] No section exists only to fill space.

Write the result to `README.md`. Then report what you verified, what you could not verify and what you removed.
