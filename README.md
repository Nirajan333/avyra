# AVYRA Beauty

React (Vite) website for AVYRA Beauty, converted from the Figma "Furniture Website" template and rebranded for cosmetics and daily self-care. Fully responsive: phone, tablet, laptop and desktop.

## Run it

```bash
npm install
npm run dev       # local dev server (http://localhost:5173)
npm run build     # production build into /dist
npm run preview   # preview the production build
```

## Project structure

```
src/
├── main.jsx                  App entry (router + global styles)
├── App.jsx                   Routes — add new pages here
├── data/
│   └── site.js               ALL text, nav links and list items (edit content here)
├── styles/
│   ├── tokens.css            Colors, fonts, sizes, spacing (edit the look here)
│   └── base.css              Reset + shared pieces (.btn, .section, .grid-3)
├── pages/
│   ├── Home.jsx              Order of sections on the home page
│   ├── About.jsx / .css      About Us page (/about)
├── components/
│   ├── layout/               Header, Footer, ScrollManager (+ .css each)
│   ├── sections/             Hero, Features, Collection, Spotlight, Range,
│   │                         HowItWorks, Newsletter (+ .css each)
│   └── ui/                   Small reusable pieces: Art, Button, SectionHead
```

Each component has its own `.css` file next to it, so changing one section never affects another.

## Common changes

| I want to…                         | Edit                                         |
| ---------------------------------- | -------------------------------------------- |
| Change any text, nav link or item  | `src/data/site.js`                           |
| Change brand colors or font sizes  | `src/styles/tokens.css`                      |
| Reorder / remove home sections     | `src/pages/Home.jsx`                         |
| Restyle one section                | that section's `.css` in `components/sections` |
| Add a new page                     | new file in `src/pages`, a `<Route>` in `App.jsx`, a link in `site.js` |

## Replacing the placeholder images

The Figma photos were furniture, so product artwork is drawn by `components/ui/Art.jsx` as placeholders. To use real photos, put them in `public/images/` and swap an `<Art … />` for:

```jsx
<img src="/images/serum.jpg" alt="Glow serum" />
```

Give the image `width: 100%; height: 100%; object-fit: cover;` (the parent boxes already keep the right proportions).

## Responsive breakpoints

Layouts adapt at roughly **960px** (nav becomes a menu), **860px** (hero, footer and feature strip stack) and **700px** (cards go single-column). Font sizes and spacing scale smoothly in between using `clamp()` values from `tokens.css`.

## Deploying

When hosting, configure the host to serve `index.html` for every path so `/about` works when opened directly (Netlify, Vercel and similar do this with a single "SPA fallback" setting).
