import React, { useMemo, useState } from 'react';
import { GitCompare, Sparkles } from 'lucide-react';
import { COUNTRIES } from '../data/countries.js';
import { getInitials, getPlayerTotals, PLAYERS } from '../data/players.js';

const PRESET_MATCHUPS = [
  { label: 'Greatest Batters Across Eras', ids: ['don-bradman', 'sachin-tendulkar', 'virat-kohli'] },
  { label: 'Modern Fab Four', ids: ['virat-kohli', 'steve-smith', 'joe-root'] },
  { label: 'All-Time Fast Bowlers', ids: ['wasim-akram', 'dale-steyn', 'jasprit-bumrah'] },
  { label: 'Greatest All-Rounders', ids: ['garfield-sobers', 'jacques-kallis', 'ben-stokes'] },
  { label: 'Spin Wizards', ids: ['muttiah-muralitharan', 'shane-warne', 'r-ashwin'] },
  { label: "Women's Icons", ids: ['ellyse-perry', 'mithali-raj', 'smriti-mandhana'] },
];

export default function CompareView({ initialPlayerIds, onSelectPlayer }) {
  const [selectedIds, setSelectedIds] = useState(
    initialPlayerIds && initialPlayerIds.length >= 2
      ? initialPlayerIds.slice(0, 3)
      : ['sachin-tendulkar', 'virat-kohli', 'don-bradman']
  );
  const [format, setFormat] = useState('combined');

  const selectedPlayers = useMemo(
    () => selectedIds.map((id) => PLAYERS.find((p) => p.id === id)).filter(Boolean),
    [selectedIds]
  );

  const handlePlayerChange = (slotIdx, newId) => {
    setSelectedIds((prev) => {
      const next = [...prev];
      next[slotIdx] = newId;
      return next;
    });
  };

  const getMetricRows = () => {
    if (format === 'combined') {
      return [
        { label: 'Intl Matches', getValue: (p) => getPlayerTotals(p).matches, higherIsBetter: true },
        { label: 'Intl Runs', getValue: (p) => getPlayerTotals(p).runs, higherIsBetter: true },
        { label: 'Intl Centuries', getValue: (p) => getPlayerTotals(p).hundreds, higherIsBetter: true },
        { label: 'Intl Fifties', getValue: (p) => getPlayerTotals(p).fifties, higherIsBetter: true },
        { label: 'Intl Sixes', getValue: (p) => getPlayerTotals(p).sixes, higherIsBetter: true },
        { label: 'Intl Wickets', getValue: (p) => getPlayerTotals(p).wickets, higherIsBetter: true },
        { label: 'Catches', getValue: (p) => getPlayerTotals(p).catches, higherIsBetter: true },
      ];
    }

    return [
      { label: 'Matches', getValue: (p) => p.stats?.[format]?.matches ?? null, higherIsBetter: true },
      { label: 'Runs', getValue: (p) => p.stats?.[format]?.runs ?? null, higherIsBetter: true },
      {
        label: 'Batting Average',
        getValue: (p) => p.stats?.[format]?.avg ?? null,
        formatVal: (v) => v.toFixed(2),
        higherIsBetter: true,
      },
      {
        label: 'Strike Rate',
        getValue: (p) => p.stats?.[format]?.sr ?? null,
        formatVal: (v) => v.toFixed(2),
        higherIsBetter: true,
      },
      { label: '100s', getValue: (p) => p.stats?.[format]?.hundreds ?? null, higherIsBetter: true },
      { label: '50s', getValue: (p) => p.stats?.[format]?.fifties ?? null, higherIsBetter: true },
      { label: 'Wickets', getValue: (p) => p.stats?.[format]?.wickets ?? null, higherIsBetter: true },
      {
        label: 'Bowling Average',
        getValue: (p) => p.stats?.[format]?.bowlAvg ?? null,
        formatVal: (v) => v.toFixed(2),
        higherIsBetter: false,
      },
      {
        label: 'Economy Rate',
        getValue: (p) => p.stats?.[format]?.econ ?? null,
        formatVal: (v) => v.toFixed(2),
        higherIsBetter: false,
      },
      { label: '5W Hauls', getValue: (p) => p.stats?.[format]?.fiveW ?? null, higherIsBetter: true },
    ];
  };

  const rows = getMetricRows();
  const colors = ['#136f47', '#1b5eb8', '#b88b2e'];

  return (
    <div className="container main-content">
      <div className="section-header">
        <div>
          <h1 className="section-title">Head-to-Head Cross-Era Comparator</h1>
          <p className="section-desc">
            Compare any 3 players from any era—Pioneers vs Modern Masters vs Current Stars—across
            Tests, ODIs, T20Is, or Combined Career totals.
          </p>
        </div>
      </div>

      {/* Presets */}
      <div style={{ marginBottom: 18, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span className="field-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Sparkles size={13} color="var(--accent-gold)" /> Quick Matchups:
        </span>
        {PRESET_MATCHUPS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className="pill-tab"
            onClick={() => setSelectedIds(preset.ids)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Player Selectors + Format Tabs */}
      <div className="filter-panel">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14,
            marginBottom: 16,
          }}
        >
          {[0, 1, 2].map((slot) => (
            <div key={slot} className="field-group">
              <label className="field-label" htmlFor={`compare-slot-${slot}`}>
                Player {slot + 1}
              </label>
              <select
                id={`compare-slot-${slot}`}
                className="select-control"
                value={selectedIds[slot] || ''}
                onChange={(e) => handlePlayerChange(slot, e.target.value)}
                style={{ borderLeft: `4px solid ${colors[slot]}` }}
              >
                {PLAYERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({COUNTRIES[p.country]?.name || p.country} · {p.span.split('·')[0].trim()})
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="pill-tabs">
          {[
            { id: 'combined', label: 'Combined International' },
            { id: 'test', label: 'Test Cricket' },
            { id: 'odi', label: 'ODI Cricket' },
            { id: 't20i', label: 'T20I Cricket' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className={`pill-tab ${format === f.id ? 'active' : ''}`}
              onClick={() => setFormat(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Player Header Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 14,
          marginBottom: 22,
        }}
      >
        {selectedPlayers.map((p, idx) => {
          const c = COUNTRIES[p.country];
          return (
            <div
              key={p.id + idx}
              className="surface-card"
              style={{
                padding: 16,
                borderTop: `4px solid ${colors[idx]}`,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                cursor: 'pointer',
              }}
              onClick={() => onSelectPlayer(p)}
            >
              <div
                className="player-avatar"
                style={{
                  width: 48,
                  height: 48,
                  fontSize: '1rem',
                  background: `linear-gradient(135deg, ${c?.color || '#1b5eb8'}, #0b192c)`,
                }}
              >
                {getInitials(p.name)}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{p.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {c?.flag} {p.role} · {p.span.split('·')[0].trim()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison Matrix */}
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '22%' }}>
                <GitCompare size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Metric ({format.toUpperCase()})
              </th>
              {selectedPlayers.map((p, i) => (
                <th key={p.id + i} style={{ textAlign: 'right' }}>
                  <span style={{ color: colors[i] }}>●</span> {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const vals = selectedPlayers.map((p) => row.getValue(p));
              const validNums = vals.filter((v) => v != null && v > 0);
              const bestVal =
                validNums.length > 0
                  ? row.higherIsBetter
                    ? Math.max(...validNums)
                    : Math.min(...validNums)
                  : null;
              const maxVal = validNums.length > 0 ? Math.max(...validNums) : 1;

              return (
                <tr key={row.label}>
                  <td style={{ fontWeight: 600 }}>{row.label}</td>
                  {selectedPlayers.map((p, i) => {
                    const v = vals[i];
                    const isBest = v != null && bestVal != null && v === bestVal && validNums.length > 1;
                    const display =
                      v == null
                        ? 'N/A'
                        : row.formatVal
                          ? row.formatVal(v)
                          : v.toLocaleString();
                    const pct = v != null && maxVal > 0 ? Math.round((v / maxVal) * 100) : 0;

                    return (
                      <td key={p.id + i} className="num-cell">
                        <div
                          style={{
                            color: isBest ? 'var(--accent-emerald)' : 'inherit',
                            fontWeight: isBest ? 800 : 600,
                            marginBottom: 4,
                          }}
                        >
                          {display} {isBest ? '★' : ''}
                        </div>
                        {v != null && (
                          <div className="compare-bar-track" style={{ height: 6 }}>
                            <div
                              className="compare-bar-fill"
                              style={{ width: `${pct}%`, background: colors[i] }}
                            />
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
