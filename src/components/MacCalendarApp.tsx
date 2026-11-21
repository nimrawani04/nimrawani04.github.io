import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  date: Date;
  setDate: (date: Date) => void;
  view: "Day" | "Month";
  setView: (view: "Day" | "Month") => void;
};

export function MacCalendarApp({date, setDate, view, setView}: Props) {
  const today = new Date();
  const year = date.getFullYear(), month = date.getMonth();
  const first = new Date(year, month, 1);
  const dayKey = (day: Date) => [day.getFullYear(), day.getMonth() + 1, day.getDate()].join("-");
  const [events, setEvents] = useState<Record<string, string[]>>(() => {
    try { return JSON.parse(localStorage.getItem("portfolio-calendar-events") || "{}") || {}; }
    catch { return {}; }
  });
  const [draft, setDraft] = useState("");
  function move(step: number) {
    if (view === "Day") setDate(new Date(year, month, date.getDate() + step));
    else setDate(new Date(year, month + step, Math.min(date.getDate(), new Date(year, month + step + 1, 0).getDate())));
  }
  const key = dayKey(date);
  return <section className="mac-calendar-app">
    <header>
      <h2>{date.toLocaleDateString(undefined, view === "Day" ? {weekday:"short", month:"short", day:"numeric", year:"numeric"} : {month:"long", year:"numeric"})}</h2>
      <div>{(["Day", "Month"] as const).map(mode => <button key={mode} aria-pressed={view === mode} onClick={() => setView(mode)}>{mode}</button>)}</div>
      <nav aria-label="Calendar navigation"><button aria-label={`Previous ${view}`} onClick={() => move(-1)}><ChevronLeft size={16}/></button><button onClick={() => setDate(new Date())}>Today</button><button aria-label={`Next ${view}`} onClick={() => move(1)}><ChevronRight size={16}/></button></nav>
    </header>
    {view === "Month" ? <div className="mac-month-sheet">
      {Array.from({length:7}, (_, i) => <strong key={i}>{new Date(2023,0,1+i).toLocaleDateString(undefined,{weekday:"short"})}</strong>)}
      {Array.from({length:42}, (_, i) => {
        const day = new Date(year, month, i-first.getDay()+1);
        const id = dayKey(day);
        return <button key={id} aria-label={day.toDateString()} aria-pressed={key === id} data-outside={day.getMonth() !== month}
          onClick={() => setDate(day)} onDoubleClick={() => { setDate(day); setView("Day"); }}
          onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); setDate(day); setView("Day"); } }}>
          <span aria-current={id === dayKey(today) ? "date" : undefined}>{day.getDate()}</span><small>{events[id]?.[0]}</small>
        </button>;
      })}
    </div> : <div className="mac-day-agenda">
      <h3>All-day events</h3>
      {events[key]?.length ? <ul>{events[key].map((event,i) => <li key={i}>{event}</li>)}</ul> : <p>No events scheduled</p>}
      <form onSubmit={e => {
        e.preventDefault(); if (!draft.trim()) return;
        const next = {...events, [key]: [...(events[key] || []), draft.trim()]};
        setEvents(next); setDraft(""); try { localStorage.setItem("portfolio-calendar-events", JSON.stringify(next)); } catch { /* Session-only storage. */ }
      }}><input aria-label="Event title" placeholder="Event title" value={draft} onChange={e => setDraft(e.target.value)} /><button disabled={!draft.trim()}>Add Event</button></form>
    </div>}
  </section>;
}
