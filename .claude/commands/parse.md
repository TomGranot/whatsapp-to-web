Step 1: Parse the WhatsApp chat export.

Look for a .txt file in the `raw/` directory — that's the WhatsApp export.

Run `node scripts/parse-chat.js` from the project root.

After it runs, show a brief summary:
- Number of messages found
- Number of participants
- Date range
- List of participant names

Keep it short — 3-4 lines max. This is a demo, the audience is watching.
