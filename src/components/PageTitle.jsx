import { useEffect } from 'react';
import { useMatches } from 'react-router-dom';
const T = { Home: 'Yasmeen Moawad – Flutter Developer', NotFound: 'Not found – Yasmeen Moawad' };
export default function PageTitle() { const m = useMatches(); const k = m[m.length - 1]?.handle?.titleKey; useEffect(() => { document.title = T[k] || T.Home; }, [k]); return null; }
