export type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

export const ROOMS: Room[] = [
  { id: 'fictional-study', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }, { start: 840, end: 900 }] },
];

type Request = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
};

export function canBook(request: Request): boolean {
  return availabilityReason(request) === 'available';
}

export function availabilityReason({ start, end, now, blocked, bookings }: Request) {
  if (!(0 <= start && start < end && end <= 1440)) return 'invalid_time' as const;
  if (!(start > now)) return 'past_time' as const;
  if (end - start > 120) return 'too_long' as const;
  if (blocked) return 'room_blocked' as const;
  for (const b of bookings) {
    if (start < b.end && end > b.start) return 'overlap' as const;
  }
  return 'available' as const;
}
