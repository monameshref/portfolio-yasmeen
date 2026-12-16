import { useLang } from '../context/LanguageContext';
const isText = (v) => typeof v === 'string';
const isBi = (v) => v && isText(v.en) && isText(v.ar);
const blank = (v) => Array.isArray(v) ? v.map(blank)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'tone' ? x : blank(x)]))
  : isText(v) ? '' : 0;
const FLAGS = ['store', 'gh', 'big', 'wide'];
export const input = 'w-full rounded-lg border border-border bg-background text-foreground px-3 py-2 text-sm';
export const btn = 'rounded-lg border border-current px-3 py-1 text-sm';

export default function Editor({ value, onChange, section, depth = 0 }) {
  const { lang } = useLang();
  const L = (ar, en) => (lang === 'ar' ? ar : en);
  if (isText(value)) return <input className={input} dir="auto" value={value} onChange={(e) => onChange(e.target.value)} />;
  if (Array.isArray(value)) {
    const list = section !== 'NAV' && (depth === 0 || (!(section === 'SERVICES' && depth === 1) && (value.every(isText) || value.every(isBi))));
    const set = (i, x) => onChange(value.map((o, j) => (j === i ? x : o)));
    const move = (i) => { const n = [...value]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; onChange(n); };
    return (
      <div className="space-y-2">
        {value.map((x, i) => (
          <div key={i} className={depth === 0 ? 'rounded-xl border border-border p-3' : ''}>
            <Editor value={x} onChange={(v) => set(i, v)} section={section} depth={depth + 1} />
            {list && <div className="flex gap-2 mt-1">
              {i > 0 && <button className={btn} onClick={() => move(i)}>↑</button>}
              <button className={btn} onClick={() => confirm(L('تمسحي العنصر ده؟', 'Delete this item?')) && onChange(value.filter((_, j) => j !== i))}>{L('مسح', 'Delete')}</button>
            </div>}
          </div>
        ))}
        {list && value.length > 0 && <button className={btn} onClick={() => onChange([...value, blank(value.at(-1))])}>+ {L('إضافة', 'Add')}</button>}
      </div>
    );
  }
  const obj = section === 'PROJECTS' && depth === 1 ? { ...Object.fromEntries(FLAGS.map((f) => [f, 0])), ...value } : value;
  return (
    <div className="space-y-2">
      {Object.entries(obj).map(([k, v]) => (
        <label key={k} className="block">
          <span className="text-xs opacity-60" dir="ltr">{k}</span>
          {FLAGS.includes(k)
            ? <input type="checkbox" className="mx-2" checked={!!v} onChange={(e) => onChange({ ...obj, [k]: e.target.checked ? 1 : 0 })} />
            : k === 'tone'
              ? <select className={input} value={v} onChange={(e) => onChange({ ...obj, tone: e.target.value })}>{['terracotta', 'sage', 'amber'].map((t) => <option key={t}>{t}</option>)}</select>
              : <Editor value={v} onChange={(x) => onChange({ ...obj, [k]: x })} section={section} depth={depth + 1} />}
        </label>
      ))}
    </div>
  );
}
