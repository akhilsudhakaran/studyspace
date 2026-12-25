import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;
export const PER_PAGE = 12;

export async function allPosts() {
  const posts = await getCollection("posts", (p) => !p.data.draft);
  return posts.sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));
}
export const postHref = (p: Post) => `/blog/${p.id}/`;
export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const readingTime = (body = "") => Math.max(1, Math.round(body.split(/\s+/).length / 220));

// Addresses stay as they were on the old site; names are tidied for display.
const names: Record<string, string> = {
  "online-tution": "Online tuition",
  "best-online-tuition": "Best online tuition",
  "cbse-home-tuition": "CBSE home tuition",
  "icse-online-tuition": "ICSE online tuition",
};
export function termName(slug: string) {
  if (names[slug]) return names[slug];
  const s = slug.replace(/-/g, " ").replace(/\b(cbse|icse)\b/g, (m) => m.toUpperCase())
    .replace(/\b(kerala|kochi|english)\b/g, (m) => m[0].toUpperCase() + m.slice(1));
  return s[0].toUpperCase() + s.slice(1);
}
export function terms(posts: Post[], key: "categories" | "tags") {
  const map = new Map<string, Post[]>();
  for (const p of posts) for (const t of p.data[key]) map.set(t, [...(map.get(t) ?? []), p]);
  return [...map].sort((a, b) => b[1].length - a[1].length);
}
export function related(post: Post, posts: Post[], n = 3) {
  const words = new Set(post.id.split("-"));
  const score = (p: Post) =>
    p.data.tags.filter((t) => post.data.tags.includes(t)).length +
    p.id.split("-").filter((w) => w.length > 1 && words.has(w)).length;
  return posts.filter((p) => p.id !== post.id).sort((a, b) => score(b) - score(a) || +b.data.date - +a.data.date).slice(0, n);
}
