import type { Room } from './rooms';

export function filterRooms(
  rooms: Room[],
  criteria: { attendees: number; equipment: string[] },
): Room[] {
  if (!Number.isInteger(criteria.attendees) || criteria.attendees < 1) return [];

  return rooms.filter((room) =>
    room.capacity >= criteria.attendees &&
    criteria.equipment.every((item) => room.equipment.includes(item)),
  );
}
