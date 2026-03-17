# WhatsApp-to-Web

Turn any WhatsApp group chat export into a course website using Claude Code.

## How It Works

Drop a WhatsApp chat export (.txt) into `raw/`, then run the skills in order:

1. `/whatsapp-to-web:parse` — Parse the chat into structured JSON
2. `/whatsapp-to-web:categorize` — AI identifies topic clusters
3. `/whatsapp-to-web:generate` — AI writes lesson content from messages
4. `/whatsapp-to-web:site` — Customize the site and start dev server
5. `/whatsapp-to-web:deploy` — Build and deploy to Netlify
6. `/whatsapp-to-web:clear` — Reset repo to original state

## File Structure

```
raw/chat.txt              → WhatsApp export (input)
parsed/messages.json      → Structured messages (step 1 output)
parsed/categories.json    → Topic clusters (step 2 output)
site/src/content/lessons/ → Generated lesson markdown (step 3 output)
site/src/data/course.ts   → Lesson metadata (step 3 output)
site/                     → Astro website
scripts/parse-chat.js     → Chat parser (zero dependencies)
```

## Key Rules

- The parser (`parse-chat.js`) is generic — no hardcoded topics
- Topic categorization is done by Claude Code (step 2), not by the script
- Lesson generation is done by Claude Code (step 3), not by a template script
- The site is a standard Astro project in `site/`

## Natural Language Command Mapping

When the user says... | Do this
---|---
"parse the chat" / "read the chat" | Run `/whatsapp-to-web:parse`
"categorize" / "find the topics" | Run `/whatsapp-to-web:categorize`
"generate lessons" / "write the lessons" | Run `/whatsapp-to-web:generate`
"start the site" / "show me the website" | Run `/whatsapp-to-web:site`
"deploy" / "build it" | Run `/whatsapp-to-web:deploy`
"clean up" / "reset" | Remove `parsed/` and `site/src/content/lessons/`
"show me the raw chat" | Show first 20-30 lines of the chat export
"show me a lesson" | Show one of the generated lesson files
