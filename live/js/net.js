/* Margin Live: the link between the host screen and students' phones.
   Margin is a static site with no server of its own, so the two sides meet on a
   free public MQTT broker over a secure WebSocket. Nothing needs an account.
   Messages are short JSON notes (nicknames, answers, scores). Brokers pass them
   on to whoever is listening and keep nothing: this client never asks a broker
   to retain a message.

   The room code picks the broker: the first letter of the code, counted along
   CODE_ABC, chooses from BROKERS. So a student who types the code meets the host
   on the same broker, and the host can move to the next broker if one is down.

   Test hooks (never needed in class):
   ?broker=ws://localhost:PORT  use a local broker (the tests run one)
   ?broker=local                same-browser tabs only, through BroadcastChannel */
(function () {
  "use strict";
  const BROKERS = [
    "wss://broker.emqx.io:8084/mqtt",
    "wss://broker.hivemq.com:8884/mqtt",
    "wss://test.mosquitto.org:8081/mqtt"
  ];
  const CODE_ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no I, L, O, 0 or 1
  const TOPIC = "margin-live/v1/";

  const qs = new URLSearchParams(location.search);
  const override = (qs.get("broker") || "").trim();
  const testBroker = /^ws:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/.*)?$/.test(override) ? override : override === "local" ? "local" : "";

  const cleanCode = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").split("").filter(ch => CODE_ABC.includes(ch)).join("").slice(0, 6);
  const brokerFor = code => testBroker || BROKERS[CODE_ABC.indexOf(code[0]) % BROKERS.length];
  function newCode(brokerIndex) {
    const r = new Uint32Array(6); crypto.getRandomValues(r);
    let c = "";
    for (let i = 0; i < 6; i++) c += CODE_ABC[r[i] % CODE_ABC.length];
    if (brokerIndex != null) { // first letter chosen so it maps to this broker
      const opts = CODE_ABC.split("").filter((_, i) => i % BROKERS.length === brokerIndex);
      c = opts[r[0] % opts.length] + c.slice(1);
    }
    return c;
  }
  const rid = n => { const r = new Uint8Array(n); crypto.getRandomValues(r); return Array.from(r, b => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join(""); };

  /* ---------- a very small MQTT 3.1.1 client (QoS 0 only) ---------- */
  const te = new TextEncoder(), td = new TextDecoder();
  const str = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const remLen = n => { const o = []; do { let d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; o.push(d); } while (n > 0); return o; };
  const packet = (type, body) => new Uint8Array([type, ...remLen(body.length), ...body]);

  function mqtt(url, onMsg, onState) {
    let ws = null, buf = new Uint8Array(0), subs = new Set(), ping = 0, retry = 0, closed = false, up = false, pid = 1, timer = 0;
    const clientId = "margin-" + rid(10);
    function send(p) { if (ws && ws.readyState === 1) { ws.send(p); return true; } return false; }
    function subscribe(topic) {
      subs.add(topic);
      if (up) { const id = pid++ & 0xffff || 1; send(packet(0x82, [id >> 8, id & 255, ...str(topic), 0])); }
    }
    function publish(topic, obj) {
      const body = [...str(topic), ...te.encode(JSON.stringify(obj))];
      return up && send(packet(0x30, body));
    }
    function parse() {
      for (;;) {
        if (buf.length < 2) return;
        let mult = 1, len = 0, i = 1, b;
        do { if (i >= buf.length) return; b = buf[i++]; len += (b & 127) * mult; mult *= 128; } while (b & 128);
        if (buf.length < i + len) return;
        const hdr = buf[0], type = hdr >> 4, body = buf.subarray(i, i + len);
        buf = buf.slice(i + len);
        if (type === 2) { // CONNACK
          if (body[1] === 0) { up = true; retry = 0; onState("up"); for (const t of subs) { const id = pid++ & 0xffff || 1; send(packet(0x82, [id >> 8, id & 255, ...str(t), 0])); } }
          else onState("refused");
        } else if (type === 3) { // PUBLISH
          const tl = (body[0] << 8) | body[1], topic = td.decode(body.subarray(2, 2 + tl));
          let p = 2 + tl; if ((hdr >> 1 & 3) > 0) p += 2;
          try { onMsg(topic, JSON.parse(td.decode(body.subarray(p)))); } catch (e) { /* not ours: ignore */ }
        }
      }
    }
    function connect() {
      if (closed) return;
      try { ws = new WebSocket(url, ["mqtt"]); } catch (e) { onState("down"); return again(); }
      ws.binaryType = "arraybuffer";
      ws.onopen = () => {
        const body = [...str("MQTT"), 4, 0x02, 0, 30, ...str(clientId)];
        send(packet(0x10, body));
        clearInterval(ping); ping = setInterval(() => send(new Uint8Array([0xc0, 0])), 20000);
      };
      ws.onmessage = e => { const d = new Uint8Array(e.data), n = new Uint8Array(buf.length + d.length); n.set(buf); n.set(d, buf.length); buf = n; parse(); };
      ws.onclose = () => { clearInterval(ping); const was = up; up = false; buf = new Uint8Array(0); if (!closed) { onState(was ? "lost" : "down"); again(); } };
      ws.onerror = () => {};
    }
    function again() { clearTimeout(timer); timer = setTimeout(connect, Math.min(8000, 600 * 2 ** retry++)); }
    connect();
    return {
      subscribe, publish,
      get up() { return up; },
      close() { closed = true; clearTimeout(timer); clearInterval(ping); try { if (up) send(new Uint8Array([0xe0, 0])); ws && ws.close(); } catch (e) {} }
    };
  }

  /* ---------- same-browser link, for trying it on one computer ---------- */
  function local(onMsg, onState) {
    const ch = new BroadcastChannel("margin-live"), subs = new Set();
    ch.onmessage = e => { if (subs.has(e.data.topic)) onMsg(e.data.topic, e.data.msg); };
    setTimeout(() => onState("up"), 30);
    return { subscribe: t => subs.add(t), publish: (topic, msg) => (ch.postMessage({ topic, msg }), true), get up() { return true; }, close: () => ch.close() };
  }

  /* ---------- a room: host or player ---------- */
  // role "host" listens to players and talks to everyone; role "player" the reverse.
  function room(code, role, onMsg, onState) {
    const url = brokerFor(code), base = TOPIC + code + "/";
    const listen = base + (role === "host" ? "p" : "h"), speak = base + (role === "host" ? "h" : "p");
    const link = url === "local" ? local((t, m) => onMsg(m), onState) : mqtt(url, (t, m) => { if (t === listen) onMsg(m); }, onState);
    link.subscribe(listen);
    return { send: msg => link.publish(speak, msg), close: () => link.close(), get up() { return link.up; }, broker: url };
  }

  // Host side: try brokers in turn until one answers, then keep that room code.
  function hostRoom(onMsg, onState, pref) {
    return new Promise(resolve => {
      if (testBroker) { const code = newCode(0); const r = room(code, "host", onMsg, onState); r.code = code; return resolve(r); }
      let i = pref || 0, tries = 0;
      const attempt = () => {
        const code = newCode(i % BROKERS.length);
        let settled = false;
        const r = room(code, "host", onMsg, s => {
          if (!settled && s === "up") { settled = true; clearTimeout(t); r.code = code; resolve(r); }
          if (settled) onState(s);
        });
        const t = setTimeout(() => { if (settled) return; settled = true; r.close(); i++; tries++; if (tries >= BROKERS.length * 2) { onState("down"); resolve(null); } else attempt(); }, 6000);
      };
      attempt();
    });
  }

  window.LiveNet = { room, hostRoom, cleanCode, newCode, rid, CODE_ABC, BROKERS, testBroker };
})();
