import { createContext, useContext, useEffect, useState } from 'react';
const Ctx = createContext({ theme: 'dark', toggle() {} });
export const useTheme = () => useContext(Ctx);
export default function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('theme') || 'dark'; } catch { return 'dark'; } });
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('theme', theme); } catch {}
  }, [theme]);
  return <Ctx.Provider value={{ theme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }}>{children}</Ctx.Provider>;
}
