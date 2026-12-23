import { describe, expect, it } from 'vitest';
import { PROJECTS, ROLE_META, ROLE_ORDER, presentRoles, byRole } from '../src/data/projects';

describe('project register', () => {
  it('has unique ids and names', () => {
    const ids = PROJECTS.map((p) => p.id);
    const names = PROJECTS.map((p) => p.name);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(names).size).toBe(names.length);
  });

  it('every github link points at a repository in the claricle, eikogram, eikomatrix, or eikopixel org', () => {
    for (const p of PROJECTS) {
      expect(p.github).toMatch(/^https:\/\/github\.com\/(claricle|eikogram|eikomatrix|eikopixel)\/[\w.-]+$/);
    }
  });

  it('every crate name is a valid crates.io crate name', () => {
    for (const p of PROJECTS) {
      if (!p.crate) continue;
      expect(p.crate, `${p.name} crate name`).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });

  it('released packages are published as crates, and in-build ones claim no crate', () => {
    for (const p of PROJECTS) {
      if (p.status === 'released') {
        expect(p.crate, `${p.name} is released but declares no crate`).toBeDefined();
        expect(p.language, `${p.name} is a rust crate`).toBe('rust');
      }
      if (p.status === 'in-build') {
        expect(p.crate, `${p.name} is in build and must not claim a published crate`).toBeUndefined();
      }
    }
  });

  it('eikopixel is registered as the raster super-model, published on crates.io', () => {
    const entry = PROJECTS.find((p) => p.name === 'eikopixel');
    expect(entry, 'eikopixel missing from the register').toBeDefined();
    expect(entry?.role).toBe('super-model');
    expect(entry?.crate).toBe('eikopixel');
    expect(entry?.status).toBe('released');
    expect(entry?.language).toBe('rust');
    expect(entry?.site).toBe('https://www.eikopixel.org/');
    expect(entry?.github).toBe('https://github.com/eikogram/eikogram-emf-ruby');
    expect(entry?.syntaxes).toEqual(['PNG', 'DIB']);
  });

  it('eikopixel-png and eikopixel-dib are the first format-model implementors', () => {
    const expected: Record<string, { syntax: 'PNG' | 'DIB'; github: string }> = {
      'eikopixel-png': { syntax: 'PNG', github: 'https://github.com/eikopixel/eikopixel-png' },
      'eikopixel-dib': { syntax: 'DIB', github: 'https://github.com/eikogram/eikogram-emf-ruby' },
    };
    for (const [name, { syntax, github }] of Object.entries(expected)) {
      const entry = PROJECTS.find((p) => p.name === name);
      expect(entry, `${name} missing from the register`).toBeDefined();
      expect(entry?.role).toBe('format-model');
      expect(entry?.crate).toBe(name);
      expect(entry?.status).toBe('released');
      expect(entry?.language).toBe('rust');
      expect(entry?.github).toBe(github);
      expect(entry?.syntaxes).toContain(syntax);
    }
    expect(byRole('format-model').length).toBe(2);
  });

  it('roles are defined, ordered, and MECE', () => {
    for (const p of PROJECTS) {
      expect(ROLE_ORDER).toContain(p.role);
      expect(ROLE_META[p.role]).toBeDefined();
    }
    // collectively exhaustive: every role in ROLE_ORDER has at least one project
    for (const role of ROLE_ORDER) {
      expect(byRole(role).length, `role ${role} has no projects`).toBeGreaterThan(0);
    }
    // mutually exclusive: the role groups partition the register
    const total = ROLE_ORDER.reduce((sum, role) => sum + byRole(role).length, 0);
    expect(total).toBe(PROJECTS.length);
  });

  it('presentRoles covers exactly the roles that have projects', () => {
    const present = presentRoles().map((r) => r.role);
    expect(present).toEqual(ROLE_ORDER);
  });
});
