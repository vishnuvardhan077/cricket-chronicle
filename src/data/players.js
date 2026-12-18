import { LEGEND_PLAYERS } from './playersLegends.js';
import { MODERN_PLAYERS } from './playersModern.js';
import { CURRENT_PLAYERS } from './playersCurrent.js';
import { EXTRA_PLAYERS } from './playersExtra.js';

export const PLAYERS = [
  ...LEGEND_PLAYERS,
  ...MODERN_PLAYERS,
  ...CURRENT_PLAYERS,
  ...EXTRA_PLAYERS,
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
