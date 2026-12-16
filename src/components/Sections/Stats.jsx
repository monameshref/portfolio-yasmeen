import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../context/LanguageContext';
import { STATS } from '../../utils/data';
function Count({ v }) {
  const [s, setS] = useState(v), ref = useRef(null);
  useEffect(() => {
    const m = v.match(/^([\d.]+)(.*)$/), to = +m[1], d = (m[1].split('.')[1] || '').length;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); let st = null;
      const f = (ts) => { st ??= ts; const p = Math.min((ts - st) / 1500, 1); setS((to * (1 - (1 - p) ** 4)).toFixed(d) + m[2]); if (p < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    }); io.observe(ref.current); return () => io.disconnect();
  }, [v]);
  return <span ref={ref}>{s}</span>;
}
export default function Stats() {
  const { t } = useLang();
  return (
    <section className="container py-16"><div className="stats-grid">
      {STATS.map(([n, l], i) => <div key={i} className="card rv" style={{ '--i': i }}><div className="font-display italic text-5xl text-primary"><Count v={n} /></div><p className="text-sm text-muted-foreground mt-2">{t(l)}</p></div>)}
    </div></section>
  );
}
