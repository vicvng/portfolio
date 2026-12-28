import { getCollection } from 'astro:content';
import manifest from '../generated/images.json';

type Variant = { w: number; src: string };
const M = manifest as Record<string, { width: number; height: number; variants: Variant[] }>;

/** Adresse interne, en tenant compte du sous-dossier GitHub Pages. */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function asset(path?: string): string {
  if (!path) return '';
  return /^https?:\/\//.test(path) ? path : url(path);
}

/** Versions optimisées d’une image (ou l’original pour GIF, SVG, etc.). */
export function picture(path?: string) {
  if (!path) return null;
  const m = M[path];
  if (!m) return { src: asset(path), full: asset(path), srcset: undefined, width: undefined, height: undefined };
  const v = m.variants;
  return {
    src: asset(v[Math.min(1, v.length - 1)].src),
    full: asset(v[v.length - 1].src),
    srcset: v.map((x) => `${asset(x.src)} ${x.w}w`).join(', '),
    width: m.width,
    height: m.height,
  };
}

export async function getWorks(name: 'professional_projects' | 'artistic_projects') {
  const all = await getCollection(name as any);
  return (all as any[])
    .filter((w) => w.data.published)
    .sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'fr'));
}

export const paragraphs = (text = '') => text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
