import { useEffect, useState } from 'react';
import { supabase } from '../api/supabase';
import * as data from '../utils/data';
import { KEYS } from '../api/content';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import Editor, { input, btn } from './Editor';

const card = 'rounded-2xl border border-border bg-card p-5';
const primary = 'rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold';
const useL = () => { const { lang } = useLang(); return (ar, en) => (lang === 'ar' ? ar : en); };

// id: [Arabic, English, content keys]
const PAGES = {
  overview: ['نظرة عامة', 'Overview'], analytics: ['الإحصائيات', 'Analytics'],
  hero: ['الواجهة', 'Hero', ['HERO', 'STATS', 'CAPTIONS']], services: ['الخدمات', 'Services', ['SERVICES']],
  projects: ['المشاريع', 'Projects', ['PROJECTS']], exp: ['الخبرة', 'Experience', ['EXP']],
  skills: ['المهارات', 'Skills', ['SKILLS', 'MORE']], links: ['التواصل والروابط', 'Contact & links', ['LINKS']],
  texts: ['العناوين والقائمة', 'Titles & menu', ['SEC', 'NAV']], colors: ['ألوان الموقع', 'Site colors'],
};
const PALETTES = [['', 'الأساسي', 'Default', '#ad661f'], ['1', 'أخضر', 'Green', '#4f9d76'], ['2', 'بمبي', 'Pink', '#e6759a'], ['3', 'أزرق', 'Blue', '#4ab0e0']];

function Toolbar() {
  const L = useL();
  const { toggle: toggleLang } = useLang();
  const { theme, toggle } = useTheme();
  return (
    <div className="flex gap-2">
      <button className={btn} onClick={toggleLang}>{L('English', 'عربي')}</button>
      <button className={btn} onClick={toggle} aria-label={L('تغيير الوضع', 'Toggle theme')}>{theme === 'dark' ? '☀' : '☾'}</button>
      <a className={btn} href="/" target="_blank" rel="noreferrer">{L('عرض الموقع', 'View site')} ↗</a>
    </div>
  );
}

function Login() {
  const L = useL();
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword(f);
    if (error) setErr(error.message);
  };
  return (
    <div className="min-h-screen grid place-items-center p-4">
      <form onSubmit={submit} className={`${card} w-full max-w-sm space-y-3`}>
        <h1 className="text-2xl">{L('دخول لوحة التحكم', 'Dashboard sign in')}</h1>
        <input className={input} type="email" placeholder={L('الإيميل', 'Email')} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <input className={input} type="password" placeholder={L('كلمة السر', 'Password')} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <button className={primary}>{L('دخول', 'Sign in')}</button>
        <p className="text-destructive text-sm">{err}</p>
      </form>
    </div>
  );
}

function Bars({ title, rows }) {
  const L = useL();
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <div className={card}><h2 className="text-lg mb-3">{title}</h2>
      {!rows.length && <p className="text-sm text-muted-foreground">{L('لسه مفيش بيانات', 'No data yet')}</p>}
      {rows.map((r) => (
        <div key={r.k} className="text-sm mb-3">
          <div className="flex justify-between gap-3"><span dir="auto" className="truncate">{r.k}</span><b>{r.n}</b></div>
          <div className="h-2 rounded bg-muted mt-1"><div className="h-2 rounded bg-primary" style={{ width: `${(r.n / max) * 100}%` }} /></div>
        </div>
      ))}
    </div>
  );
}

const Numbers = ({ items }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    {items.map(([label, n]) => <div key={label} className={card}><span className="text-sm text-muted-foreground">{label}</span><b className="block text-3xl mt-2">{n}</b></div>)}
  </div>
);

function Analytics() {
  const L = useL();
  const [s, setS] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { supabase.rpc('stats').then(({ data: d, error }) => (error ? setErr(error.message) : setS(d))); }, []);
  if (err) return <p className="text-destructive">{err}</p>;
  if (!s) return <p>{L('بيحمّل…', 'Loading…')}</p>;
  return (
    <>
      <p className="text-sm text-muted-foreground">{L('آخر 30 يوم', 'Last 30 days')}</p>
      <Numbers items={[[L('الزيارات', 'Views'), s.views], [L('الزوار', 'Visitors'), s.visitors], [L('ضغطات الروابط', 'Link clicks'), s.clicks]]} />
      <div className="grid md:grid-cols-2 gap-4">
        <Bars title={L('الزيارات يوميًا', 'Daily views')} rows={s.daily} /><Bars title={L('الزوار جايين منين', 'Traffic sources')} rows={s.sources} />
        <Bars title={L('أكتر الروابط ضغطًا', 'Top links')} rows={s.links} /><Bars title={L('الأجهزة', 'Devices')} rows={s.devices} />
      </div>
    </>
  );
}

