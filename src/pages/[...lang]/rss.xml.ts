import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { langPaths, listPosts, ui, type Lang } from '../../site';

export const getStaticPaths = langPaths;

export async function GET({ props, site }: APIContext<{ lang: Lang }>) {
  return rss({
    title: 'Sungje Park',
    description: ui[props.lang].tagline,
    site: site!,
    items: (await listPosts(props.lang)).map(({ entry, href }) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: href,
    })),
  });
}
