import { useLang } from '../../context/LanguageContext';
import { EXP, SEC } from '../../utils/data';
import HeadTitle from '../HeadTitle/HeadTitle';
export default function Experience() {
  const { t } = useLang();
  return (
    <section id="exp" className="container py-16"><HeadTitle title={t(SEC.exp)} />
      <div className="tl">
        {EXP.map(([role, co, mode, date, pts], i) => (
          <div key={i} className="card rv tl-item" style={{ '--i': i }}>
            <div className="flex flex-wrap justify-between gap-2"><h3 className="text-xl italic">{t(role)}</h3><span className="text-sm text-primary">{t(date)}</span></div>
            <p className="text-sm text-muted-foreground mt-1">{co} · {t(mode)}</p>
            <ul className="list-disc ps-5 mt-3 text-sm text-muted-foreground space-y-1">{pts.map((x, j) => <li key={j}>{t(x)}</li>)}</ul>
          </div>))}
      </div></section>
  );
}
