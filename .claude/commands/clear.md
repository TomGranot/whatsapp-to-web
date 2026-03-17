Reset the repo to its original state by removing all generated output.

Delete the following if they exist:
- `parsed/` directory (messages.json, categories.json, etc.)
- `site/src/content/lessons/` directory (generated lesson markdown files)
- `site/src/data/course.ts` (generated lesson metadata)

Do NOT delete:
- `raw/` (the original WhatsApp export)
- `scripts/` (the parser script)
- `site/` itself or its other source files
- `.claude/` or `CLAUDE.md`

After cleanup, confirm what was removed in 2-3 lines. Keep it short — this is a demo.