function Overview({ content, go, addProject }) {
  const L = useL();
  const { PROJECTS, SERVICES, EXP, SKILLS, LINKS } = content;
  const status = (p) => (p.store ? L('على المتاجر', 'On stores') : p.gh ? 'GitHub' : L('قيد الاختبار', 'In testing'));
  const counts = PROJECTS.reduce((a, p) => ({ ...a, [status(p)]: (a[status(p)] || 0) + 1 }), {});
  const missing = Object.values(LINKS).filter((v) => v === '#').length;
  return (
    <>
      <div><h1 className="text-3xl">{L('أهلًا يا ياسمين', 'Welcome, Yasmeen')} 👋</h1><p className="text-muted-foreground">{L('من هنا تتحكمي في كل محتوى الموقع', 'Manage all your site content here')}</p></div>
      <Numbers items={[[L('المشاريع', 'Projects'), PROJECTS.length], [L('الخدمات', 'Services'), SERVICES.length], [L('محطات الخبرة', 'Experience'), EXP.length], [L('المهارات', 'Skills'), SKILLS.length]]} />
      <div className="grid xl:grid-cols-3 gap-4 items-start">
        <div className={`${card} xl:col-span-2`}><h2 className="text-lg">{L('المشاريع', 'Projects')}</h2>
          {PROJECTS.map((p, i) => (
            <div key={i} className="flex justify-between gap-3 border-b border-border py-3 text-sm">
              <span>{p.n} <span className="text-muted-foreground">· {status(p)}</span></span>
              <button className="text-primary font-semibold" onClick={() => go('projects')}>{L('تعديل', 'Edit')}</button>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <Bars title={L('حالة المشاريع', 'Project status')} rows={Object.entries(counts).map(([k, n]) => ({ k, n }))} />
          <div className={`${card} space-y-3`}><h2 className="text-lg">{L('إجراءات سريعة', 'Quick actions')}</h2>
            <button className={`${primary} w-full`} onClick={addProject}>+ {L('إضافة مشروع', 'Add project')}</button>
            {missing > 0 && <button className={`${btn} w-full`} onClick={() => go('links')}>{L(`روابط ناقصة: ${missing}`, `Missing links: ${missing}`)}</button>}
          </div>
        </div>
      </div>
    </>
  );
}

function Panel({ email }) {
  const L = useL();
  const [page, setPage] = useState('overview');
  const [content, setContent] = useState(() => structuredClone({
    ...Object.fromEntries(KEYS.map((k) => [k, data[k]])), PALETTE: document.documentElement.dataset.pal || '',
  }));
  const [msg, setMsg] = useState(null);
  const change = (key, value) => { setContent((c) => ({ ...c, [key]: value })); setMsg(['فيه تعديلات لسه متحفظتش', 'Unsaved changes']); };
  const save = async () => {
    setMsg(['بيحفظ…', 'Saving…']);
    const { error } = await supabase.from('content').upsert({ id: 1, value: content });
    setMsg(error ? [`محصلش حفظ: ${error.message}`, `Not saved: ${error.message}`] : ['اتحفظ ✓', 'Saved ✓']);
  };
  const addProject = () => {
    change('PROJECTS', [...content.PROJECTS, { k: '', n: '', d: { en: '', ar: '' }, tags: [''], tone: 'sage' }]);
    setPage('projects');
  };
  const pickColor = (id) => { document.documentElement.dataset.pal = id; change('PALETTE', id); };
  const keys = PAGES[page][2];
  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-card border-border border-b md:border-b-0 md:border-e p-4 md:w-64 md:h-screen md:sticky md:top-0 flex md:flex-col gap-1 overflow-auto">
        <div className="hidden md:block mb-4"><b className="block">{L('لوحة التحكم', 'Dashboard')}</b><span className="text-sm text-muted-foreground">Yasmeen Moawad</span></div>
        {Object.entries(PAGES).map(([id, [ar, en]]) => (
          <button key={id} onClick={() => setPage(id)} className={`shrink-0 text-start rounded-xl px-3 py-2 text-sm ${page === id ? 'bg-primary/15 text-primary font-semibold' : 'text-muted-foreground'}`}>{L(ar, en)}</button>
        ))}
        <div className="md:mt-auto shrink-0 text-xs text-muted-foreground"><p dir="ltr" className="hidden md:block truncate">{email}</p><button className={`${btn} mt-2`} onClick={() => supabase.auth.signOut()}>{L('خروج', 'Sign out')}</button></div>
      </aside>
      <div className="flex-1 min-w-0">
        <header className="flex flex-wrap justify-between items-center gap-2 border-b border-border px-5 py-3"><b>{L(PAGES[page][0], PAGES[page][1])}</b><Toolbar /></header>
        <div className="p-5 space-y-4">
          {page === 'overview' && <Overview content={content} go={setPage} addProject={addProject} />}
          {page === 'analytics' && <Analytics />}
          {page === 'colors' && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {PALETTES.map(([id, ar, en, hex]) => (
                <button key={id} onClick={() => pickColor(id)} className={`${card} ${content.PALETTE === id ? 'ring-2 ring-primary' : ''}`}>
                  <span className="block h-16 rounded-xl mb-3" style={{ background: hex }} />{L(ar, en)}
                </button>
              ))}
            </div>
          )}
          {keys?.map((k) => <div key={k} className={card}><Editor section={k} value={content[k]} onChange={(v) => change(k, v)} /></div>)}
          {(msg || keys || page === 'colors') && (
            <div className="sticky bottom-0 bg-background py-3 flex gap-3 items-center"><button className={primary} onClick={save}>{L('حفظ ونشر', 'Save & publish')}</button><span className="text-sm">{msg && L(...msg)}</span></div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const L = useL();
  const [session, setSession] = useState(undefined);
  useEffect(() => {
    if (!supabase) return undefined;
    const { data: d } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
    return () => d.subscription.unsubscribe();
  }, []);
  if (!supabase) return <p className="p-6">{L('ضيفي مفاتيح Supabase في ملف ‎.env‎ (اقرئي DASHBOARD.md).', 'Add your Supabase keys to .env (see DASHBOARD.md).')}</p>;
  if (session === undefined) return <p className="p-6">{L('بيحمّل…', 'Loading…')}</p>;
  return session ? <Panel email={session.user?.email} /> : <Login />;
}
