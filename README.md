# Academic Faculty Portfolio Template

A clean, responsive, multi-page faculty portfolio template built with **React**, **Vite**, **Tailwind CSS**, **React Router**, and **Lucide React**.

Designed as an editable university monograph template for college professors, lecturers, and class teachers, all personal and academic content lives in a single file: **`src/data/teacherData.js`**.

## Pages Included

1. **Home (`/`)** — Editorial hero with portrait, academic philosophy, key statistics, featured research, latest announcements, and correspondence links.
2. **About Me (`/about`)** — Detailed biography with personal academic profile ledger, academic journey, teaching philosophy, areas of expertise, and professional interests.
3. **Education & Experience (`/education`)** — Current designation summary, educational qualifications, and visual teaching experience timeline.
4. **Teaching & Courses (`/teaching`)** — Teaching methodology, level-filterable course catalog, student learning resources, and academic activities.
5. **Research & Publications (`/research`)** — Research interests, searchable and filterable publication bibliography (articles, conferences, book chapters, books), research projects, and awards.
6. **Achievements (`/achievements`)** — Filterable archive of awards, certifications, FDPs, workshops, seminars, invited lectures, and professional memberships.
7. **Students & Activities (`/students`)** — Mentoring highlights, guided student projects, student achievements, college events, and a filterable photo gallery with lightbox viewer.
8. **Contact (`/contact`)** — Official contact information, college address, social links, validated contact inquiry form, and Google Maps embed slot.

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

To run the logic unit tests:

```bash
npx tsx --test src/utils/portfolio.test.ts
```

## Customizing Your Portfolio

Open **`src/data/teacherData.js`** and replace the bracketed placeholders (for example `[Teacher Full Name]`, `[Department Name]`, `[College / University Name]`) with your verified details.

- **Photographs**: Place your own portrait and campus images in `src/assets/images/` (or `public/images/`) and update `profile.portrait`, `media.*`, and `gallery[].image`.
- **Google Maps**: Paste your campus Google Maps iframe embed URL into `contact.mapEmbedUrl`.
- **Contact Form Delivery**: The contact form includes full client-side validation and confirmation state. To receive real emails in production, wire `handleSubmit` in `src/pages/ContactPage.tsx` to your preferred form endpoint (such as Formspree, EmailJS, or a custom API route).

## Deploying to Vercel (or GitHub Pages / Netlify)

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite (`npm run build`, output directory `dist`).
4. The included `vercel.json` handles client-side route rewrites so refreshing any page (e.g., `/research` or `/teaching`) works cleanly.
