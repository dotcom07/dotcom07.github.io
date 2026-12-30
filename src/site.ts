import { getCollection, type CollectionEntry } from 'astro:content';
import { seriesIds, type SeriesId } from './series';

export type Lang = 'en' | 'ko';
export const langs: Lang[] = ['en', 'ko'];

export const ui = {
  en: {
    tagline: 'Sungje Park, NPU Compiler Engineer at Mobilint. Notes on WebAssembly runtimes and ML compilers.',
    name: 'Sungje Park', role: 'NPU Compiler Engineer',
    intro: 'Compiler backends, AI compilers, WebAssembly runtimes, virtual machines. Contributor to Wasmtime, Cranelift, and Apache TVM.',
    home: 'Home', writing: 'Writing', about: 'CV', recent: 'Recent posts', series: 'Series',
    contents: 'Contents', part: 'Part', draft: 'Draft',
    feed: 'RSS', only: 'Korean only', skip: 'Skip to content',
    ongoing: 'Ongoing', openSource: 'Open source', merged: 'Merged', inReview: 'In review',
    more: (n: number) => `Show ${n} more`,
    categories: { 'computer-systems': 'Computer Systems', 'ai-systems': 'AI Systems', ai: 'Artificial Intelligence' },
  },
  ko: {
    tagline: '박성제, NPU Compiler Engineer at Mobilint. WebAssembly runtime과 ML compiler에 대해 씁니다.',
    name: '박성제', role: 'NPU Compiler Engineer',
    intro: 'Compiler backends, AI compilers, WebAssembly runtimes, virtual machines. Contributor to Wasmtime, Cranelift, and Apache TVM.',
    home: '홈', writing: '글', about: 'CV', recent: '최근 글', series: '시리즈',
    contents: '목차', part: 'Part', draft: '초안',
    feed: 'RSS', only: '영어 글', skip: '본문으로 건너뛰기',
    ongoing: '연재 중', openSource: 'Open source', merged: 'Merged', inReview: 'In review',
    more: (n: number) => `${n}개 더 보기`,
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

/** A series is public once its first chapter is published. `npm run dev` shows all of them. */
export const listSeries = (posts: Post[]) =>
  seriesIds.filter((id) => import.meta.env.DEV || posts.some((p) => p.entry.data.series === id));

export const findChapter = (posts: Post[], id: SeriesId, part: number) =>
  posts.find((p) => p.entry.data.series === id && p.entry.data.part === part);
