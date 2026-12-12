/* Margin Live: drawings shared by the host screen and the phones.
   adas(g, opts) draws an AD/AS diagram as SVG. g holds the shifts:
   { ad: 1 | -1, sras: 1 | -1, lras: 1 } (right = 1, left = −1).
   The old curve is faint and dashed, the new one bold, with an arrow for the
   shift, and E1 and E2 mark the short-run equilibria. */
(function () {
  "use strict";
  const S = 18; // size of a shift, in graph units (the axes run 0–100)
  // AD: P = 90 − 0.8(Y − a). SRAS: P = 10 + 0.8(Y − s). LRAS: Y = 50 + l.
  const X = y => 34 + y * 2.3, Y = p => 214 - p * 1.9; // graph units → SVG
  const line = (f, y0, y1) => `M${X(y0).toFixed(1)} ${Y(f(y0)).toFixed(1)}L${X(y1).toFixed(1)} ${Y(f(y1)).toFixed(1)}`;
  const ad = a => y => 90 - 0.8 * (y - a), sras = s => y => 10 + 0.8 * (y - s);
  const eqm = (a, s) => { const y = 50 + (a + s) / 2; return [y, 10 + 0.8 * (y - s)]; };

  function adas(g, o) {
    g = g || {}; o = o || {};
    const a = (g.ad || 0) * S, s = (g.sras || 0) * S, l = (g.lras || 0) * S, small = !!o.small;
    const id = "ar" + Math.random().toString(36).slice(2, 7);
    const sw = small ? 3.2 : 2.6, fs = small ? 15 : 12;
    let h = `<svg class="adas${small ? " sm" : ""}" viewBox="0 0 280 240" role="img" aria-label="${esc(o.label || "AD/AS diagram")}">`;
    h += `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--gk, #b0812a)"/></marker></defs>`;
    // axes
    h += `<path d="M34 14V214H270" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    if (!small) h += `<text x="12" y="118" font-size="11" fill="currentColor" transform="rotate(-90 12 118)" text-anchor="middle">Price level</text><text x="152" y="234" font-size="11" fill="currentColor" text-anchor="middle">Real GDP</text>`;
    else h += `<text x="20" y="22" font-size="14" fill="currentColor" text-anchor="middle">P</text><text x="262" y="232" font-size="14" fill="currentColor" text-anchor="middle">Y</text>`;
    const faint = `stroke-dasharray="5 4" stroke-width="${sw * 0.7}" opacity=".45"`;
    // LRAS
    const lr = x => `<path d="M${X(x)} 20V214" stroke="var(--lr, #6a6a6a)" stroke-width="${sw}" fill="none"/><text x="${X(x)}" y="15" font-size="${fs}" text-anchor="middle" fill="currentColor" font-weight="700">LRAS${l && x !== 50 ? "₂" : ""}</text>`;
    if (l) h += `<path d="M${X(50)} 20V214" stroke="var(--lr, #6a6a6a)" ${faint} fill="none"/>` + lr(50 + l);
    else h += lr(50);
    // SRAS
    const srasC = "var(--sr, #2f6f7a)", adC = "var(--adc, #8a3b2e)";
    if (s) h += `<path d="${line(sras(0), 2, 98)}" stroke="${srasC}" ${faint} fill="none"/>`;
    h += `<path d="${line(sras(s), Math.max(2, 2 + s), Math.min(100, 98 + s))}" stroke="${srasC}" stroke-width="${sw}" fill="none"/>`;
    h += `<text x="${X(Math.min(100, 98 + s)) - 4}" y="${Y(sras(s)(Math.min(100, 98 + s))) + 2}" font-size="${fs}" text-anchor="end" fill="${srasC}" font-weight="700">SRAS${s ? "₂" : ""}</text>`;
    // AD
    if (a) h += `<path d="${line(ad(0), 2, 98)}" stroke="${adC}" ${faint} fill="none"/>`;
    h += `<path d="${line(ad(a), Math.max(2, 2 + a), Math.min(100, 98 + a))}" stroke="${adC}" stroke-width="${sw}" fill="none"/>`;
    h += `<text x="${X(Math.min(100, 98 + a)) - 2}" y="${Y(ad(a)(Math.min(100, 98 + a))) - 6}" font-size="${fs}" text-anchor="end" fill="${adC}" font-weight="700">AD${a ? "₂" : ""}</text>`;
    // shift arrows
    const arrow = (y0, p0, y1, p1) => `<path d="M${X(y0)} ${Y(p0)}L${X(y1)} ${Y(p1)}" stroke="var(--gk, #b0812a)" stroke-width="${small ? 3 : 2.4}" marker-end="url(#${id})" fill="none"/>`;
    if (a) h += arrow(22, ad(0)(22) + (a > 0 ? 3 : -3), 22 + a * 0.75, ad(0)(22) + (a > 0 ? 3 : -3));
    if (s) h += arrow(78, sras(0)(78) - (s > 0 ? 3 : -3), 78 + s * 0.75, sras(0)(78) - (s > 0 ? 3 : -3));
    if (l) h += arrow(50, 92, 50 + l * 0.8, 92);
    // equilibria
    const dot = (y, p, lab, guides) => (guides && !small ? `<path d="M34 ${Y(p)}H${X(y)}V214" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 3" fill="none" opacity=".6"/>` : "") + `<circle cx="${X(y)}" cy="${Y(p)}" r="${small ? 5 : 4.2}" fill="currentColor"/>` + (small ? "" : `<text x="${X(y) + 7}" y="${Y(p) + 4}" font-size="12" font-weight="700" fill="currentColor">${lab}</text>`);
    const [y1, p1] = eqm(0, 0);
    if (a || s) { const [y2, p2] = eqm(a, s); h += dot(y1, p1, "E1", 1) + dot(y2, p2, "E2", 1); if (!small) h += `<text x="28" y="${Y(p1) + 4}" font-size="10" text-anchor="end" fill="currentColor">P1</text><text x="28" y="${Y(p2) + 4}" font-size="10" text-anchor="end" fill="currentColor">P2</text><text x="${X(y1)}" y="226" font-size="10" text-anchor="middle" fill="currentColor">Y1</text><text x="${X(y2)}" y="226" font-size="10" text-anchor="middle" fill="currentColor">Y2</text>`; }
    else h += dot(y1, p1, "E", 1);
    return h + "</svg>";
  }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  // Picture with an optional custom file first (live/art/custom/<name>.webp), Cedent art after.
  function art(name, cls, alt) {
    if (!name) return "";
    return `<img class="${cls || ""}" src="art/custom/${name}.webp" data-fb="art/cedent/${name}.webp" alt="${esc(alt || "")}" decoding="async" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb=''}else{this.remove()}">`;
  }
  // QR code as SVG, using the vendored qrcode-generator (MIT).
  function qr(text) {
    const q = qrcode(0, "M"); q.addData(text); q.make();
    const n = q.getModuleCount(), m = 2; let d = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + m} ${r + m}h1v1h-1z`;
    return `<svg class="qr" viewBox="0 0 ${n + m * 2} ${n + m * 2}" shape-rendering="crispEdges" role="img" aria-label="QR code to join"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
  }
  window.LiveDraw = { adas, esc, art, qr };
})();
