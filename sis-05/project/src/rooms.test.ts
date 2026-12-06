import { describe, expect, it } from 'vitest';
import { canBook, checkRoom } from './booking';
import { filterRooms } from './filter';
import type { Room } from './rooms';

const TEST_ROOMS: Room[] = [
  {
    id: 'a',
    name: 'Room A',
    capacity: 20,
    equipment: ['Projector', 'Whiteboard'],
    blocked: false,
    bookings: [{ start: 600, end: 660 }],
  },
  {
    id: 'b',
    name: 'Room B',
    capacity: 12,
    equipment: ['Projector', 'Monitor'],
    blocked: false,
    bookings: [{ start: 720, end: 780 }],
  },
  {
    id: 'c',
    name: 'Room C',
    capacity: 8,
    equipment: ['Whiteboard'],
    blocked: true,
    bookings: [],
  },
];

describe('Smart Campus rules', () => {
  it('T01 AC1: rejects reversed and past start times', () => {
    expect(canBook({ start: 700, end: 700, now: 600, blocked: false, bookings: [] })).toBe(false);
    expect(canBook({ start: 590, end: 650, now: 600, blocked: false, bookings: [] })).toBe(false);
  });

  it('T02 AC1: rejects end at or beyond invalid day bounds', () => {
    expect(canBook({ start: 1440, end: 1440, now: 600, blocked: false, bookings: [] })).toBe(false);
  });

  it('T03 AC2 B1: exactly 120 minutes is available', () => {
    expect(canBook({ start: 660, end: 780, now: 600, blocked: false, bookings: [] })).toBe(true);
  });

  it('T04 AC2 B2: 121 minutes is unavailable', () => {
    expect(canBook({ start: 660, end: 781, now: 600, blocked: false, bookings: [] })).toBe(false);
  });

  it('T05 AC3 F3: a blocked room is never available', () => {
    expect(canBook({ start: 660, end: 720, now: 600, blocked: true, bookings: [] })).toBe(false);
    expect(checkRoom(TEST_ROOMS, 'c', { start: 660, end: 720, now: 600 })).toBe(false);
  });

  it('T06 AC4 B3: touching a booking at the end is available', () => {
    expect(canBook({
      start: 660,
      end: 720,
      now: 600,
      blocked: false,
      bookings: [{ start: 600, end: 660 }],
    })).toBe(true);
  });

  it('T07 AC4 B4: overlapping a booking is unavailable', () => {
    expect(canBook({
      start: 650,
      end: 710,
      now: 600,
      blocked: false,
      bookings: [{ start: 600, end: 660 }],
    })).toBe(false);
  });

  it('T08 AC5: canBook does not change booking data', () => {
    const bookings = [{ start: 600, end: 660 }];
    const copy = structuredClone(bookings);
    canBook({ start: 660, end: 720, now: 600, blocked: false, bookings });
    expect(bookings).toEqual(copy);
  });

  it('T09 F1 B5: exact capacity equals attendees and is included', () => {
    expect(filterRooms(TEST_ROOMS, { attendees: 12, equipment: [] }).map((room) => room.id)).toEqual(['a', 'b']);
  });

  it('T10 F1 B6: room one below attendees is excluded', () => {
    expect(filterRooms(TEST_ROOMS, { attendees: 13, equipment: [] }).map((room) => room.id)).toEqual(['a']);
  });

  it('T11 F2: requires every selected equipment item', () => {
    expect(filterRooms(TEST_ROOMS, {
      attendees: 1,
      equipment: ['Projector', 'Monitor'],
    }).map((room) => room.id)).toEqual(['b']);
  });

  it('T12 F2: a room with only one selected item is excluded', () => {
    expect(filterRooms(TEST_ROOMS, {
      attendees: 1,
      equipment: ['Projector', 'Monitor'],
    }).map((room) => room.id)).not.toContain('a');
  });

  it('T13 F4: empty state is representable by an empty filter result', () => {
    expect(filterRooms(TEST_ROOMS, {
      attendees: 50,
      equipment: ['Projector'],
    })).toEqual([]);
  });

  it('R2: rejects non-positive and fractional attendee counts', () => {
    for (const attendees of [0, -1, 1.5]) {
      expect(filterRooms(TEST_ROOMS, { attendees, equipment: [] })).toEqual([]);
    }
  });

  it('T14 F5: changing room uses Room A booking', () => {
    expect(checkRoom(TEST_ROOMS, 'a', { start: 630, end: 690, now: 600 })).toBe(false);
  });

  it('T15 F5: changing room uses Room B booking instead', () => {
    expect(checkRoom(TEST_ROOMS, 'b', { start: 630, end: 690, now: 600 })).toBe(true);
  });

  it('T16 INT: filterRooms then checkRoom on the returned room', () => {
    const matches = filterRooms(TEST_ROOMS, {
      attendees: 10,
      equipment: ['Projector'],
    });
    expect(matches.map((room) => room.id)).toEqual(['a', 'b']);
    expect(checkRoom(matches, 'b', { start: 660, end: 720, now: 600 })).toBe(true);
  });
});
