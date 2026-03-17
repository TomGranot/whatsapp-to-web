Step 3: Generate lesson content from categorized messages.

Read `parsed/categories.json` and `parsed/messages.json`.

For each category, generate a lesson markdown file at:
`site/src/content/lessons/{slug}.md`

Each lesson file should have this structure:

```markdown
---
title: "Lesson Title"
description: "One-line description"
slug: "topic-slug"
order: 1
---

# Lesson Title

[Intro paragraph — 2-3 sentences setting up why this topic matters]

## Section Title

[Educational prose based on the messages. NOT chat quotes — transform the advice into clear, structured content. Use the messages as source material but write proper lessons.]

## Another Section

[More content...]

## Quick Reference

- Bullet point summary
- Key takeaways
- Actionable tips
```

Guidelines:
- Write educational content, not chat transcripts
- Transform conversational advice into clear, authoritative prose
- Include specific product recommendations, numbers, and details from the messages
- Each lesson should be 400-800 words
- Use the messages as source material but write like a course author
- Order lessons logically (basics first, advanced later)

Also generate/update `site/src/data/course.ts` with the lesson structure:

```typescript
export const lessons = [
  { slug: "topic-slug", title: "Lesson Title", description: "...", order: 1 },
  // ...
];
```

After generating, show how many lessons were created and their titles. Keep it brief.
