import { useState } from 'react';
import { ROOMS } from './booking';
import { check } from './request';

const time = (m: number) => [Math.floor(m / 60), m % 60].map(n => String(n).padStart(2, '0')).join(':');

export default function App() {
  const [result, setResult] = useState<ReturnType<typeof check>>();
  const room = ROOMS[0];
  return <main className="page">
    <small>SMART CAMPUS / TODAY</small>
    <h1>{room.name}</h1>
    <p id="bookings">{room.bookings.map((b,i) =>
      <span key={b.start}>B{i+1} {time(b.start)}–{time(b.end)}</span>)}</p>
    <form onChange={() => setResult(undefined)} onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setResult(check(String(data.get('start')), String(data.get('durationMinutes')),
        data.has('roomBlocked'), String(data.get('now'))));
    }}>
      <div className="row">
        <label>Current time<input name="now" type="time" defaultValue="09:00" /></label>
        <label>Start<input name="start" type="time" defaultValue="11:30" /></label>
        <label>Duration (minutes)<input name="durationMinutes" inputMode="numeric" defaultValue="60" /></label>
        <label className="inline"><input type="checkbox" name="roomBlocked" /> Room blocked</label>
      </div>
      <button>Check availability</button>
    </form>
    <section role="status">{result && <>
      <h2 className={result.isAvailable ? 'available' : 'unavailable'}>{result.isAvailable ? 'Available' : 'Unavailable'}</h2>
      <p>{result.message}</p>
      isAvailable: {String(result.isAvailable)} · reasonCode: <code>{result.reasonCode}</code>
    </>}</section>
  </main>;
}
