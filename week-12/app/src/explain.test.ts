import { expect, test, vi } from 'vitest';
import { availabilityReason, canBook, ROOMS } from './booking';
import { explainAvailability, type Input } from './explain';

function decision(start: string, end: string, blocked = false): Input {
  const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const request = { start: minutes(start), end: minutes(end), now: 540, blocked, bookings: ROOMS[0].bookings };
  return { roomLabel: ROOMS[0].name, start, end,
    isAvailable: canBook(request), reasonCode: availabilityReason(request) };
}
const free = decision('11:00', '12:00');

async function check(input: Input, code: Input['reasonCode'], words: RegExp) {
  expect(input.reasonCode).toBe(code);
  expect(input.isAvailable).toBe(code === 'available');
  const answer = await explainAvailability(input);
  expect(answer.source).toBe('generated');
  expect(answer.explanation).toMatch(words);
}

test('E1 endpoint available', () => check(free, 'available', /^Available/));
test('E2 overlap', () => check(decision('10:30', '11:30'), 'overlap', /^Unavailable.*overlap/));
test('E3 blocked', () => check(decision('11:00', '12:00', true), 'room_blocked', /blocked/));
test('E4 reversed', () => check(decision('12:30', '12:00'), 'invalid_time', /before/));
test('E5 past', () => check(decision('08:00', '08:30'), 'past_time', /current time/));

async function rejectLabel(roomLabel: string) {
  const adapter = vi.fn();
  expect((await explainAvailability({ ...free, roomLabel }, adapter)).source).toBe('invalid');
  expect(adapter).not.toHaveBeenCalled();
}
test('E6 blank', () => rejectLabel('  '));
test('E7 long', () => rejectLabel('x'.repeat(500)));

test('E8 timeout', async () => {
  vi.useFakeTimers();
  try {
    const result = explainAvailability(free, () => new Promise(() => {}), 50);
    await vi.advanceTimersByTimeAsync(50);
    expect(await result).toMatchObject({ source: 'fallback', explanation: expect.stringMatching(/^Available/) });
  } finally {
    vi.useRealTimers();
  }
});

test('E9 error', async () => {
  const result = await explainAvailability(decision('10:30', '11:30'), async () => { throw new Error('offline'); });
  expect(result.source).toBe('fallback');
  expect(result.explanation).toMatch(/^Unavailable.*overlap/);
});

test('F2 discard contradiction and invented time', async () => {
  const result = await explainAvailability(free, async () => ({ explanation: 'Unavailable until 13:40.' }));
  expect(result.source).toBe('fallback');
  expect(result.explanation).toMatch(/^Available/);
});

test('V1 reject reversed interval reported as free before adapter call', async () => {
  const adapter = vi.fn();
  const result = await explainAvailability({ ...free, start: '12:30' }, adapter);
  expect(result.source).toBe('invalid');
  expect(adapter).not.toHaveBeenCalled();
});

test('V2 send only the five contract fields', async () => {
  const extended = { ...free, privateNote: 'fixture' };
  const adapter = vi.fn(async () => ({ explanation: '' }));
  await explainAvailability(extended, adapter);
  expect(adapter).toHaveBeenCalledWith(free);
});
