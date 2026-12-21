import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { PROJECTS, type Format } from '../src/data/projects';

describe('site sanity', () => {
  it('the featured grid is drawn from the register', () => {
    const featured = PROJECTS.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThan(0);
    for (const p of featured) {
      expect(PROJECTS, `${p.name} is not in the register`).toContain(p);
    }
  });

  it('every project link uses https', () => {
    for (const p of PROJECTS) {
      expect(p.github.startsWith('https://')).toBe(true);
      if (p.site) expect(p.site.startsWith('https://')).toBe(true);
    }
  });

  it('the register includes the core projects the thesis needs', () => {
    // the thesis requires the raster super-model and its first format models
    const names = PROJECTS.map((p) => p.name);
    for (const required of ['eikopixel', 'eikopixel-png', 'eikopixel-dib']) {
      expect(names, `${required} missing from the register`).toContain(required);
    }
  });

  it('the super-model is registered as released and the format models as released implementors', () => {
    const superModel = PROJECTS.find((x) => x.name === 'eikopixel');
    expect(superModel, 'eikopixel missing').toBeDefined();
    expect(superModel?.role).toBe('super-model');
    expect(superModel?.status).toBe('released');
    expect(superModel?.crate).toBe('eikopixel');
    expect(superModel?.site).toBe('https://www.eikopixel.org/');

    for (const name of ['eikopixel-png', 'eikopixel-dib']) {
      const p = PROJECTS.find((x) => x.name === name);
      expect(p, `${name} missing`).toBeDefined();
      expect(p?.role).toBe('format-model');
      expect(p?.status).toBe('released');
      expect(p?.crate).toBe(name);
    }
  });

  it('every project declares syntaxes from the format vocabulary and a valid packaging', () => {
    const vocabulary = new Set(['PNG', 'DIB']);
    for (const p of PROJECTS) {
      for (const f of p.syntaxes) {
        expect(vocabulary.has(f), `${p.name} declares unknown format ${f}`).toBe(true);
      }
      expect(['pure', 'hybrid', 'native'], `${p.name} packaging`).toContain(p.packaging);
    }
  });

  it('the core syntaxes are each provided by at least one project', () => {
    const core: Format[] = ['PNG', 'DIB'];
    for (const f of core) {
      expect(
        PROJECTS.some((p) => p.syntaxes.includes(f)),
        `${f} is provided by no project`
      ).toBe(true);
    }
  });

  it('every core syntax has a format-model implementor', () => {
    for (const f of ['PNG', 'DIB'] as Format[]) {
      expect(
        PROJECTS.some((p) => p.role === 'format-model' && p.syntaxes.includes(f)),
        `${f} has no format-model provider`
      ).toBe(true);
    }
  });

  it('every project link is structurally valid', () => {
    const github = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/;
    const site = /^https:\/\/[\w.-]+\/?$/;
    const crate = /^[a-z][a-z0-9-]*$/;
    for (const p of PROJECTS) {
      expect(p.github, `${p.name} github url`).toMatch(github);
      if (p.site) expect(p.site, `${p.name} site url`).toMatch(site);
      if (p.crate) expect(p.crate, `${p.name} crate name`).toMatch(crate);
    }
  });

  it('every crates.io link rendered by the quickstart points at a published register crate', () => {
    const source = readFileSync(new URL('../src/components/Quickstart.astro', import.meta.url), 'utf8');
    const names = [...source.matchAll(/https:\/\/crates\.io\/crates\/([a-z][a-z0-9-]*)/g)].map((m) => m[1]);
    expect(names.length).toBeGreaterThan(0);
    const published = new Set(
      PROJECTS.filter((p) => p.status === 'released' && p.crate).map((p) => p.crate)
    );
    for (const name of names) {
      expect(published.has(name), `${name} is not a published register crate`).toBe(true);
    }
  });
});
