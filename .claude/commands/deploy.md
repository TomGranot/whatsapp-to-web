Step 5: Build and prepare for deployment.

1. Make sure `netlify.toml` exists in the project root with the right config:
   ```toml
   [build]
     base = "site"
     command = "npm run build"
     publish = "dist"
   ```

2. Build the site:
   ```bash
   cd site && npm run build
   ```

3. If the build succeeds, let the user know:
   - The static site is in `site/dist/`
   - They can deploy to Netlify by:
     - Dragging `site/dist/` to netlify.com/drop
     - Or using Netlify CLI: `npx netlify-cli deploy --prod --dir=site/dist`
     - Or connecting the GitHub repo for auto-deploys

Keep it brief — just confirm the build worked and show the deploy options.
