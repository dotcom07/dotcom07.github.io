import { getCollection, type CollectionEntry } from 'astro:content';
import type { SeriesId } from './series';

export type Lang = 'en' | 'ko';
export const langs: Lang[] = ['en', 'ko'];

export const ui = {
  en: {
    tagline: 'Compiler engineer working on WebAssembly runtimes and ML compilers.',
    intro: 'I read systems at the level of their source code: how a runtime, a virtual machine, and a compiler fit together, and how they meet the operating system and the hardware.',
    home: 'Home', writing: 'Writing', about: 'About', recent: 'Recent posts', series: 'Series',
    empty: 'The first chapter is being written.', contents: 'Contents', part: 'Part', draft: 'Draft',
    feed: 'RSS', only: 'Korean only', skip: 'Skip to content',
    categories: { 'computer-systems': 'Computer Systems', 'ai-systems': 'AI Systems', ai: 'Artificial Intelligence' },
  },
  ko: {
    tagline: 'WebAssembly 런타임과 ML 컴파일러를 다루는 컴파일러 엔지니어입니다.',
    intro: '시스템을 소스 코드 수준에서 읽습니다. 런타임, 가상 머신, 컴파일러가 어떻게 맞물리고, 운영체제와 하드웨어를 어떻게 만나는지 기록합니다.',
    home: '홈', writing: '글', about: '소개', recent: '최근 글', series: '시리즈',
    empty: '첫 글을 쓰고 있습니다.', contents: '목차', part: 'Part', draft: '초안',
    feed: 'RSS', only: '영어 글', skip: '본문으로 건너뛰기',
    categories: { 'computer-systems': 'Computer Systems', 'ai-systems': 'AI Systems', ai: 'Artificial Intelligence' },
  },
};

export const href = (lang: Lang, path: string) => (lang === 'ko' ? '/ko' : '') + path;

/** For the `[...lang]` route segment: English has no prefix. */
export const langPaths = () =>
  langs.map((lang) => ({ params: { lang: lang === 'ko' ? 'ko' : undefined }, props: { lang } }));

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  });

export type Post = { entry: CollectionEntry<'posts'>; slug: string; lang: Lang; href: string };

/** Drafts are visible in `npm run dev` only. */
export async function allPosts(): Promise<Post[]> {
  const entries = await getCollection('posts', (p) => import.meta.env.DEV || !p.data.draft);
  return entries
    .map((entry) => {
      const [slug, lang] = entry.id.split('/') as [string, Lang];
      return { entry, slug, lang, href: href(lang, `/posts/${slug}/`) };
    })
    .sort((a, b) => +b.entry.data.date - +a.entry.data.date);
}

/** One entry per post: the requested language, or the other one if untranslated. */
export async function listPosts(lang: Lang): Promise<Post[]> {
  const all = await allPosts();
  return all.filter((p) => p.lang === lang || !all.some((o) => o.slug === p.slug && o.lang === lang));
}

export const findChapter = (posts: Post[], id: SeriesId, part: number) =>
  posts.find((p) => p.entry.data.series === id && p.entry.data.part === part);
