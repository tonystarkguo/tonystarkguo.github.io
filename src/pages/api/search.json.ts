import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const index = posts.map(({ id, data }) => ({
    id,
    slug: id.replace(/\.md$/, ''),
    title: data.title,
    description: data.description,
    tags: data.tags.join(' '),
    category: data.category,
    pubDate: data.pubDate.toISOString().split('T')[0],
  }));

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
};
