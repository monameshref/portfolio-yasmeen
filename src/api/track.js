import { supabase } from './supabase';

export function startTracking() {
  if (!supabase || location.pathname.startsWith('/admin')) return;
  let visitor;
  try {
    visitor = localStorage.getItem('vid') || crypto.randomUUID();
    localStorage.setItem('vid', visitor);
  } catch { visitor = crypto.randomUUID(); }
  const send = (type, label) => supabase.from('events').insert({
    type, label: label.slice(0, 200), visitor, device: innerWidth < 768 ? 'mobile' : 'desktop',
  }).then(() => {});
  let ref = 'direct';
  try { if (document.referrer) ref = new URL(document.referrer).hostname; } catch { /* keep direct */ }
  send('view', ref);
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    const href = a?.getAttribute('href');
    if (href && href !== '#') send('click', href);
  });
}
