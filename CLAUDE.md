# Gustavo Rodrigues: personal site and blog

Specs and working rules for anyone, human or AI agent, changing this repository.

## Goal

A personal site that shows who Gustavo is, what he has worked on and what he thinks.

- **Readers:** developers, engineering leads and people who might want to work with him.
- **Success:** a visitor understands who he is within a minute, reads an article, and knows how to get in touch.
- **Focus:** the person and his experience. No single employer, industry or technology leads the page.

## Stack

| Part | Choice |
|---|---|
| Framework | Next.js 16, App Router, `output: "export"` |
| Language | TypeScript, `strict` |
| Styling | Tailwind CSS 4, tokens declared with `@theme` |
| Articles | MDX files in `content/posts`, through `@next/mdx` |
| Code blocks | Shiki, at build time |
| Lint and format | Biome |
| Tests | Playwright, with axe for accessibility |
| Package manager | pnpm |
| Hosting | GitHub Pages, deployed by GitHub Actions |

No database, CMS, server or analytics. Ask before adding a dependency, and say what it replaces.

### Static export limits

GitHub Pages only serves files, so these do not work: server actions, `redirects`, `rewrites`, `headers`, middleware or proxy, ISR, cookies, and the default image optimizer.

- Set `images.unoptimized` and commit images already sized and compressed.
- Dynamic routes need `generateStaticParams`.
- Route handlers must be `GET` and `force-static` (RSS, for example).
- The site is served from the domain root, so no `basePath`.

## Structure

```
app/                  Routes: home, blog index, blog/[slug], feed.xml, sitemap
components/           Shared components
content/posts/        One MDX file per article
content/profile.ts    Skills, timeline and interests shown on the home page
lib/                  Post loading, dates, metadata
public/               Images and static files
tests/                Playwright tests
.github/workflows/    Checks and deploy
```

## Commands

These are the script names to define in `package.json`.

```
pnpm dev          Start the local server
pnpm lint         Check with Biome
pnpm typecheck    Run tsc --noEmit
pnpm build        Write the static site to out/
pnpm test         Run Playwright against out/
```

## Design

Source of truth: [Figma, "Version 2" frames](https://www.figma.com/design/pwkFexjv4XnbIAok7Px0Iz). Desktop is 1440 wide and mobile is 390.

| Token | Value | Use |
|---|---|---|
| `pitch` | `#12402f` | Header and contact background |
| `line` | `#5b9179` | Pitch lines around the photo |
| `ball` | `#dcf04a` | Accent, buttons and interests background |
| `ink` | `#10241b` | Text |
| `muted` | `#4d6157` | Secondary text |
| `rule` | `#c9d6cc` | Borders |
| `white` | `#ffffff` | Page background |

- **Typeface:** Schibsted Grotesk (400, 500, 700, 800) through `next/font`.
- **Signature element:** the photo sits in the centre circle of a football pitch. Keep it.
- **One light theme.** Yellow is never used for text on white, because it is unreadable.
- **Layout:** no sideways scroll at 360px. Touch targets are at least 44px.

### Home page, in order

1. Header: photo, greeting, role, short introduction, "Read the blog" and "Contact me"
2. Companies
3. What I do
4. How I got here (timeline)
5. Away from the keyboard
6. From the blog (latest three articles)
7. Say hello: email and LinkedIn, nothing else

## Writing

- English, first person, plain and friendly. Short sentences, no buzzwords.
- Explain terms a client may not know, such as "harness".
- Opinions are Gustavo's own. An agent may suggest or edit, but never invents an opinion, anecdote, number, client or testimonial.
- Some client work cannot be named. Use only the clients and facts already in `content/profile.ts`, and ask before adding any other.
- Side projects are mentioned once, in the contact section. No "hire me" banners.

## Publishing an article

1. Create `content/posts/<slug>.mdx`. The slug is lowercase with hyphens, and never changes after publishing.
2. Export its metadata:

   ```ts
   export const metadata = {
     title: "How I use AI at work, and where I don't",
     description: "One or two sentences for search results and link previews.",
     date: "2027-01-15",
     tags: ["ai", "workflow"],
   }
   ```

3. Open a pull request. Merging it to `main` publishes the article.

This repository is public, so drafts pushed here can be read by anyone. Keep private drafts outside it.

## Quality bar

- WCAG 2.2 AA: contrast, visible focus, keyboard use, alt text, reduced motion.
- Lighthouse 95 or higher in every category on mobile.
- Server components by default. Add `"use client"` only for real interaction.
- Every page has a title, description, canonical URL and share image.
- No `any`, no unused code and no commented-out code.

## Working process

- One small step per branch and pull request, and Gustavo reviews each before the next one starts.
- Each pull request says what changed, how to check it and what was left out.
- Never push directly to `main`, and never merge without Gustavo's approval.
- Never commit secrets, private client details or personal documents.

**Done means** lint, typecheck, build and tests all pass, and the page has been checked at 390px and 1440px.

## Plan

- [x] **1. Foundation:** Next.js, TypeScript, Tailwind, Biome, tokens, font and checks on pull requests
- [x] **2. Header:** navigation, photo circle, introduction and companies
- [x] **3. Home content:** skills, timeline, interests and contact
- [ ] **4. Blog:** MDX, article page, blog index and code blocks
- [ ] **5. Discovery:** metadata, share images, sitemap and RSS
- [ ] **6. Tests and deploy:** Playwright, accessibility checks and GitHub Pages
- [ ] **7. First article**

Later, only if needed: own domain, comments with Giscus, Portuguese version.
