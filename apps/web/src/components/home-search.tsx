'use client';
import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Users, ArrowUpRight } from 'lucide-react';

export function HomeSearch() {
  const arrival = useRef<HTMLInputElement>(null);
  const [start, setStart] = useState('');
  const [today, setToday] = useState('');
  useEffect(() => {
    const now = new Date();
    setToday(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`);
    // Preserve a date entered before hydration and use it to constrain departure.
    setStart(arrival.current?.value || '');
  }, []);
  const departureMin = start ? new Date(Date.parse(start) + 86400000).toISOString().slice(0, 10) : today;
  return <form className="booking-search" action="/book" method="get"><div className="search-intro"><h3>Your stay</h3><p>Tell us when you’d like to visit.</p></div><div className="search-field"><label htmlFor="home-arrival"><CalendarDays size={12} aria-hidden="true" />Arrival</label><input ref={arrival} id="home-arrival" name="start" type="date" required min={today || undefined} onChange={e => setStart(e.target.value)} /></div><div className="search-field"><label htmlFor="home-departure"><CalendarDays size={12} aria-hidden="true" />Departure</label><input id="home-departure" name="end" type="date" required min={departureMin || undefined} /></div><div className="search-field"><label htmlFor="home-guests"><Users size={12} aria-hidden="true" />Guests</label><select id="home-guests" name="guests" defaultValue="2">{[1,2,3,4,5,6,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}</select></div><button className="button button-primary" type="submit">Explore demo stays <ArrowUpRight size={16} aria-hidden="true" /></button></form>;
}
