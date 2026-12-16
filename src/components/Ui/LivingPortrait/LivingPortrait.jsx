import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../../context/LanguageContext';
import { EYES, FACE } from '../../../utils/eyes';
import { CAPTIONS } from '../../../utils/data';
import front from '../../../assets/images/front.webp';
import turn from '../../../assets/images/turn.webp';
import phone from '../../../assets/images/phone.webp';
import down from '../../../assets/images/down.webp';
import wave from '../../../assets/images/wave.webp';
import closed from '../../../assets/images/closed.webp';


// ---- gaze by warping the real eye (no painted parts): the iris + the white around it are pushed smoothly, lids stay still
const inPoly = (x, y, pl) => { let r = false; for (let i = 0, j = pl.length - 1; i < pl.length; j = i++) { const [xi, yi] = pl[i], [xj, yj] = pl[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) r = !r; } return r; };
const segDist = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
const sstep = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
function buildEye(e, base, W, H) {
  const xs = e.poly.map((q) => q[0]), ys = e.poly.map((q) => q[1]);
  const bx0 = Math.max(0, Math.floor(Math.min(...xs)) - 6), by0 = Math.max(0, Math.floor(Math.min(...ys)) - 6);
  const bw = Math.min(W, Math.ceil(Math.max(...xs)) + 6) - bx0, bh = Math.min(H, Math.ceil(Math.max(...ys)) + 6) - by0;
  const w0 = new Float32Array(bw * bh);
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    const px = bx0 + x + .5, py = by0 + y + .5; if (!inPoly(px, py, e.poly)) continue;
    let dm = 1e9; for (let i = 0; i < e.poly.length; i++) dm = Math.min(dm, segDist(px, py, e.poly[i], e.poly[(i + 1) % e.poly.length]));
    const m = sstep((dm - 1.2) / 2.6), d = Math.hypot(px - e.c[0], py - e.c[1]);
    const wi = d <= e.r + 1.5 ? 1 : d >= e.r + 10 ? 0 : .5 * (1 + Math.cos(Math.PI * (d - e.r - 1.5) / 8.5));
    w0[y * bw + x] = wi * m;
  }
  const src = base.getImageData(bx0, by0, bw, bh).data;
  const cvs = document.createElement('canvas'); cvs.width = bw; cvs.height = bh;
  return { bx0, by0, bw, bh, w0, src, cvs, cx: cvs.getContext('2d'), out: new ImageData(bw, bh) };
}
function warpEye(E, dx, dy) {
  const { bw, bh, w0, src, out } = E, o = out.data;
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    const k = y * bw + x, w = w0[k], i = k * 4;
    if (w === 0) { o[i] = src[i]; o[i + 1] = src[i + 1]; o[i + 2] = src[i + 2]; o[i + 3] = src[i + 3]; continue; }
    const fx = Math.max(0, Math.min(bw - 1.001, x - dx * w)), fy = Math.max(0, Math.min(bh - 1.001, y - dy * w));
    const x0 = fx | 0, y0 = fy | 0, tx = fx - x0, ty = fy - y0, a = (y0 * bw + x0) * 4, b = a + 4, c2 = a + bw * 4, d2 = c2 + 4;
    for (let ch = 0; ch < 4; ch++) o[i + ch] = (src[a + ch] * (1 - tx) + src[b + ch] * tx) * (1 - ty) + (src[c2 + ch] * (1 - tx) + src[d2 + ch] * tx) * ty;
  }
  E.cx.putImageData(out, 0, 0);
}

const IDS = ['home', 'work', 'services', 'exp', 'skills', 'contact'];
// pose index: 0 front (animated eyes), 1 turn, 2 phone, 3 down, 4 wave
const POSE = { home: 0, work: 1, services: 0, exp: 3, skills: 2, contact: 4 };
const load = (s) => { const i = new Image(); i.src = s; return i; };
const cl = (v) => Math.max(-1, Math.min(1, v));
const rnd = (a, b) => a + Math.random() * (b - a);

