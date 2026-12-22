# godwinubani.me

Personal website of Godwin Ubani: technopreneur and software engineer.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and Lucide icons.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static build into ./out
```

## Updating content (no coding knowledge needed)

All text lives in three files. Edit the words between the quotes and save.

| What | File |
| --- | --- |
| Name, email, phone, location, photos, social links | `src/content/site.ts` |
| The projects (descriptions, focus areas, tags, website links) | `src/content/projects.ts` |
| The book (description, chapters, page count) | `src/content/book.ts` |
| About text and "What I bring to a company" | `src/content/profile.ts` |

### Photos

The two photos are `public/images/portrait-godwin.webp` (top of the page) and `public/images/portrait-about.jpg` (About). To change one, add a 4:5 photo to that folder and update its path in `src/content/site.ts`.

### Product images

Each product's image lives in `public/images/projects/` (e.g. `vetted.webp`). To replace one:

1. Save the new image there (WebP, PNG or JPG; at least 1600px wide looks sharpest).
2. In `src/content/projects.ts`, update that product's `screenshot` with the file path and its width and height in pixels.
3. Optionally set `link: "https://..."` to show a "Visit" link on the project page.

### The book

The PDF is `public/books/shield-up-defending-your-digital-world.pdf` and the cover is `public/images/shield-up-cover.webp`. To publish a new edition, replace the PDF with the new file under the same name, then update the page count in `src/content/book.ts`. "Read the book" opens the PDF in the browser and "Download" saves it to the visitor's device.

### Social sharing image

The image shown when the site is shared is `src/app/opengraph-image.png` (1200×630). Replace that file to change it.

## Contact and socials

The Contact section shows your email, phone, location and social profiles. To add or change a social profile, edit the `socials` list in `src/content/site.ts`.

## Links page (for social media bios)

`godwinubani.me/links` shows your companies, book, social profiles and a "Save contact" button. It uses the same content files as the main site, so it updates by itself. The page is `src/app/links/page.tsx`.

## Deploying (GitHub Pages)

The site is served by GitHub Pages from the `gh-pages` branch, which holds only the built files. The `main` branch holds the source.

To publish changes:

```bash
git add -A && git commit -m "Update site" && git push   # save the source
npm run deploy                                           # build and publish
```

`npm run deploy` builds the site into `./out` and pushes it to `gh-pages`. GitHub Pages updates within a minute or two. The custom domain `godwinubani.me` is kept via the `CNAME` file it writes.

## Structure

```
src/
  app/                  routes, metadata, sitemap, robots, OG image
    work/[slug]/        individual project pages
  components/
    layout/             navigation, footer
    sections/           homepage sections (Hero, Work, About, …)
    projects/           product visuals (one per product)
    contact/            copy-email button
    ui/                 shared building blocks
  content/              all editable text
  lib/                  search engine data
```
