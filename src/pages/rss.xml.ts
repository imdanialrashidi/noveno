import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { publishedBlog } from "../data/published";
import { FALLBACK_SITE_ORIGIN } from "../../scripts/lib/site-origin.mjs";

export async function GET(context: { site?: URL }) {
  const posts = publishedBlog(await getCollection("blog"));
  return rss({
    title: "وبلاگ نوونو | یادداشت‌هایی درباره ساخت محصول، فروش و جذب مشتری",
    description:
      "یادداشت‌های کاربردی نوونو درباره ساخت محصول، مسیر جذب، ثبت درخواست و تصمیم‌های فنی؛ بدون وعدهٔ نتیجهٔ تضمینی.",
    site: context.site ?? new URL(FALLBACK_SITE_ORIGIN),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.published_at,
      author: post.data.author,
      categories: [post.data.category, ...post.data.tags],
      link: `/blog/${post.id}/`,
    })),
    customData: `<language>fa</language>`,
  });
}
