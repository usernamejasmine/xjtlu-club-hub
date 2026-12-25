# XJTLU Student Club Hub

Independent student project — not an official university platform. All content is fictional demonstration data.

## Run it on your computer
1. Install Node.js 22 LTS from https://nodejs.org
2. Open a terminal in this folder.
3. `npm install`
4. `npm run dev`
5. Open the address shown (usually http://localhost:5173).

`npm run build` checks types and creates the production site in `dist/`.

## Publish with GitHub and Netlify
1. Create a GitHub repository and upload this folder (never upload a `.env` file).
2. In Netlify: Add new site → Import an existing project → choose the repository.
3. Settings are read from `netlify.toml`. Press Deploy.

## Where to change things
| What | File |
|---|---|
| Clubs | `src/data/clubs.ts` |
| Events (and their dates) | `src/data/events.ts` |
| Categories | `src/data/categories.ts` |
| Pictures | `public/images/` (replace a file, or change the `image` path to a photo) |
| Colours, fonts, buttons | `src/styles/index.css` |
| Assistant logic | `src/services/` |

## Connecting a real AI model (not connected yet)
`netlify/functions/chat.ts` is prepared for the xAI API. To enable it, set `VITE_AI_MODE=api`,
`XAI_API_KEY` and `XAI_MODEL` (a model name from xAI's documentation) in Netlify and redeploy.
It has not been tested against xAI.

The function limits each visitor to 10 requests per minute. This does not cap total spending, so also keep
only a small prepaid balance in the xAI console and leave automatic top-up off.

To test the function locally, use the Netlify CLI (`npx netlify dev`); `npm run dev` alone does not run functions.
