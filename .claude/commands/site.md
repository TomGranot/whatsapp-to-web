Step 4: Customize and start the website.

Read the generated course data from `site/src/data/course.ts` and the lesson files in `site/src/content/lessons/`.

Customize the site to match the course content:

1. **Update `site/src/pages/index.astro`**:
   - Update the hero headline and subtitle to match the course topic
   - Update "What You'll Learn" cards based on the actual lessons
   - Write a brief origin story section (based on the chat participants and context)
   - Keep the existing layout structure, just update the content

2. **Update `site/src/layouts/Layout.astro`**:
   - Adjust the color scheme if the default doesn't fit the topic
   - Update the site title in the `<head>`

3. **Start the dev server**:
   - Run `cd site && npm install --silent && npm run dev`

After the site starts, say something like "Site is live at localhost:4321" and briefly describe what the homepage looks like.
