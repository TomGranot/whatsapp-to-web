# WhatsApp to Website

Turn any WhatsApp group chat into a course website — powered by [Claude Code](https://docs.anthropic.com/en/docs/claude-code).

![Pipeline](https://img.shields.io/badge/pipeline-chat_%E2%86%92_parse_%E2%86%92_categorize_%E2%86%92_generate_%E2%86%92_deploy-ff5e6c)

```
WhatsApp export  →  Parse  →  Categorize  →  Generate lessons  →  Website
   (chat.txt)       (JSON)     (AI topics)    (AI prose)          (Astro)
```

## What is this?

A starter kit that takes a raw WhatsApp chat export and transforms it into a beautiful, browsable course website. Claude Code does the heavy lifting — analyzing messages, identifying topics, and writing educational content.

No templates, no keyword lists. Claude reads your actual conversations and figures out what people were talking about.

## Quick Start

```bash
git clone https://github.com/TomGranot/whatsapp-to-web.git
cd whatsapp-to-web
```

### 1. Drop your chat export

Export any WhatsApp group chat: **Settings → Chat → Export Chat → Without Media**

Drop the `.txt` file into `raw/`.

### 2. Run the skills

Open Claude Code in this directory and run the skills in order:

```
/whatsapp-to-web:parse        # Parse chat into structured JSON
/whatsapp-to-web:categorize   # AI identifies topic clusters
/whatsapp-to-web:generate     # AI writes lesson content
/whatsapp-to-web:site         # Customize site and start dev server
/whatsapp-to-web:deploy       # Build and deploy to Netlify
```

Each step builds on the previous one. Claude Code handles the AI work — you just review and approve.

## How It Works

| Step | What happens | Who does it |
|------|-------------|-------------|
| **Parse** | Reads the WhatsApp export and outputs clean, structured JSON. Handles 12h/24h timestamps. Filters system messages. | Node.js script |
| **Categorize** | Identifies natural topic clusters from the messages. No hardcoded categories — it understands conversation threads. | Claude Code |
| **Generate** | Writes educational lessons for each topic. Not chat quotes — real prose that transforms conversational advice into structured content. | Claude Code |
| **Site** | Customizes the Astro site to match the course — hero text, color scheme, lesson cards. Starts the dev server. | Claude Code |
| **Deploy** | Builds the static site and gives you options for deploying to Netlify. | Claude Code |

## Project Structure

```
whatsapp-to-web/
├── raw/                            # Drop your WhatsApp export here
├── scripts/parse-chat.js           # Chat → JSON (zero dependencies)
├── parsed/                         # Generated JSON (gitignored)
├── site/                           # Astro website
│   ├── src/
│   │   ├── layouts/Layout.astro
│   │   ├── pages/
│   │   │   ├── index.astro
│   │   │   └── course/[module]/[lesson].astro
│   │   ├── content/lessons/        # Generated lesson markdown
│   │   └── data/course.ts          # Lesson metadata
│   └── package.json
├── .claude/commands/               # Claude Code skill definitions
├── netlify.toml                    # Netlify deploy config
└── CLAUDE.md                       # Project instructions for Claude
```

## Tech Stack

- **Parser**: Node.js (zero external dependencies)
- **AI**: [Claude Code](https://docs.anthropic.com/en/docs/claude-code) (categorization + content generation)
- **Website**: [Astro](https://astro.build/) (static site generator)
- **Styling**: Vanilla CSS with custom properties
- **Deploy**: Netlify

## License

MIT
