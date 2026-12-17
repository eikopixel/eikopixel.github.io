import rss from '@astrojs/rss';
import type { APIContext } from 'astro';

interface PostFrontmatter {
  title: string;
  date: string | Date;
  description?: string;
  draft?: boolean;
}

interface PostModule {
  url?: string;
  frontmatter: PostFrontmatter;
}

// The blog index lists the same files; the feed mirrors that list.
const modules = import.meta.glob<PostModule>('./blog/*.md', { eager: true });

export async function GET(context: APIContext) {
  const posts = Object.entries(modules)
    .filter(([, mod]) => !mod.frontmatter.draft)
    .map(([file, mod]) => ({
      title: mod.frontmatter.title,
      description: mod.frontmatter.description,
      pubDate: new Date(mod.frontmatter.date),
      link:
        mod.url ?? `/blog/${file.replace(/^\.\//, '').replace(/\.md$/, '')}/`,
    }))
    .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: 'eikopixel',
    description:
      'News and updates from eikopixel — the Eikogram Pixel Model: the format-free raster surface and its projection traits.',
    site: context.site ?? import.meta.env.SITE,
    items: posts,
  });
}
