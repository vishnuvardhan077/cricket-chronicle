import { LEGEND_PLAYERS } from './playersLegends.js';
import { MODERN_PLAYERS } from './playersModern.js';
import { CURRENT_PLAYERS } from './playersCurrent.js';
import { EXTRA_PLAYERS } from './playersExtra.js';

const ALL_RAW_PLAYERS = [
  ...LEGEND_PLAYERS,
  ...MODERN_PLAYERS,
  ...CURRENT_PLAYERS,
  ...EXTRA_PLAYERS,
];

// Keep MS Dhoni at the top of the roster
export const PLAYERS = [
  ...ALL_RAW_PLAYERS.filter((p) => p.id === 'ms-dhoni'),
  ...ALL_RAW_PLAYERS.filter((p) => p.id !== 'ms-dhoni'),
];

export const FORMAT_KEYS = ['test', 'odi', 't20i'];

export function getPlayerTotals(player) {
  let matches = 0;
  let runs = 0;
  let wickets = 0;
  let hundreds = 0;
  let fifties = 0;
  let sixes = 0;
  let catches = 0;
  let stumpings = 0;

  for (const fmt of FORMAT_KEYS) {
    const s = player.stats?.[fmt];
    if (!s) continue;
    matches += s.matches || 0;
    runs += s.runs || 0;
    wickets += s.wickets || 0;
    hundreds += s.hundreds || 0;
    fifties += s.fifties || 0;
    sixes += s.sixes || 0;
    catches += s.catches || 0;
    stumpings += s.stumpings || 0;
  }

  return {
    matches,
    runs,
    wickets,
    hundreds,
    fifties,
    sixes,
    catches,
    stumpings,
  };
}

export function getPlayedFormats(player) {
  const fmts = [];
  if (player.stats?.test) fmts.push('TEST');
  if (player.stats?.odi) fmts.push('ODI');
  if (player.stats?.t20i) fmts.push('T20I');
  if (player.stats?.domestic) fmts.push('FC/T20');
  return fmts;
}

export function getInitials(name) {
  const clean = name.replace(/^Sir\s+/i, '').trim();
  const parts = clean.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getPlayerMilestoneBadges(player) {
  const badges = [];
  const tot = getPlayerTotals(player);
  const test = player.stats?.test;
  const odi = player.stats?.odi;
  const t20i = player.stats?.t20i;

  if (tot.runs >= 20000) badges.push({ label: '20,000+ Intl Runs Club', tone: 'gold' });
  else if (tot.runs >= 10000) badges.push({ label: '10,000+ Intl Runs Club', tone: 'emerald' });

  if (tot.hundreds >= 50) badges.push({ label: `${tot.hundreds} Intl Centuries`, tone: 'gold' });
  else if (tot.hundreds >= 25) badges.push({ label: '25+ Intl Centuries', tone: 'emerald' });

  if (tot.wickets >= 700) badges.push({ label: '700+ Intl Wickets Legend', tone: 'gold' });
  else if (tot.wickets >= 400) badges.push({ label: '400+ Intl Wickets Club', tone: 'emerald' });

  if (test?.avg >= 50 && test?.innings >= 20) badges.push({ label: `Test Avg ${test.avg.toFixed(2)}`, tone: 'emerald' });
  if (test?.bowlAvg != null && test.bowlAvg <= 23.5 && test.wickets >= 100) {
    badges.push({ label: `Elite Test Bowl Avg ${test.bowlAvg.toFixed(2)}`, tone: 'crimson' });
  }
  if (odi?.hs && parseInt(odi.hs, 10) >= 200) badges.push({ label: `ODI 200+ (${odi.hs})`, tone: 'crimson' });
  if (test?.hs && parseInt(test.hs, 10) >= 300) badges.push({ label: `Test 300+ (${test.hs})`, tone: 'gold' });
  if (t20i?.sr >= 150 && t20i?.runs >= 500) badges.push({ label: `T20I SR ${t20i.sr.toFixed(1)}`, tone: 'crimson' });

  if ((player.honors || []).some((h) => /World Cup Winner/i.test(h))) {
    badges.push({ label: 'World Cup Champion', tone: 'gold' });
  }
  if ((player.honors || []).some((h) => /Hall of Fame/i.test(h))) {
    badges.push({ label: 'ICC Hall of Fame', tone: 'emerald' });
  }

  return badges;
}
