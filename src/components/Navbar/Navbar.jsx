import { useEffect, useState } from 'react';
import { useLang } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { NAV, HERO } from '../../utils/data';

export default function Navbar() {
  const { t, toggle, lang } = useLang();
  const th = useTheme();
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const on = () => setScrolled(scrollY > 24);
    on(); addEventListener('scroll', on, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', on); };
  }, []);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-in">
        <a href="#home" className="nav-logo" aria-label="Yasmeen Moawad">
          <span className="logo-mark">Y</span>
          <span className="logo-text">{lang === 'ar' ? 'ياسمين' : 'Yasmeen'}<i>{lang === 'ar' ? ' معوض' : ' Moawad'}</i></span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>{t(l)}</a>)}
        </nav>
        <div className="nav-actions">
          <button onClick={toggle} className="nav-btn" aria-label="Language">{lang === 'en' ? 'عربي' : 'EN'}</button>
          {/* <button onClick={th.toggle} className="nav-btn" aria-label="Theme">{th.theme === 'dark' ? '☀' : '☾'}</button> */}
          <a href="#contact" className="nav-cta">{t(HERO.c2)}</a>
        </div>
      </div>
    </header>
  );
}
