import type { Room } from './rooms';

type BookingInterval = { start: number; end: number };

export function canBook({
  start,
  end,
  now,
  blocked,
  bookings,
}: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: BookingInterval[];
}): boolean {
  if (start < 0 || end > 1440 || start >= end) return false;
  if (start <= now) return false;
  if (end - start > 120) return false;
  if (blocked) return false;

  return !bookings.some((booking) => start < booking.end && end > booking.start);
}

export function checkRoom(
  rooms: Room[],
  roomId: string,
  { start, end, now }: { start: number; end: number; now: number },
): boolean {
  const room = rooms.find((candidate) => candidate.id === roomId);
  if (!room) return false;

  return canBook({
    start,
    end,
    now,
    blocked: room.blocked,
    bookings: room.bookings,
  });
}
