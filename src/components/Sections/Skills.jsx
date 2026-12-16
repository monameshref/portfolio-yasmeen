import { useLang } from '../../context/LanguageContext';
import { SKILLS, MORE, SEC } from '../../utils/data';
import HeadTitle from '../HeadTitle/HeadTitle';
export default function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" className="container py-16"><HeadTitle title={t(SEC.skills)} />
      <div className="mq rv"><div>{[...SKILLS, ...SKILLS].map((s, i) => <span key={i} className="chip lg">{s}</span>)}</div></div>
      <div className="more-grid">
        {MORE.map(([h, items], i) => <div key={i} className="card rv" style={{ '--i': i }}><h3 className="text-lg italic mb-3">{t(h)}</h3><ul className="text-sm text-muted-foreground space-y-2">{items.map((x, j) => <li key={j}>{t(x)}</li>)}</ul></div>)}
      </div></section>
  );
}
