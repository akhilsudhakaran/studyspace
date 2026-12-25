import rss from "@astrojs/rss";
import { allPosts, postHref } from "../data/posts";
import { site } from "../data/site";

export async function GET() {
  const posts = await allPosts();
  return rss({
    title: "Study Space blog",
    description: site.description,
    site: site.url,
    items: posts.slice(0, 30).map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: postHref(p) })),
  });
}
