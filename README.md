# Avyra Beauty portfolio site

A calm, photo-led portfolio for Avyra Beauty. It shows the brand in general terms, through collections and campaign stories, and has one way to get in touch: the **Contact** page lists your social profiles as large, tappable links.

There are no product pages, no product names or slogans, no email address and no forms.

Built with React 18, Vite, TypeScript (strict), Tailwind CSS 3, React Router and Motion.

## Pages

| Route                  | What it shows                                                 |
| ---------------------- | ------------------------------------------------------------- |
| `/`                    | Hero, the four collections, one sentence about the brand, contact |
| `/collections`         | The four collections                                          |
| `/collections/:slug`   | One collection: a large photo and a short intro               |
| `/work`, `/work/:slug` | Campaign stories: concept, process and what was made          |
| `/about`               | Story, values and how the studio works                        |
| `/contact`             | Your social links. Each opens in a new tab                    |

## Get started

```bash
npm install
cp .env.example .env     # then edit the values
npm run dev              # http://localhost:5173
```

| Command             | What it does                           |
| ------------------- | -------------------------------------- |
| `npm run dev`       | Start the dev server                   |
| `npm run build`     | Type-check, then build to `dist/`      |
| `npm run preview`   | Serve the production build locally     |
| `npm run typecheck` | TypeScript only                        |
| `npm run lint`      | ESLint                                 |
| `npm run format`    | Prettier (with Tailwind class sorting) |

## Add your photos

Photos live in `src/assets/photos/`. **The file name decides where a photo goes**, so there is no code to edit:

```
src/assets/photos/hero.jpg                 front page
src/assets/photos/skincare.jpg             Skincare tile and page
src/assets/photos/makeup.jpg               Makeup tile and page
src/assets/photos/on-the-go.jpg            On-the-go tools tile and page
src/assets/photos/hair-and-appearance.jpg  Hair & appearance tile and page
src/assets/photos/about.jpg                About page
src/assets/photos/work-good-light-anywhere.jpg
src/assets/photos/work-barrier-season.jpg
src/assets/photos/work-backstage-edit.jpg
```

- To change a photo later, replace the file and keep the name. `.jpg`, `.jpeg`, `.png`, `.webp` and `.avif` all work.
- A slot with no photo shows a soft abstract placeholder, so you can add them one at a time and the site always looks finished.
- Any shape works. Photos are cropped to fit from the centre, so keep the subject near the middle. Portrait 4:5 suits the collection photos and landscape 16:10 suits the work photos.
- Use about 1600 px on the long side, and keep files under roughly 400 KB.
- Update the `alt` text for each slot in `src/content/photos.ts` so it describes your photo.
- To use an image hosted elsewhere, paste its URL into `hostedPhotos` in `src/content/photos.ts`.

`src/assets/photos/README.md` has the same table, plus a good search phrase for each slot.

**Where to get photos.** Use images you have the right to use. Unsplash and Pexels offer free photos under their own licences (read each one). Photos found on Pinterest usually belong to whoever uploaded them, so trace them to their source and check the licence first, or use your own.

## Add your socials

Open `.env` and set the full profile URL for each platform you use:

```
VITE_SOCIAL_INSTAGRAM=https://instagram.com/yourhandle
VITE_SOCIAL_TIKTOK=https://tiktok.com/@yourhandle
VITE_SOCIAL_PINTEREST=https://pinterest.com/yourhandle
VITE_SOCIAL_YOUTUBE=https://youtube.com/@yourhandle
```

Leave a line empty and that platform is hidden everywhere. The Contact page and the footer update together, and the handle shown under each name is read from the URL. If all four are empty, the Contact page says where to add them. The `.env` in this project uses each platform's home page as a placeholder, so replace them before launch.

## Environment variables

Everything that changes between environments lives in `.env` (documented in `.env.example`). Nothing else in the code reads `import.meta.env`: `src/config/env.ts` validates every variable with Zod at startup and exports one typed `env` object, so a bad value fails loudly instead of producing a broken link.

| Variable                | Purpose                                                             |
| ----------------------- | ------------------------------------------------------------------- |
| `VITE_APP_NAME`         | Brand name used in titles and the footer                            |
| `VITE_APP_URL`          | Public URL. Used for canonical links, Open Graph and the sitemap    |
| `VITE_API_BASE_URL`     | Backend link. Not used yet. The client in `src/lib/api.ts` reads it |
| `VITE_API_TIMEOUT_MS`   | Request timeout for that client (default 10000)                     |
| `VITE_CDN_URL`          | Base URL for media served from a CDN (used by `cdnUrl()`)           |
| `VITE_GA_ID`            | Google Analytics ID. Empty means no analytics is loaded             |
| `VITE_SOCIAL_*`         | Instagram, TikTok, Pinterest, YouTube profile URLs                  |

