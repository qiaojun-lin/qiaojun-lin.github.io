# Qiao-Jun Lin — Personal Website

A photo-led, creative personal website built with Astro and deployed on GitHub Pages.

## 1. Run locally

Install Node.js 22 or later, then:

```bash
npm install
npm run dev
```

Open the local address printed by Astro (usually http://localhost:4321).

## 2. Replace the sample images and text

- Add your homepage image as `public/images/hero.jpg`.
- Add your portrait as `public/images/about.jpg`.
- Add gallery images under `public/images/`.
- Add your CV as `public/documents/cv.pdf`.
- Update the introduction and timeline in `src/pages/about.astro`.
- Update the email link in `src/components/SiteHeader.astro` (replace the placeholder address).
- Murmur lists six notes per page; older notes are available through pagination.

The homepage hero is currently a CSS placeholder. To use your photo, edit the `.hero-photo` element in `src/pages/index.astro` to:

```astro
<div class="hero-photo">
  <img src="/images/hero.jpg" alt="Qiao-Jun Lin" />
</div>
```

Then add this CSS:

```css
.hero-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

## 3. Add a publication

Create a Markdown file in `src/content/publications/`, for example `2027-new-paper.md`:

```md
---
title: "Your paper title"
authors: "Lin, Q.-J., Coauthor, A., and Coauthor, B."
journal: "Journal of Example Studies"
year: 2027
status: "published"
doi: "10.xxxx/example"
url: "https://doi.org/10.xxxx/example"
pdf: ""
topics:
  - Tropical dynamics
featured: true
---

Optional short note about the paper.
```

Valid statuses: `published`, `accepted`, `under-review`, `preprint`.

## 4. Add a Murmur note

Create a Markdown file in `src/content/murmur/`:

```md
---
title: "A small note"
date: 2026-12-04
category: "Thoughts"
pseudonym: "a small note"
cover: "/images/my-photo.jpg"
tags:
  - everyday
draft: false
---

Write freely here. A short paragraph is enough.
```

Set `draft: true` to keep a note off the public website.

## 5. Add a Gallery image

1. Put an image in `public/images/`.
2. Create a Markdown file in `src/content/gallery/`.
3. Set `image: "/images/your-image.jpg"` and choose a category.

## 6. GitHub Pages deployment

1. Create or update the repository named `qiaojun-lin.github.io`.
2. Upload/push all project files to the `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. The included workflow `.github/workflows/deploy.yml` will build and deploy the site after each push.
6. Your website will be published at `https://qiaojun-lin.github.io`.

## 7. Set up Pages CMS

1. Visit https://app.pagescms.org/ and sign in with GitHub.
2. Install/authorize the Pages CMS GitHub App for the `qiaojun-lin.github.io` repository.
3. Open the repository. Pages CMS reads the `.pages.yml` file at the repository root.
4. Check the Publications, Murmur notes, Gallery, and Research topics collections.
5. Add/upload content and save. Each save creates a Git commit; GitHub Actions rebuilds the site.

Note: Pages CMS is an optional browser-based editor. The site itself remains a static Astro site hosted by GitHub Pages.

## Project structure

```text
src/
  components/       Shared navigation, footer, cards
  content/
    publications/   One Markdown file per paper
    murmur/         One Markdown file per note
    gallery/        One Markdown file per photo
    research/       Research topic descriptions
  layouts/          Shared page layout
  pages/            Website routes
  styles/           Global visual system
public/
  images/           Website and gallery images
  documents/        CV and downloadable files
.github/workflows/  GitHub Pages deployment
.pages.yml          Pages CMS editor configuration
```

## Before publishing

- Replace all sample content and sample publication metadata.
- Review which Murmur notes should be public.
- Do not commit private photos, unpublished manuscripts, or sensitive information.
- Check all links and image paths after deployment.
