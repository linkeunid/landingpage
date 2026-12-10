import { describe, expect, it } from 'vitest';
import { COPY, LINKS } from './home';

describe('home copy', () => {
	it('links enroa.moe and drops Newda', () => {
		expect(LINKS.enroa).toBe('https://enroa.moe');
		expect(JSON.stringify({ COPY, LINKS })).not.toMatch(/newda/i);
	});
	it('EN and ID slips have three picks each and differ', () => {
		expect(COPY.en.enroa.picks).toHaveLength(3);
		expect(COPY.id.enroa.picks).toHaveLength(3);
		expect(COPY.id.enroa.mood).not.toBe(COPY.en.enroa.mood);
	});
	it('No ads value has no proof link', () => {
		expect(COPY.en.values[2].proof).toBeUndefined();
		expect(COPY.id.values[2].proof).toBeUndefined();
	});
});
