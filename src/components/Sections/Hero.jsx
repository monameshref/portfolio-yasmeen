import { useLang } from '../../context/LanguageContext';
import { HERO } from '../../utils/data';
import MainBtn from '../Ui/MainBtn/MainBtn';
export default function Hero() {
  const { t } = useLang();
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <p className="avail anim" style={{ '--d': '.05s' }}><i className="dot" />{t(HERO.open)}</p>
        <p className="hi font-display italic text-muted-foreground text-xl mt-5 anim" style={{ '--d': '.1s' }}>{t(HERO.hi)}</p>
        <h1 className="font-display italic font-bold text-6xl md:text-8xl leading-[1] anim" style={{ '--d': '.25s' }}>{t(HERO.name)}</h1>
        <p className="text-primary font-medium text-xl mt-3 anim" style={{ '--d': '.4s' }}>{t(HERO.role)}</p>
        <p className="hero-sub text-muted-foreground mt-4 text-base anim" style={{ '--d': '.55s' }}>{t(HERO.sub)}</p>
        <div className="hero-chips flex flex-wrap gap-2 mt-5 anim" style={{ '--d': '.7s' }}>{HERO.chips.map((c, i) => <span key={i} className="chip">{t(c)}</span>)}</div>
        <div className="flex flex-wrap gap-3 mt-7 anim" style={{ '--d': '.85s' }}><MainBtn href="#work">{t(HERO.c1)}</MainBtn><MainBtn variant="ghost" href="#contact">{t(HERO.c2)}</MainBtn></div>
        <p className="hint anim" style={{ '--d': '1s' }}><i className="dot" />{t(HERO.hint2)}</p>
      </div>
    </section>
  );
}
