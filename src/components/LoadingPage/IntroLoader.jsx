import { useEffect, useState } from 'react';
import { useLang } from '../../context/LanguageContext';
import './LoadingPage.css';
import front from '../../assets/images/front.webp';
import turn from '../../assets/images/turn.webp';
import phone from '../../assets/images/phone.webp';
import down from '../../assets/images/down.webp';
import wave from '../../assets/images/wave.webp';
import closed from '../../assets/images/closed.webp';

const SRC = [front, turn, phone, down, wave, closed];
const NAME = { en: 'Yasmeen Moawad', ar: 'ياسمين معوض' };
const ROLE = { en: 'Flutter Developer', ar: 'مطورة Flutter' };
const HINT = { en: 'Preparing the experience', ar: 'جاري تجهيز التجربة' };
const R = 46, C = 2 * Math.PI * R;

export default function IntroLoader() {
  const { lang, t } = useLang();
  const [p, setP] = useState(0);
  const [phase, setPhase] = useState('in'); // in -> out -> gone

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const total = SRC.length + 1, t0 = performance.now(), MIN = 1900, MAX = 7000;
    let done = 0, shown = 0, raf, finishing = false, tm1, tm2;
    const inc = () => { done++; };
    SRC.forEach((s) => { const i = new Image(); i.onload = i.onerror = inc; i.src = s; });
    (document.fonts?.ready || Promise.resolve()).then(inc, inc);   // real assets decide the progress; MIN keeps it from flashing
    const loop = (now) => {
      const el = now - t0, tgt = el > MAX ? 100 : Math.min((done / total) * 100, (el / MIN) * 100);
      shown += (tgt - shown) * 0.1; if (tgt - shown < 0.08) shown = tgt;
      setP(shown);
      if (!finishing && shown >= 99.9) {
        finishing = true;
        tm1 = setTimeout(() => { setPhase('out'); root.classList.add('loaded'); root.style.overflow = ''; tm2 = setTimeout(() => setPhase('gone'), 1150); }, 380);
      }
      if (!finishing) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); clearTimeout(tm1); clearTimeout(tm2); root.style.overflow = ''; };
  }, []);

  if (phase === 'gone') return null;
  return (
    <div className={`intro ${phase}`} dir="ltr" aria-hidden="true">
      <i className="panel top" /><i className="panel bot" />
      <span className="intro-corner ld-l">Y.</span><span className="intro-corner ld-r">2026</span>
      <div className="intro-mid">
        <div className="ld-ring">
          <svg viewBox="0 0 100 100"><circle className="bg" cx="50" cy="50" r={R} /><circle className="fg" cx="50" cy="50" r={R} style={{ strokeDasharray: C, strokeDashoffset: C * (1 - p / 100) }} /></svg>
          <span>Y</span>
        </div>
        <h1 className="intro-name" lang={lang}>
          {lang === 'en' ? [...NAME.en].map((c, i) => <span key={i} style={{ '--i': i }}>{c === ' ' ? '\u00A0' : c}</span>) : <span className="whole">{NAME.ar}</span>}
        </h1>
        <p className="intro-role">{t(ROLE)}</p>
      </div>
      <div className="intro-bottom">
        <div className="count"><b>{Math.round(p)}</b><small>%</small></div>
        <div className="intro-line"><i style={{ transform: `scaleX(${p / 100})` }} /></div>
        <span className="intro-hint" lang={lang}>{t(HINT)}</span>
      </div>
    </div>
  );
}
