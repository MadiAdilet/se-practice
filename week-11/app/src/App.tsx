import { useState } from 'react';
import { availabilityReason, canBook, ROOMS } from './booking';

import { explainAvailability, mockAdapter, type Input } from './explain';

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('fictional-study');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<Input | null>(null);
  const [simulate, setSimulate] = useState(false);
  const [answer, setAnswer] = useState<Awaited<ReturnType<typeof explainAvailability>>>();

  async function explain(input: Input) {
    const adapter = simulate ? async () => { throw new Error('Simulated failure'); } : mockAdapter;
    setAnswer(await explainAvailability(input, adapter));
  };
  const [error, setError] = useState('');

  const room = ROOMS.find(r => r.id === roomId)!;

  function check() {
    setResult(null);
    setAnswer(undefined);
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    const request = { start: s, end: e, now: n, blocked, bookings: room.bookings };
    setResult({ roomLabel: room.name, start, end: fmt(e),
      isAvailable: canBook(request), reasonCode: availabilityReason(request) });
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row" onChange={() => { setResult(null); setAnswer(undefined); }}>
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <section>
          <p className={`result ${result.isAvailable ? 'available' : 'unavailable'}`}>
            {result.isAvailable ? 'Available' : 'Unavailable'}
          </p>
          <button onClick={() => explain(result)}>Explain availability</button>{' '}
          <label><input type="checkbox" checked={simulate} onChange={e => {
            setSimulate(e.target.checked);
            setAnswer(undefined);
          }} /> Simulate API failure</label>
          <div aria-live="polite">
            {answer && <p><strong>{answer.source === 'generated' ? 'Generated explanation (mock)' :
              answer.source === 'fallback' ? 'Fallback (local rules)' : 'Invalid input'}</strong>
              <br />{answer.explanation}</p>}
          </div>
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}
