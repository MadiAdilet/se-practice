import { useState } from 'react';
import { checkRoom } from './booking';
import { filterRooms } from './filter';
import { ROOMS } from './rooms';

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};

const fmt = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [attendees, setAttendees] = useState(8);
  const [equipment, setEquipment] = useState<string[]>(['Whiteboard']);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');

  const matchingRooms = filterRooms(ROOMS, { attendees, equipment });
  const room = ROOMS.find((candidate) => candidate.id === roomId);
  const selectedRoomIsVisible = matchingRooms.some((candidate) => candidate.id === roomId);

  function toggleEquipment(item: string) {
    setEquipment((current) =>
      current.includes(item)
        ? current.filter((candidate) => candidate !== item)
        : [...current, item],
    );
    setResult(null);
  }

  function changeRoom(nextRoomId: string) {
    setRoomId(nextRoomId);
    setResult(null);
    setError('');
  }

  function check() {
    setResult(null);
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }

    const startMinutes = toMinutes(start);
    const endMinutes = endOfDay ? 1440 : toMinutes(end);
    const nowMinutes = toMinutes(now);

    if (startMinutes >= endMinutes) {
      setError('The end time must be after the start time.');
      return;
    }
    if (startMinutes <= nowMinutes) {
      setError('The start time must be in the future.');
      return;
    }
    if (endMinutes - startMinutes > 120) {
      setError('A booking cannot be longer than 120 minutes.');
      return;
    }

    setError('');
    setResult(checkRoom(ROOMS, roomId, {
      start: startMinutes,
      end: endMinutes,
      now: nowMinutes,
    }));
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>
          Attendees
          <input
            type="number"
            min="1"
            value={attendees}
            onChange={(event) => {
              setAttendees(Number(event.target.value));
              setResult(null);
            }}
          />
        </label>
        <fieldset>
          <legend>Required equipment</legend>
          {['Projector', 'Whiteboard', 'Video conferencing', 'Monitor', 'Speakerphone'].map((item) => (
            <label className="inline" key={item}>
              <input
                type="checkbox"
                checked={equipment.includes(item)}
                onChange={() => toggleEquipment(item)}
              />
              {item}
            </label>
          ))}
        </fieldset>
        <label>
          Room
          <select
            value={roomId}
            onChange={(event) => changeRoom(event.target.value)}
            disabled={matchingRooms.length === 0}
          >
            {matchingRooms.map((candidate) => (
              <option key={candidate.id} value={candidate.id}>{candidate.name}</option>
            ))}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={(event) => setNow(event.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={(event) => setStart(event.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={(event) => setEnd(event.target.value)} /></label>
        <label className="inline">
          <input type="checkbox" checked={endOfDay} onChange={(event) => setEndOfDay(event.target.checked)} />
          Ends at 24:00
        </label>
      </div>

      {matchingRooms.length === 0 ? (
        <p className="empty" role="status">No rooms match this capacity and equipment selection.</p>
      ) : (
        <p className="catalog" aria-live="polite">
          {matchingRooms.length} matching room{matchingRooms.length === 1 ? '' : 's'}: {matchingRooms.map((candidate) => candidate.name).join(', ')}
        </p>
      )}

      <button onClick={check} disabled={matchingRooms.length === 0}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>
          {result ? 'Available' : 'Unavailable'}
        </p>
      )}

      {room && selectedRoomIsVisible && (
        <>
          <h2>Existing bookings for {room.name}</h2>
          <p>Capacity: {room.capacity} · Blocked: {room.blocked ? 'Yes' : 'No'}</p>
          <ul>
            {room.bookings.length
              ? room.bookings.map((booking, index) => (
                  <li key={index}>{fmt(booking.start)}–{fmt(booking.end)}</li>
                ))
              : <li>none</li>}
          </ul>
        </>
      )}
    </main>
  );
}