Vite inlines `VITE_` variables at build time, so changing a value means rebuilding. They are public: never put secrets in them.

`npm run build` also writes `robots.txt` and, when `VITE_APP_URL` is set, `sitemap.xml` covering every collection and project. Set the real URL in your production environment before building.

## Deploying

The output in `dist/` is a static single-page app. Every route must fall back to `index.html`. Config is included for Netlify (`public/_redirects`) and Vercel (`vercel.json`). On other hosts, add the equivalent rewrite rule.

## Folder structure

```
src/
  assets/photos/   Your photos, named by slot (see above)
  components/
    ui/            Generic building blocks: Button, Badge, Section, Skeleton, TextLink...
    motion/        FadeIn, Reveal, StaggerGroup, TextReveal, PageTransition
    features/      Photo, CollectionGrid, ProjectCard, SocialLinks, CaseStudySection, CTABanner...
    layout/        Header, Footer, PageLayout, Wordmark, SmoothScroll, Seo
  pages/           Thin pages that only compose sections
  content/         All copy and data, fully typed (see below)
  hooks/           useTheme, useMediaQuery, useReducedMotion, useInView, useScrollProgress
  config/          env.ts (validated env) and site.ts (site-wide facts, social links)
  lib/             API client, analytics, CDN helper
  types/           Shared types: Collection, CaseStudy, PhotoSlot...
  utils/           cn (class merging), formatting helpers
```

Pages contain no copy and no business logic. Change what the site says by editing `src/content/`, not the components. Every photo goes through one component, `Photo`, so photo behaviour (cropping, lazy loading, fallback) is defined in one place.

`components/ui/` and `components/motion/` also hold ready-made pieces the pages do not use today (`Accordion`, `Tabs`, `Modal`, `ChoiceChips`, form fields, `Toast`, `Marquee`, `Parallax`). They are there for when you need them, and unused ones are left out of the production build.

## Theming and design tokens

- **Colours** are CSS variables in `src/index.css` (`:root` for light, `[data-theme='dark']` for dark), mapped to Tailwind names in `tailwind.config.ts`: `paper`, `blush`, `blush-deep`, `ink`, `taupe`, `plum`. Change a value and the whole site, including dark mode, follows.
- **Fonts** are Instrument Serif (display) and Schibsted Grotesk (body), imported in `src/main.tsx` and named in `tailwind.config.ts`.
- **Type scale** is fluid: `text-display-xl`, `-lg`, `-md`, `-card`, `-sm`.
- **Dark mode** follows the visitor's system setting, can be toggled in the header, and is remembered in `localStorage`.
- **Logo**: `Wordmark` is a text component. Replace its contents and the header and footer update together.

## Common tasks

**Edit the home page text.** `src/content/home.ts`.

**Edit a collection.** `src/content/collections.ts`. Keep descriptions about a feeling or category rather than a named product.

**Add a collection.** Add an entry there, add its slug to `CollectionSlug` and a new slot name to `PhotoSlot` in `src/types/index.ts`, and add the slot's details in `src/content/photos.ts`. Add a footer link in `src/content/nav.ts` if you want one.

**Add or edit a project.** `src/content/caseStudies.ts`, with a matching `work-...` slot in `PhotoSlot` and `photos.ts`. Projects appear on Work and in the sitemap.

**Add a page.** Create `src/pages/YourPage.tsx` using `PageHero`, `Section` and `Seo`. Register it in `src/App.tsx` with `lazy()` and a `<Route>`, add it to `src/content/nav.ts`, and add its path to `STATIC_ROUTES` in `vite.config.ts` for the sitemap.

## Accessibility and performance

- `prefers-reduced-motion` is respected: smooth scrolling and reveals switch off or fall back to plain fades.
- Keyboard: skip link, visible focus rings, and Escape closes the mobile menu.
- Every page is its own lazy-loaded chunk. Photos below the fold load lazily, and the front page photo loads first. Fonts are self-hosted.

## Before you launch

- Add your photos and update their alt text
- Set your social URLs in `.env`
- Replace the example project stories, brand statement, values and process in `src/content/`
