import { describe, expect, it } from 'vitest';
import { COPY, LINKS } from './home';

describe('home copy', () => {
	it('links enroa.moe and drops Newda', () => {
		expect(LINKS.enroa).toBe('https://enroa.moe');
		expect(JSON.stringify({ COPY, LINKS })).not.toMatch(/newda/i);
	});
	it('EN and ID slips have three picks each, every one with reasons, and differ', () => {
		for (const l of ['en', 'id'] as const) {
			expect(COPY[l].enroa.picks).toHaveLength(3);
			for (const p of COPY[l].enroa.picks) {
				expect(p.title).not.toBe('');
				expect(p.why.length).toBeGreaterThan(0);
				expect(p.why.every(Boolean)).toBe(true);
			}
		}
		expect(COPY.id.enroa.mood).not.toBe(COPY.en.enroa.mood);
	});
	it('enroa is live and its action opens mood search', () => {
		expect(COPY.en.enroa.state).toBe('Live');
		expect(COPY.id.enroa.state).toBe('Aktif');
		expect(LINKS.enroaDiscover).toBe('https://enroa.moe/discover');
	});
	it('Keep less cites both privacy pages; No ads has no proof link', () => {
		expect(COPY.en.values[1].proofs?.map((p) => p.href)).toEqual([
			'https://lkmn.link/privacy',
			'https://enroa.moe/privacy'
		]);
		expect(COPY.id.values[1].proofs).toHaveLength(2);
		expect(COPY.en.values[2].proofs).toBeUndefined();
		expect(COPY.id.values[2].proofs).toBeUndefined();
	});
});
