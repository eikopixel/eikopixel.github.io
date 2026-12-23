/**
 * The eikopixel project register.
 *
 * eikopixel is the Eikogram Pixel Model — the format-free raster super-model.
 * Its format models implement the `ToSurface` / `FromSurface` traits in their
 * own crates: eikopixel-png and eikopixel-dib are the first implementors.
 * eikopixel-png is published from the eikopixel/eikopixel-png repository, and
 * eikopixel and eikopixel-dib from the eikogram/eikogram-emf-ruby repository.
 * The Ruby gem eikopixel-png, the pure-Ruby PNG validator of the same name,
 * lives in eikopixel/eikopixel-png-ruby. The hub and tool of the package map
 * is claricle; the vector sibling is eikogram, the Eikogram Drawing Model.
 *
 * Every entry here describes a real repository. Registry links are only
 * present for packages that are actually published; each crate is published
 * on crates.io, so the project grid links its crates.io page.
 */

export type Role = 'super-model' | 'format-model';

/** The raster syntaxes the program works with. */
export type Format = 'PNG' | 'DIB';

/**
 * How the project ships its executable code: `pure` runs anywhere its language
 * runtime runs, `hybrid` has an optional compiled backend, `native` ships a
 * compiled crate as per-platform packages.
 */
export type Packaging = 'pure' | 'hybrid' | 'native';

export interface RoleMeta {
  label: string;
  token: 'ink' | 'blue' | 'violet' | 'amber' | 'green';
  description: string;
}

export const ROLE_ORDER: Role[] = ['super-model', 'format-model'];

export const ROLE_META: Record<Role, RoleMeta> = {
  'super-model': {
    label: 'Super-model',
    token: 'violet',
    description:
      'The format-free projection model — eikopixel, the Eikogram Pixel Model: the raster Surface, the ToSurface and FromSurface traits, and the shared LossReport. Every raster format projects through it.',
  },
  'format-model': {
    label: 'Format models',
    token: 'blue',
    description:
      'Format models that implement the eikopixel traits in their own crates — they own the format vocabulary and the bytes, and project their pixels onto the Surface.',
  },
};

export interface Project {
  id: string;
  name: string;
  title: string;
  tagline: string;
  description: string;
  role: Role;
  syntaxes: Format[];
  packaging: Packaging;
  github: string;
  /** The project's own site, where one exists (e.g. eikopixel.org). */
  site?: string;
  /** The crates.io crate name, where the project is a published Rust crate. */
  crate?: string;
  status: 'released' | 'in-build';
  language: 'ruby' | 'rust';
  featured: boolean;
  order: number;
}

export const PROJECTS: Project[] = [
  {
    id: 'eikopixel',
    name: 'eikopixel',
    title: 'eikopixel',
    tagline: 'The raster super-model: the Eikogram Pixel Model.',
    description:
      'The format-free raster surface: a pixel buffer with width and height, stride, palette, colour space and alpha, the ToSurface and FromSurface projection traits, and the shared LossReport. It declares no format-specific vocabulary and does no format I/O.',
    role: 'super-model',
    syntaxes: ['PNG', 'DIB'],
    packaging: 'native',
    github: 'https://github.com/eikogram/eikogram-emf-ruby',
    site: 'https://www.eikopixel.org/',
    crate: 'eikopixel',
    status: 'released',
    language: 'rust',
    featured: true,
    order: 1,
  },
  {
    id: 'eikopixel-png',
    name: 'eikopixel-png',
    title: 'eikopixel-png',
    tagline: 'The Eikopixel PNG chunk-tree model.',
    description:
      'Eikopixel PNG chunk-tree model: strict decode, pixel surface and byte-faithful serializer. Published on crates.io at 0.2.0 as the PNG format model that implements the eikopixel traits. The Ruby gem of the same name, the pure-Ruby PNG validator, lives in eikopixel/eikopixel-png-ruby.',
    role: 'format-model',
    syntaxes: ['PNG'],
    packaging: 'native',
    github: 'https://github.com/eikopixel/eikopixel-png',
    crate: 'eikopixel-png',
    status: 'released',
    language: 'rust',
    featured: true,
    order: 2,
  },
  {
    id: 'eikopixel-dib',
    name: 'eikopixel-dib',
    title: 'eikopixel-dib',
    tagline: 'The Eikopixel Windows DIB model.',
    description:
      'Eikopixel Windows DIB model: header zoo, pixel decode and serializer. Published on crates.io at 0.1.0 as the Windows DIB format model that implements the eikopixel traits.',
    role: 'format-model',
    syntaxes: ['DIB'],
    packaging: 'native',
    github: 'https://github.com/eikogram/eikogram-emf-ruby',
    crate: 'eikopixel-dib',
    status: 'released',
    language: 'rust',
    featured: true,
    order: 3,
  },
];

export const byRole = (role: Role): Project[] =>
  PROJECTS.filter((p) => p.role === role).sort((a, b) => a.order - b.order);

export const presentRoles = (): { role: Role; meta: RoleMeta }[] =>
  ROLE_ORDER.filter((role) => PROJECTS.some((p) => p.role === role)).map(
    (role) => ({ role, meta: ROLE_META[role] })
  );
