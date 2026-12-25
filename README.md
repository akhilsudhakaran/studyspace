# mystudyspace.org

The website for Study Space, online tuition in Kerala. It is a static site built with
[Astro](https://astro.build): the build turns it into plain files that any host can serve.
There is no server or database to maintain, patch or overload.

## Run it

You need [Node.js 22](https://nodejs.org/).

```bash
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # makes dist/, with search, redirects and security headers
npm run preview    # serves dist/ the way the real host does
npm run check      # types, links, and every address from the old site
```

## Change things

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, email, hours, social links, rating | `src/data/site.ts` |
| Programmes, fees, what each class can take | `src/data/programmes.ts` |
| About text, founders, reasons, reviews, questions | `src/data/content.ts` |
| Theme colours | top of `src/styles/site.css`, names in `src/data/themes.ts` |
| An old address that should lead somewhere new | `tools/redirects.mjs` |

**A new article:** add `src/content/posts/my-article.md` and its picture in `src/assets/posts/`.
The file name becomes the address, `/blog/my-article/`. The build makes the small picture sizes,
the blog pages, the search index, the feed and the sitemap. Copy the top lines of any existing
article; `draft: true` keeps one hidden.

**A new theme:** copy one `[data-theme]` block in `site.css`, change the colours, and add its
name to `themes.ts`. Everything, including the staircase, picks it up.

**A new programme:** add it to `programmes.ts`. The home, services, courses, fees and form pages
all read from there.

## How it is put together

| Path | What it is |
| --- | --- |
| `src/pages/` | One file per page. Addresses match the old WordPress site to keep search rankings. |
| `src/components/Stairs.astro` | The home page staircase: pick a class, see its fees. Works without JavaScript. |
| `src/components/Block.astro` | The shapes and patterns everything decorative is built from. |
| `src/scripts/site.ts` | All the JavaScript: themes, staircase, form, map, search, analytics. |
| `tools/postbuild.mjs` | Writes headers and redirects for Cloudflare and for Apache. |
| `tools/check-site.mjs` | Fails the build on a dead link, a lost old address or filler text. |

## The enquiry form

By default it writes the enquiry and opens WhatsApp or email for the visitor to press send, so it
needs no account. To receive enquiries directly, set `PUBLIC_FORM_ENDPOINT` to a form service
such as Formspree or Web3Forms (see `.env.example`) and build again.

Going live: see [DEPLOY.md](DEPLOY.md).
