import { useLang } from '../../context/LanguageContext';
import { SERVICES, SEC } from '../../utils/data';
import HeadTitle from '../HeadTitle/HeadTitle';
export default function Services() {
  const { t } = useLang();
  return (
    <section id="services" className="container py-16"><HeadTitle title={t(SEC.services)} />
      <div className="grid md:grid-cols-2 gap-x-12">
        {SERVICES.map(([a, b], i) => (
          <div key={i} className="svc rv" style={{ '--i': i % 2 }}>
            <span className="text-xs text-muted-foreground tabular-nums">0{i + 1}</span>
            <div><h3 className="text-lg font-semibold !font-body">{t(a)}</h3><p className="text-sm text-muted-foreground mt-1">{t(b)}</p></div>
          </div>))}
      </div></section>
  );
}
