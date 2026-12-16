import { useEffect, useState } from 'react';
import './BtnScroll.css';
export default function BtnScroll() {
  const [on, setOn] = useState(false);
  useEffect(() => { const f = () => setOn(scrollY > 600); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  return <button aria-label="Back to top" className={`btn-scroll ${on ? 'show' : ''}`} onClick={() => scrollTo({ top: 0 })}>↑</button>;
}
