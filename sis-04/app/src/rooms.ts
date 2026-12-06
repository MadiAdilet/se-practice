export type Room = {
  id: string;
  name: string;
  capacity: number;
  equipment: string[];
  blocked: boolean;
  bookings: { start: number; end: number }[];
};

export const ROOMS: Room[] = [
  {
    id: 'a101',
    name: 'Room A-101',
    capacity: 20,
    equipment: ['Projector', 'Whiteboard'],
    blocked: false,
    bookings: [{ start: 600, end: 660 }],
  },
  {
    id: 'b204',
    name: 'Room B-204',
    capacity: 12,
    equipment: ['Projector', 'Whiteboard', 'Video conferencing'],
    blocked: false,
    bookings: [],
  },
  {
    id: 'c305',
    name: 'Room C-305',
    capacity: 8,
    equipment: ['Monitor', 'Whiteboard'],
    blocked: true,
    bookings: [{ start: 720, end: 780 }],
  },
  {
    id: 'd410',
    name: 'Room D-410',
    capacity: 30,
    equipment: ['Projector', 'Whiteboard', 'Video conferencing', 'Speakerphone'],
    blocked: false,
    bookings: [{ start: 840, end: 900 }],
  },
];
