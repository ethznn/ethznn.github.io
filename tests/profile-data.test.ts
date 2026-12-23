import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { experiences, profile } from '../src/data/profile';

const dir = new URL('../src/content/stories/', import.meta.url);
const stories = readdirSync(dir).map((name) => ({ name, text: readFileSync(new URL(name, dir), 'utf8') }));
const publicCopy = JSON.stringify({ profile, experiences }) + stories.map(({ text }) => text).join('\n');

describe('public profile data', () => {
  it('positions the profile as a product engineer and keeps the company titles factual', () => {
    expect(profile.title).toBe('Product Engineer');
    expect(experiences.map(({ role }) => role)).toEqual(['Software Engineer', 'Software Engineer']);
  });

  it('keeps internal notes out of public copy', () => {
    expect(publicCopy).not.toMatch(/기억이 불확실|확인되지 않은|CAR-\d{4}|01_raw|02_career_wiki/);
  });

  it('keeps business scale, revenue and usage figures out of public copy', () => {
    const counts = /\d[\d,.]*\s?(?:만|억|천)+\s?(?:여\s?)?(?:명|건|개|행|원|문항)|\d[\d,]{2,}\s?(?:명|건|개|행|원|문항)|(?:이용자|고객|회원|구독|매출|전환율|갱신율)[^\n]{0,12}\d[\d,.]*\s?(?:%|명|원)/;
    expect(publicCopy).not.toMatch(counts);
    expect(publicCopy).toContain('16.2초');
  });

  it('does not publish reflections the author has not stated', () => {
    expect(publicCopy).not.toMatch(/다시 (시작)?한다면|아쉬운 점|이 일에서 얻은 기준/);
  });

  it('links every project mentioned in the experience to an existing story', () => {
    const slugs = stories.map(({ name }) => `/stories/${name.replace('.md', '')}/`);
    const links = experiences.flatMap(({ sections }) => sections.flatMap((section) => section.links ?? []));
    expect(links.length).toBe(7);
    for (const link of links) expect(slugs).toContain(link.href);
  });

  it('uses the verified public contact destinations', () => {
    expect(profile.links.map(({ href }) => href)).toEqual([
      'https://www.linkedin.com/in/prayeo',
      'https://github.com/ethznn',
      'mailto:prxyeo@gmail.com',
    ]);
  });
});
