// Sample data for the showcase. Every report, date and name here is made up.
// The programmes on the research map (map.js) are made up too.
// It stands in for the storage the office uses inside Claude. Nothing is saved or sent.
(() => {
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const nice = n => day(n).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  // this morning, or the last few minutes if it is still early
  const at = (n, h, m) => { const d = day(n); d.setHours(h, m, 0, 0); return new Date(Math.min(d, Date.now() - 6e4 * (10 - m / 6))).toISOString(); };
  const report = (desk, n, h, m, headline, items, body = '') =>
    ({ id: `${desk}-${n}`, desk, date: iso(day(n)), at: at(n, h, m), headline, body, items: items.map(text => ({ text, url: '' })) });

  const data = {
    desks: [
      ['lead', 'Lead', "Combines everyone's reports into one daily summary"],
      ['morning', 'Morning brief', 'Your mail and calendar for the day'],
      ['heartbeat', 'Check-ins', 'Anything new in the last few hours'],
      ['hackathons', 'Hackathons', 'Hackathons to join, near and online'],
      ['research', 'Research', 'Summer research placements'],
    ].map(([id, job, about], order) => ({ id, job, about, order, kind: 'web' })),
    reports: [
      report('lead', 0, 9, 20, 'Finish the Harbour Lab form first, then rest', [
        `Harbour Lab summer placement closes ${nice(4)}. Your form is missing one reference. (Research)`,
        'Team call at 3:00 pm. The agenda came in this morning. (Morning brief)',
        `Pixel Jam sign-up closes ${nice(9)}. It is free and beginners are welcome. (Hackathons)`,
      ], 'Everything else can wait until the weekend.'),
      report('morning', 0, 8, 50, 'One call today and two emails to answer', [
        '3:00 pm: Team call. 30 minutes, online.',
        'Dr Lim asked for your draft. A reply by tonight is enough.',
        'The library book is due back. You can renew it online.',
      ]),
      report('heartbeat', 0, 8, 54, 'All quiet, nothing needs you', ['No new mail that needs a reply. The next event is at 3:00 pm.']),
      report('hackathons', 0, 8, 40, 'Two new ones, and one is made for beginners', [
        `Pixel Jam. Online, one weekend, free. Sign up by ${nice(9)}. Teams of 2 to 4, and you can find a team there.`,
        `Green City Hack. In person, two days, food included. Sign up by ${nice(16)}. Students only.`,
        `Health Data Sprint. Online, one week. Sign up by ${nice(30)}. Some Python helps.`,
      ]),
      report('research', 0, 8, 45, 'Harbour Lab closes in four days', [
        `Harbour Lab summer placement. Closes ${nice(4)}. Eight weeks, paid, housing included. Needs two references.`,
        `Northlight Institute. Closes ${nice(12)}. Ten weeks of genetics and coding. Flights are not covered.`,
        `Island Bio School. Closes ${nice(25)}. Remote, free and open to all years.`,
      ], 'Always check the official page before you apply.'),
      report('lead', -1, 9, 20, 'A light day, so work on your application', ['Nothing is due today. A good time to ask for your second reference. (Research)']),
      report('hackathons', -1, 8, 40, 'Pixel Jam opened for sign-ups', ['Pixel Jam. Online, one weekend, free. Beginners are welcome.']),
      report('research', -1, 8, 45, 'Island Bio School is open', ['Island Bio School. Remote, free and open to all years.']),
    ],
    deadlines: [
      ['harbour', 4, 'Harbour Lab placement'], ['pixeljam', 9, 'Pixel Jam'], ['northlight', 12, 'Northlight Institute'],
      ['greencity', 16, 'Green City Hack'], ['island', 25, 'Island Bio School'], ['sprint', 30, 'Health Data Sprint'],
    ].map(([id, n, title]) => ({ id, title, date: iso(day(n)), url: '' })),
    todos: [
      { id: 'reference', title: 'Ask for your second reference', due: iso(day(1)), from: 'research', first: true },
      { id: 'draft', title: 'Send Dr Lim the draft', due: iso(day(0)), from: 'morning' },
      { id: 'team', title: 'Find a team for Pixel Jam', due: iso(day(9)), from: 'hackathons' },
    ].map(t => ({ url: '', state: 'open', at: at(0, 9, 0), ...t })),
    reads: [], chats: [], full: [], saved: [],
    map: [{ id: 'checked', date: '2026-12-28' }],
  };

  const listeners = {};
  const list = k => data[k] || (data[k] = []);
  const snap = k => ({ docs: list(k).map(x => ({ id: x.id, data: () => x })) });
  const tell = k => (listeners[k] || []).forEach(f => f(snap(k)));
  const collection = k => ({
    orderBy() { return this; },
    limit() { return this; },
    onSnapshot(f) { (listeners[k] ||= []).push(f); f(snap(k)); },
  });
  const doc = path => {
    const [k, id] = path.split('/');
    return {
      get: async () => { const x = list(k).find(x => x.id === id); return { exists: !!x, data: () => x }; },
      set: async v => { data[k] = [...list(k).filter(x => x.id !== id), { ...v, id }]; tell(k); },
      delete: async () => { data[k] = list(k).filter(x => x.id !== id); tell(k); },
    };
  };
  window.claude = { use: async name => (name === 'db' ? { collection, doc } : null) };
})();
