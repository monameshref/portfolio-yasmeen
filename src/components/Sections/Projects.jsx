import { useLang } from '../../context/LanguageContext';
import { PROJECTS, SEC, LINKS } from '../../utils/data';
import HeadTitle from '../HeadTitle/HeadTitle';
const glow = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px'); e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px'); };
export default function Projects() {
  const { t } = useLang();
  return (
    <section id="work" className="container py-16"><HeadTitle title={t(SEC.work)} />
      <div className="bento">
        {PROJECTS.map((p, i) => (
          <article key={p.k} onPointerMove={glow} className={`card proj rv tone-${p.tone} ${p.big ? 'big' : ''} ${p.wide ? 'wide' : ''}`} style={{ '--i': i % 3 }}>
            <div className="flex items-center justify-between"><span className="badge">{p.k}</span>{!p.store && !p.gh && <span className="chip">{t(SEC.beta)}</span>}</div>
            <h3 className="text-2xl italic mt-4">{p.n}</h3>
            <p className="text-muted-foreground text-sm mt-2">{t(p.d)}</p>
            <div className="flex flex-wrap gap-1.5 mt-4">{p.tags.map((x) => <span key={x} className="chip">{x}</span>)}</div>
            {(p.store || p.gh) && <div className="flex gap-4 mt-5 text-sm font-medium text-primary">
              {p.store && <><a className="ul" href={LINKS.play}>{SEC.play}</a><a className="ul" href={LINKS.store}>{SEC.store}</a></>}
              {p.gh && <a className="ul" href={LINKS.github}>{SEC.gh}</a>}</div>}
          </article>))}
      </div></section>
  );
}
