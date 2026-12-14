import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { getExcerpt, getPublishedPosts } from '../utils/blog';

export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts();

  return rss({
    title: SITE.title,
    description: SITE.subtitle,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description || getExcerpt(post.body).text,
      link: `/post/${post.id}/`,
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
};
