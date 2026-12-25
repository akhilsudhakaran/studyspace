# Going live

Two ways. Both keep every old address working. Take a full backup of the WordPress site
(files and database) before either one.

## A. Cloudflare Pages (recommended)

Free, served from data centres close to visitors, and publishes itself on every push.

1. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and pick this repository.
2. Build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION` = `22`.
   Production branch: `main`.
3. Check the `*.pages.dev` preview address it gives you.
4. Under **Custom domains** add `mystudyspace.org` and `www.mystudyspace.org` and follow the DNS steps.
   If the domain has email (MX) records, copy those across first.

## B. The current Apache / cPanel hosting

1. Run `npm run build`, or download the `website` artifact from the latest run under **Actions**.
2. Move the WordPress files out of `public_html` into a backup folder outside it.
3. Upload everything inside `dist/`, including the hidden `.htaccess` files.

## After either one

- Open the home page, one article, `/courses/` (should land on Courses) and a made-up address (404 page).
- Send yourself an enquiry from a phone.
- In Google Search Console, submit `https://mystudyspace.org/sitemap-index.xml`. The verification
  tags and the Analytics ID carried over; Analytics runs only on the real domain.
