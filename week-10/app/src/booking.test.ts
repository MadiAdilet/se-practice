import { expect, test } from 'vitest';
import { canBook } from './booking';
import { ROOMS } from './App';

const freshBookings = () => [{ start: 600, end: 660 }];
const defaults = () => ({
  now: 540,
  blocked: false,
  bookings: freshBookings(),
});

test('T01 AC4: touching after is available', () => {
  expect(canBook({ ...defaults(), start: 660, end: 720 })).toBe(true);
});

test('T02 AC1: starting at now is unavailable', () => {
  expect(canBook({ ...defaults(), start: 540, end: 570 })).toBe(false);
});

test('T03 AC1: zero duration is unavailable', () => {
  expect(canBook({ ...defaults(), start: 720, end: 720 })).toBe(false);
});

test('T04 AC1: reversed request is unavailable', () => {
  expect(canBook({ ...defaults(), start: 750, end: 720 })).toBe(false);
});

test('T05 AC1: request past day end is unavailable', () => {
  expect(canBook({ ...defaults(), start: 1380, end: 1441 })).toBe(false);
});

test('T06 AC2: exactly 120 minutes is available', () => {
  expect(canBook({ ...defaults(), start: 720, end: 840 })).toBe(true);
});

test('T07 AC2: 121 minutes is unavailable', () => {
  expect(canBook({ ...defaults(), start: 720, end: 841 })).toBe(false);
});

test('T08 AC4: touching before is available', () => {
  expect(canBook({ ...defaults(), start: 570, end: 600 })).toBe(true);
});

test('T09 AC4: partial overlap is unavailable', () => {
  expect(canBook({ ...defaults(), start: 630, end: 690 })).toBe(false);
});

test('T10 AC4: containing a booking is unavailable', () => {
  expect(canBook({ ...defaults(), start: 570, end: 690 })).toBe(false);
});

test('T11 AC4: request inside a booking is unavailable', () => {
  expect(canBook({ ...defaults(), start: 615, end: 645 })).toBe(false);
});

test('T12 AC4: identical interval is unavailable', () => {
  expect(canBook({ ...defaults(), start: 600, end: 660 })).toBe(false);
});

test('T13 AC3: blocked room is unavailable', () => {
  expect(canBook({ ...defaults(), start: 660, end: 720, blocked: true })).toBe(false);
});

test('T14 AC4: empty booking list allows the request', () => {
  expect(canBook({ ...defaults(), start: 630, end: 690, bookings: [] })).toBe(true);
});

test('AC5: available check does not change bookings', () => {
  const bookings = freshBookings();
  const before = structuredClone(bookings);
  expect(canBook({ start: 660, end: 720, now: 540, blocked: false, bookings })).toBe(true);
  expect(bookings).toEqual(before);
});

test('X1 AC1: end exactly at day boundary is allowed', () => {
  expect(canBook({ ...defaults(), start: 1320, end: 1440 })).toBe(true);
});

test('X2 AC1: request starting one minute after now is allowed', () => {
  expect(canBook({ ...defaults(), start: 541, end: 571 })).toBe(true);
});

test('BUG-A AC4: request touching both bookings is available', () => {
  const bookings = [
    { start: 600, end: 660 },
    { start: 720, end: 780 },
  ];
  expect(canBook({ start: 660, end: 720, now: 540, blocked: false, bookings })).toBe(true);
});

test('BUG-B AC5: available check does not change bookings', () => {
  const bookings: { start: number; end: number }[] = [];
  const before = structuredClone(bookings);
  expect(canBook({ start: 720, end: 780, now: 540, blocked: false, bookings })).toBe(true);
  expect(bookings).toEqual(before);
});

test('R2: only one fictional room is available', () => {
  expect(ROOMS).toHaveLength(1);
});
