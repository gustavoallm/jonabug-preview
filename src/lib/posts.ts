import type { MarkdownInstance } from 'astro';

export type PostFrontmatter = {
  title: string;
  date: string;
  section: string;
  cover?: string;
  excerpt?: string;
};

export type Post = PostFrontmatter & {
  slug: string;
  Content: MarkdownInstance<PostFrontmatter>['Content'];
};

const modules = import.meta.glob<MarkdownInstance<PostFrontmatter>>('../posts/*.md', { eager: true });

export function getPosts(): Post[] {
  return Object.entries(modules)
    .map(([path, mod]) => ({
      ...mod.frontmatter,
      date: String(mod.frontmatter.date).slice(0, 10),
      slug: path.split('/').pop()!.replace(/\.md$/, ''),
      Content: mod.Content,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}
