import { test, expect } from 'vitest';
import { check } from './request';
import { ROOMS } from './booking';

test('T1–T8 shared schedule', () => {
  const before = structuredClone(ROOMS);
  const cases = [
    ['11:30','60',false,'available'],
    ['10:30','60',false,'overlap'],
    ['11:30','60',true,'room_blocked'],
    ['11:30','0',false,'invalid_time'],
    ['11:30','121',false,'too_long'],
    ['08:00','30',false,'past_time'],
    ['13:00','60',false,'available'],
  ] as const;
  for (const [start, duration, blocked, code] of cases) {
    expect(check(start, duration, blocked, '09:00')).toMatchObject({
      reasonCode: code, isAvailable: code === 'available',
    });
  }
  expect(ROOMS).toEqual(before);
});
test('validate before rules and allow midnight', () => {
  for (const value of ['abc', '-5', '1.5', '', '121']) {
    expect(check('23:00', value, true, '09:00').reasonCode).toBe('invalid_time');
  }
  expect(check('23:00', '60', false, '09:00').isAvailable).toBe(true);
});
