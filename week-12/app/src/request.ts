import { availabilityReason, ROOMS } from './booking';

const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
function minutes(value: string) {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
}

const messages = {
  invalid_time: 'Use valid times and whole positive minutes ending by midnight.',
  past_time: 'Choose a start after the current time.',
  too_long: 'Choose at most 120 minutes.',
  room_blocked: 'Room A-101 is blocked.',
  overlap: 'This time overlaps an existing booking.',
  available: 'Room A-101 is free for this interval.',
};

export function check(start: string, durationMinutes: string, roomBlocked: boolean, now: string) {
  const duration = Number(durationMinutes);
  const valid = clock.test(start) && clock.test(now) && /^\d+$/.test(durationMinutes)
    && Number.isSafeInteger(duration) && duration > 0;
  const reasonCode = valid ? availabilityReason({
    start: minutes(start), end: minutes(start) + duration, now: minutes(now),
    blocked: roomBlocked, bookings: ROOMS[0].bookings,
  }) : 'invalid_time';
  return { reasonCode, isAvailable: reasonCode === 'available', message: messages[reasonCode] };
}
