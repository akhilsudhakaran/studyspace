// Old addresses → new ones. Used for every host (see postbuild.mjs). Pages that kept their
// address are not listed. ":name" matches one part of an address, "*" at the end the rest.
export const redirects = [
  ["/online-tuition-courses-kerala/", "/online-platform-for-learning/"], // linked from about 75 places in old articles
  ["/courses/", "/online-platform-for-learning/"],
  ["/services/", "/online-tuition-services-kerala/"],
  ["/about/", "/about-us-study-from-home-tuition/"],
  ["/about-us/", "/about-us-study-from-home-tuition/"],
  ["/coach/", "/about-us-study-from-home-tuition/"],
  ["/contact/", "/contact-online-tuition-kerala/"],
  ["/blog/", "/online-tuition-in-kerala/"],
  ["/home-clonex/", "/"],
  ["/best-online-tuition-kerala/", "/"],
  ["/blog/category/icse-online-stution/", "/blog/category/icse-online-tuition/"],
  ["/blog/best-affordable-online-tuition-for-my-child-in-kerala/", "/online-tuition-in-kerala/"], // was published empty
  ["/blog/best-online-tuition-for-cbse-class-12-students-2/*", "/blog/best-online-tuition-for-cbse-class-12-students/"],
  ["/blog/author/*", "/online-tuition-in-kerala/"],
  ["/blog/category/:term/page/*", "/blog/category/:term/"], // WordPress page numbers
  ["/blog/tag/:term/page/*", "/blog/tag/:term/"],
  ["/blog/:kind/:term/feed/", "/blog/:kind/:term/"], // WordPress made a feed for every page
  ["/blog/:post/feed/", "/blog/:post/"],
  ["/feed/", "/feed.xml"],
  ["/comments/feed/", "/feed.xml"],
  ["/sitemap.xml", "/sitemap-index.xml"],
  ["/sitemap-blog.xml", "/sitemap-index.xml"],
  ["/sitemap_index.xml", "/sitemap-index.xml"],
  ["/wp-sitemap.xml", "/sitemap-index.xml"],
];

/** The regular expression for an old address; each :name becomes a numbered group. */
export function pattern(from) {
  const body = from
    .replaceAll(".", "\\.")
    .replace(/:[a-z]+/g, "([^/]+)")
    .replace(/\*$/, ".*")
    .replace(/\/$/, "/?");
  return `^${body}$`;
}

/** The new address, with :name parts written as $1, $2 and so on. */
export function target(from, to) {
  const names = from.match(/:[a-z]+/g) ?? [];
  return names.reduce((result, name, i) => result.replace(name, "$" + (i + 1)), to);
}

/** Where an address goes now, or null if it has not moved. */
export function follow(path) {
  for (const [from, to] of redirects) {
    const match = path.match(new RegExp(pattern(from)));
    if (match) return target(from, to).replace(/\$(\d)/g, (_, n) => match[n]);
  }
  return null;
}
