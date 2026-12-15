import 'server-only';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import type { ComponentType } from 'react';
import type { WorkItem, WorkMeta } from '@/content/types';

const WORK_DIR = path.join(process.cwd(), 'src/content/work');

type WorkModule = { default: ComponentType; meta: WorkMeta };

/** Every .mdx file in src/content/work is a project. The file name is the slug. */
export function getWorkSlugs(): string[] {
  return readdirSync(WORK_DIR)
    .filter((file) => file.endsWith('.mdx') && !file.startsWith('_'))
    .map((file) => file.replace(/\.mdx$/, ''));
}

async function loadModule(slug: string): Promise<WorkModule> {
  const mod = (await import(`@/content/work/${slug}.mdx`)) as WorkModule;
  assertMeta(slug, mod.meta);
  return mod;
}

function assertMeta(slug: string, meta: unknown): asserts meta is WorkMeta {
  const m = meta as Partial<WorkMeta> | undefined;
  const missing = (
    ['title', 'summary', 'kind', 'role', 'order'] as const
  ).filter((key) => m?.[key] === undefined);
  if (
    !m ||
    missing.length ||
    !Array.isArray(m.highlights) ||
    !Array.isArray(m.stack)
  ) {
    throw new Error(
      `src/content/work/${slug}.mdx: \`export const meta\` is missing ${
        missing.join(', ') || 'highlights or stack'
      }. See docs/content-guide.md.`
    );
  }
}

export async function getAllWork(): Promise<WorkItem[]> {
  const items = await Promise.all(
    getWorkSlugs().map(async (slug) => ({
      slug,
      ...(await loadModule(slug)).meta,
    }))
  );
  return items.sort((a, b) => a.order - b.order);
}

export async function getWork(slug: string) {
  if (!getWorkSlugs().includes(slug)) return null;
  const { default: Content, meta } = await loadModule(slug);
  const all = await getAllWork();
  const index = all.findIndex((item) => item.slug === slug);
  return {
    item: { slug, ...meta } satisfies WorkItem,
    Content,
    prev: all[index - 1] ?? null,
    next: all[index + 1] ?? null,
  };
}
