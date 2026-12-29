// ต่อเกมเข้ากับ Supabase: ห้องแยกตามรหัสใน ?room=
(() => {
  const url = new URL(location.href);
  let code = url.searchParams.get('room');
  if (!code || code.length < 6) {
    code = crypto.getRandomValues(new Uint32Array(2)).join('-').slice(0, 14);
    url.searchParams.set('room', code); history.replaceState(null, '', url);
  }
  const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  const me = String(crypto.getRandomValues(new Uint32Array(1))[0]), peers = new Map();
  let onPeers = () => {}, onHouse = () => {}, last = '', sentAt = 0, ready = false;
  const snap = d => ({ exists: !!d, data: () => d, metadata: { fromCache: false } });
  const update = () => onPeers({ peers: [...peers].map(([peer, p]) => ({ peer, sameTab: false, presence: p.state })) });
  const ch = sb.channel('house-' + code);
  const send = (event, payload) => ch.send({ type: 'broadcast', event, payload });
  ch.on('broadcast', { event: 'pos' }, ({ payload }) => { peers.set(payload.id, { state: payload.state, at: Date.now() }); update(); })
    .on('broadcast', { event: 'house' }, ({ payload }) => onHouse(snap(payload)));
  const joined = new Promise(done => ch.subscribe(s => { ready = s === 'SUBSCRIBED'; if (ready) done(); }));
  setInterval(() => { for (const [id, p] of peers) if (Date.now() - p.at > 10000) peers.delete(id); update(); }, 2000);
  const room = {
    onPeers: f => { onPeers = f; },
    presence: async state => {
      const s = JSON.stringify(state);
      if (!ready || (s === last && Date.now() - sentAt < 3000)) return;
      last = s; sentAt = Date.now(); await send('pos', { id: me, state });
    }
  };
  const db = { doc: () => ({
    onSnapshot: async (f, fail) => {
      onHouse = f;
      const { data, error } = await sb.rpc('get_house', { p_room: code });
      error ? fail(error) : f(snap(data));
    },
    set: async d => {
      const { error } = await sb.rpc('set_house', { p_room: code, p_data: d });
      if (error) throw error;
      if (ready) send('house', d);
    }
  }) };
  window.claude = { use: async name => name === 'db' ? db : (await joined, room) };
})();
