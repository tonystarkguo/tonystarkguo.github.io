import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context: Parameters<typeof GET>[0]) {
  const posts = await getCollection('blog');
  return rss({
    title: 'Tony Blog',
    description: 'Tony 的技术博客 — 前端开发、JavaScript、CSS、浏览器原理等技术分享',
    site: context.site,
    items: posts
      .filter(post => !post.data.draft)
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map(post => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        link: `/blog/${post.id}/`,
        categories: post.data.tags,
      })),
    customData: `<language>zh-CN</language>`,
  });
}
