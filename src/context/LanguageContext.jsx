import { createContext, useContext, useEffect, useState } from 'react';
const Ctx = createContext({ lang: 'en', toggle() {}, t: (o) => o?.en });
export const useLang = () => useContext(Ctx);
export function LanguageContextProvider({ children }) {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('lang') || 'en'; } catch { return 'en'; } });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('lang', lang); } catch {}
  }, [lang]);
  const t = (o) => (o && typeof o === 'object' ? o[lang] : o);
  return <Ctx.Provider value={{ lang, t, toggle: () => setLang(lang === 'en' ? 'ar' : 'en') }}>{children}</Ctx.Provider>;
}
