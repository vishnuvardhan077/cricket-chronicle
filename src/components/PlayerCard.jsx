import React from 'react';
import { COUNTRIES, ERAS } from '../data/countries.js';
import { getInitials, getPlayedFormats, getPlayerTotals } from '../data/players.js';

export default function PlayerCard({ player, onSelect }) {
  const country = COUNTRIES[player.country] || {
    name: player.country,
    flag: '🏏',
    color: '#1b5eb8',
    accent: '#d4a63f',
  };
  const eraObj = ERAS.find((e) => e.id === player.era);
  const totals = getPlayerTotals(player);
  const formats = getPlayedFormats(player);
  const isBowler = player.role.toLowerCase().includes('bowler');

  return (
    <article
      className="player-card"
      onClick={() => onSelect(player)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(player);
        }
      }}
    >
      <div className="player-card-top">
        <div
          className="player-avatar"
          style={{
            background: `linear-gradient(135deg, ${country.color}, #0b192c)`,
            borderColor: country.accent,
          }}
        >
          <span>{getInitials(player.name)}</span>
          {player.jersey && player.jersey !== 'Pre-jersey era' && (
            <span style={{ fontSize: '0.62rem', opacity: 0.85, fontFamily: 'var(--font-mono)' }}>
              #{player.jersey.split('/')[0].trim()}
            </span>
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 className="player-name">{player.name}</h3>
          <div className="player-meta">
            <span>
              {country.flag} {country.name}
            </span>
            <span>·</span>
            <span>{player.span.split('·')[0].trim()}</span>
          </div>
          <div className="player-meta" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <span>{player.role}</span>
            {player.category === 'Women' && <span>· Women’s Cricket</span>}
          </div>
        </div>
      </div>

      <div className="badge-row">
        <span className={`badge ${player.status === 'Active' ? 'badge-active' : 'badge-retired'}`}>
          {player.status}
        </span>
        <span className="badge badge-era">{eraObj ? eraObj.short : player.era}</span>
        {formats.map((f) => (
          <span key={f} className="badge badge-format">
            {f}
          </span>
        ))}
      </div>

      <div className="card-stats-strip">
        <div className="mini-stat">
          <div className="mini-stat-val">{totals.matches.toLocaleString()}</div>
          <div className="mini-stat-lbl">Intl Matches</div>
        </div>
        <div className="mini-stat">
          <div className="mini-stat-val">
            {isBowler && totals.wickets > totals.runs / 10
              ? totals.wickets.toLocaleString()
              : totals.runs.toLocaleString()}
          </div>
          <div className="mini-stat-lbl">
            {isBowler && totals.wickets > totals.runs / 10 ? 'Intl Wickets' : 'Intl Runs'}
          </div>
        </div>
        <div className="mini-stat">
          <div className="mini-stat-val">
            {isBowler && totals.wickets > totals.runs / 10
              ? player.stats?.test?.bbi || player.stats?.odi?.bbi || '—'
              : totals.hundreds}
          </div>
          <div className="mini-stat-lbl">
            {isBowler && totals.wickets > totals.runs / 10 ? 'Best Test' : '100s'}
          </div>
        </div>
      </div>

      <div className="card-highlight-line">
        <strong style={{ color: 'var(--accent-gold)' }}>Record:</strong>{' '}
        {player.recordsHeld?.[0] || player.bio}
      </div>
    </article>
  );
}
