import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export interface TaxonomyTerm {
  slug: string;
  name: string;
  count: number;
  posts: PostEntry[];
}

export interface PageSlice<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  prevUrl?: string;
  nextUrl?: string;
}

export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    return diff !== 0 ? diff : a.id.localeCompare(b.id);
  });
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: '2-digit',
  timeZone: 'Australia/Sydney',
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

function hasUppercase(value: string): boolean {
  return /[A-Z]/.test(value);
}

export function getTaxonomy(
  posts: PostEntry[],
  field: 'categories' | 'tags',
): TaxonomyTerm[] {
  const map = new Map<string, TaxonomyTerm>();

  for (const post of posts) {
    const seenInPost = new Set<string>();
    for (const rawTerm of post.data[field]) {
      const slug = slugify(rawTerm);
      if (!slug || seenInPost.has(slug)) continue;
      seenInPost.add(slug);

      const existing = map.get(slug);
      if (existing) {
        existing.count += 1;
        existing.posts.push(post);
        if (!hasUppercase(existing.name) && hasUppercase(rawTerm)) {
          existing.name = rawTerm;
        }
      } else {
        map.set(slug, {
          slug,
          name: rawTerm,
          count: 1,
          posts: [post],
        });
      }
    }
  }

  return Array.from(map.values()).sort((a, b) => a.slug.localeCompare(b.slug));
}

export function getCanonicalTermMap(
  posts: PostEntry[],
  field: 'categories' | 'tags',
): Map<string, string> {
  const terms = getTaxonomy(posts, field);
  return new Map(terms.map((t) => [t.slug, t.name]));
}

export function getExcerpt(
  body: string | undefined,
  maxWords = 70,
): { text: string; truncated: boolean } {
  if (!body) {
    return { text: '', truncated: false };
  }

  const stripped = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\|/g, ' ')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!stripped) {
    return { text: '', truncated: false };
  }

  const words = stripped.split(' ');
  if (words.length <= maxWords) {
    return { text: stripped, truncated: false };
  }

  return {
    text: `${words.slice(0, maxWords).join(' ')}…`,
    truncated: true,
  };
}

function normalizeBasePath(basePath: string): string {
  const withLeading = basePath.startsWith('/') ? basePath : `/${basePath}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function pageUrl(basePath: string, page: number): string {
  const base = normalizeBasePath(basePath);
  return page <= 1 ? base : `${base}page/${page}/`;
}

export function getPageSlice<T>(
  items: T[],
  page: number,
  pageSize: number,
  basePath: string,
): PageSlice<T> {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    currentPage,
    totalPages,
    prevUrl: currentPage > 1 ? pageUrl(basePath, currentPage - 1) : undefined,
    nextUrl: currentPage < totalPages ? pageUrl(basePath, currentPage + 1) : undefined,
  };
}
