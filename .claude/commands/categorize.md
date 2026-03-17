Step 2: Categorize messages into topic clusters.

Read `parsed/messages.json`. Analyze ALL messages and identify natural topic clusters based on what people are actually talking about.

For each cluster, determine:
- A URL-friendly slug (e.g., "safe-sleep", "first-solids")
- A human-readable title (e.g., "Safe Sleep Basics")
- A one-sentence description
- Which message indices belong to this topic

Write the result to `parsed/categories.json` with this structure:

```json
{
  "categories": [
    {
      "slug": "topic-slug",
      "title": "Topic Title",
      "description": "One sentence about what this topic covers.",
      "messageIndices": [0, 1, 2, 5, 8]
    }
  ]
}
```

Guidelines:
- Aim for 5-8 categories (not too many, not too few)
- A message can belong to multiple categories if it spans topics
- Group messages by CONVERSATION THREADS, not just keywords
- System chatter (greetings, congratulations, jokes) can be skipped or put in a general category
- The categories should make sense as lesson/chapter titles for a course

After writing the file, show the categories you found with their message counts. Keep it brief.
