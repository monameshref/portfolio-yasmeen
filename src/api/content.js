import { supabase } from './supabase';
import * as data from '../utils/data';

export const KEYS = ['HERO', 'STATS', 'SERVICES', 'PROJECTS', 'EXP', 'SKILLS', 'MORE', 'SEC', 'NAV', 'CAPTIONS', 'LINKS'];

// Overwrite the defaults in data.js in place, so no component needs to change.
export async function loadContent() {
  if (!supabase) return;
  const { data: row, error } = await supabase.from('content').select('value').eq('id', 1)
    .abortSignal(AbortSignal.timeout(3000)).maybeSingle();
  if (error || !row) return;
  if (row.value.PALETTE) document.documentElement.dataset.pal = row.value.PALETTE;
  KEYS.forEach((k) => {
    const next = row.value[k];
    if (!next) return;
    if (Array.isArray(data[k])) data[k].splice(0, data[k].length, ...next);
    else Object.assign(data[k], next);
  });
}