export default function LivingPortrait() {
  const cv = useRef(null), body = useRef(null), secRef = useRef('home'), rtlRef = useRef(false);
  const { t, lang } = useLang();
  rtlRef.current = lang === 'ar';
  const [sec, setSec] = useState('home');

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSec(e.target.id); secRef.current = e.target.id; } }), { rootMargin: '-45% 0px -50% 0px' });
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const P = [front, turn, phone, down, wave].map(load), closedImg = load(closed);
    const c = cv.current, ctx = c.getContext('2d'), W = FACE.w, H = FACE.h; c.width = W; c.height = H;
    const eg = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
    const st = { ptr: null, ptrT: 0, blink: 0, bStart: -1, next: performance.now() + 2200, focus: null, fT: 0, cur: 0, a: 1, last: performance.now(), sacT: 0, sacNext: 0, glance: false };
    const mv = (e) => { st.ptr = { x: e.clientX, y: e.clientY }; st.ptrT = performance.now(); };
    addEventListener('pointermove', mv);
    const poly = (cx, e) => { cx.beginPath(); e.poly.forEach((p, i) => (i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]))); cx.closePath(); };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = st.a; ctx.drawImage(P[st.cur], 0, 0);
      if (st.cur === 0) {
        if (!st.eyes) { const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const o2 = oc.getContext('2d', { willReadFrequently: true }); o2.drawImage(P[0], 0, 0); st.eyes = EYES.map((e) => buildEye(e, o2, W, H)); }
        const sg = rtlRef.current ? -1 : 1;
        EYES.forEach((e, i) => {
          const E = st.eyes[i];
          warpEye(E, sg * eg.x * 5.2, eg.y * 2.2); ctx.drawImage(E.cvs, E.bx0, E.by0);
          if (st.blink > .03) {
            const ys = e.poly.map((q) => q[1]), xs = e.poly.map((q) => q[0]), y0 = Math.min(...ys), y1 = Math.max(...ys), x0 = Math.min(...xs), x1 = Math.max(...xs);
            ctx.save(); ctx.beginPath(); ctx.rect(x0 - 12, y0 - 14, x1 - x0 + 24, (y1 - y0 + 24) * st.blink + 6); ctx.clip(); ctx.drawImage(closedImg, 0, 0); ctx.restore();
          }
        });
      }
      ctx.globalAlpha = 1;
    };
    const pickFocus = () => {
      let best = null, bd = 1e9;
      document.querySelectorAll('.rv.in,.hero-copy h1').forEach((el) => { const r = el.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - innerHeight * .5); if (r.bottom > 0 && r.top < innerHeight && d < bd) { bd = d; best = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; } });
      st.focus = best;
    };
    const ec = [(EYES[0].c[0] + EYES[1].c[0]) / 2, (EYES[0].c[1] + EYES[1].c[1]) / 2];
    let raf;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(now - st.last, 50); st.last = now;
      if (now - st.fT > 250) { st.fT = now; pickFocus(); }
      const r = c.getBoundingClientRect(), rt = rtlRef.current;
      const ex = r.left + r.width * (rt ? 1 - ec[0] / W : ec[0] / W), ey = r.top + r.height * (ec[1] / H);
      const vec = (p) => ({ x: cl((p.x - ex) / (innerWidth * .4)), y: cl((p.y - ey) / (innerHeight * .45)) });
      // --- natural gaze: fixate, then jump (saccade), then hold. Eye contact by default.
      const ptrLive = st.ptr && now - st.ptrT < 2500;
      let want;
      if (ptrLive) want = vec(st.ptr);
      else if (st.focus && st.glance) want = vec(st.focus);
      else want = { x: 0, y: 0 };
      if (!ptrLive && now > st.sacNext) { st.glance = Math.random() < .35; st.sacNext = now + (st.glance ? rnd(900, 1700) : rnd(1800, 4200)); }
      const far = Math.hypot(want.x - aim.x, want.y - aim.y);
      if ((ptrLive && far > .3 && now - st.sacT > 140) || (!ptrLive && now - st.sacT > 120 && far > .05)) {
        if (far > .6 && st.bStart < 0 && Math.random() < .3) st.bStart = now;   // people often blink during a big gaze shift
        aim.x = want.x; aim.y = want.y; st.sacT = now;
      }
      const k = 1 - Math.exp(-dt / 55);                                         // fast, then it simply holds
      eg.x += (aim.x - eg.x) * k; eg.y += (aim.y - eg.y) * k;
      const want0 = POSE[secRef.current];
      if (st.cur !== want0) { st.a -= dt / 150; if (st.a <= 0) { st.a = 0; st.cur = want0; } } else if (st.a < 1) st.a = Math.min(1, st.a + dt / 220);
      if (st.bStart < 0 && now > st.next && st.cur === 0) { st.bStart = now; st.next = now + 2400 + Math.random() * 3600; if (Math.random() < .18) st.next = now + 480; }
      if (st.bStart >= 0) { const p = (now - st.bStart) / 190; if (p >= 1) { st.bStart = -1; st.blink = 0; } else st.blink = p < .45 ? p / .45 : 1 - (p - .45) / .55; }
      // front pose: head stays still, only the pupils move. other poses: gentle head turn.
      const kk = st.cur === 0 ? 0 : .6, sg = rt ? -1 : 1, hx = cl((vec(ptrLive ? st.ptr : st.focus || { x: ex, y: ey }).x));
      body.current.style.transform = `perspective(1000px) rotateY(${(hx * 8 * kk).toFixed(2)}deg) translate(${(hx * 7 * kk).toFixed(1)}px,${(Math.sin(now / 1100) * 2 * kk).toFixed(1)}px) scale(${sg},1)`;
      if (P.every((i) => i.complete) && closedImg.complete) draw();
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', mv); };
  }, []);

  return (
    <>
      <div className="lp" style={{ '--fx': FACE.fx, '--fy': FACE.fy }}>
        <div className="lp-body" ref={body}><canvas ref={cv} role="img" aria-label="Yasmeen Moawad" /></div>
      </div>
      <span className="lp-bubble" key={sec + lang}>{t(CAPTIONS[sec])}</span>
    </>
  );
}
