import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { COUNTRIES, FORMAT_DETAILS } from '../data/countries.js';
import { PLAYERS } from '../data/players.js';
import PlayerAvatar from '../components/PlayerAvatar.jsx';

export default function FormatsView({ onSelectPlayer }) {
  const [selectedFormat, setSelectedFormat] = useState('test');

  const formatMeta = FORMAT_DETAILS.find((f) => f.id === selectedFormat);

  const { topBatters, topBowlers } = useMemo(() => {
    if (selectedFormat === 'domestic') {
      const batters = PLAYERS.filter((p) => p.stats?.domestic)
        .sort((a, b) => (b.stats.domestic.runs || 0) - (a.stats.domestic.runs || 0))
        .slice(0, 12);
      const bowlers = PLAYERS.filter((p) => p.stats?.domestic && p.stats.domestic.wickets > 0)
        .sort((a, b) => (b.stats.domestic.wickets || 0) - (a.stats.domestic.wickets || 0))
        .slice(0, 12);
      return { topBatters: batters, topBowlers: bowlers };
    }

    const batters = PLAYERS.filter((p) => p.stats?.[selectedFormat]?.runs > 0)
      .sort((a, b) => b.stats[selectedFormat].runs - a.stats[selectedFormat].runs)
      .slice(0, 12);

    const bowlers = PLAYERS.filter((p) => p.stats?.[selectedFormat]?.wickets > 0)
      .sort((a, b) => b.stats[selectedFormat].wickets - a.stats[selectedFormat].wickets)
      .slice(0, 12);

    return { topBatters: batters, topBowlers: bowlers };
  }, [selectedFormat]);

  return (
    <div className="container main-content">
      <div className="section-header">
        <div>
          <h1 className="section-title">Cricket Formats &amp; Statistical Leaderboards</h1>
          <p className="section-desc">
            Inspect format regulations, playing conditions, and top performers across Test, ODI, T20I,
            and First-Class / Franchise T20 cricket.
          </p>
        </div>

        <div className="pill-tabs">
          {FORMAT_DETAILS.map((fmt) => (
            <button
              key={fmt.id}
              type="button"
              className={`pill-tab ${selectedFormat === fmt.id ? 'active' : ''}`}
              onClick={() => setSelectedFormat(fmt.id)}
            >
              {fmt.badge}
            </button>
          ))}
        </div>
      </div>

      {/* Format Encyclopedia Card */}
      {formatMeta && (
        <div className="surface-card" style={{ padding: 24, marginBottom: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
            <div>
              <span className="badge badge-era">Inaugural Year: {formatMeta.inauguralYear}</span>
              <h2 className="font-display" style={{ margin: '8px 0 4px', fontSize: '1.65rem' }}>
                <BookOpen size={20} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--accent-emerald)' }} />
                {formatMeta.name}
              </h2>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="badge badge-format">Overs: {formatMeta.oversLimit}</span>
              <span className="badge badge-format">Ball: {formatMeta.ballColor}</span>
            </div>
          </div>

          <p style={{ margin: '0 0 18px', fontSize: '0.96rem', color: 'var(--text-secondary)', maxWidth: 920 }}>
            {formatMeta.overview}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
            <div className="info-box">
              <div className="info-box-label" style={{ marginBottom: 8 }}>Key Format Laws &amp; Structure</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {formatMeta.keyRules.map((rule) => (
                  <div key={rule} style={{ display: 'flex', gap: 8, fontSize: '0.86rem' }}>
                    <CheckCircle2 size={16} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-box">
              <div className="info-box-label" style={{ marginBottom: 8 }}>All-Time Format Benchmarks</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.88rem' }}>
                <div>
                  <strong>Hallmark Batting Average:</strong>{' '}
                  <span className="font-mono" style={{ color: 'var(--accent-emerald)' }}>
                    {formatMeta.benchMarks.greatBatAvg}
                  </span>
                </div>
                <div>
                  <strong>Hallmark Bowling Average:</strong>{' '}
                  <span className="font-mono" style={{ color: 'var(--accent-gold)' }}>
                    {formatMeta.benchMarks.greatBowlAvg}
                  </span>
                </div>
                <div>
                  <strong>Elite Career Milestone:</strong> {formatMeta.benchMarks.eliteMilestone}
                </div>
                <div>
                  <strong>Traditional Attire:</strong> {formatMeta.clothing}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Format Batting & Bowling Leaderboards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: 22 }}>
        <div>
          <h3 className="font-display" style={{ margin: '0 0 12px', fontSize: '1.3rem' }}>
            Top Run-Scorers — {formatMeta?.badge}
          </h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Player</th>
                  <th style={{ textAlign: 'right' }}>Mat</th>
                  <th style={{ textAlign: 'right' }}>Runs</th>
                  <th style={{ textAlign: 'right' }}>HS</th>
                  <th style={{ textAlign: 'right' }}>Avg</th>
                  <th style={{ textAlign: 'right' }}>100s</th>
                </tr>
              </thead>
              <tbody>
                {topBatters.map((p, idx) => {
                  const s = p.stats[selectedFormat];
                  const c = COUNTRIES[p.country];
                  return (
                    <tr key={p.id} className="clickable-row" onClick={() => onSelectPlayer(p)}>
                      <td className="font-mono" style={{ color: 'var(--text-muted)' }}>
                        {idx + 1}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <PlayerAvatar player={p} size={34} borderRadius={8} showJersey={false} />
                          <div>
                            <div style={{ fontWeight: 700 }}>{p.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              {c?.flag} {c?.name}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="num-cell">{s.matches}</td>
                      <td className="num-cell" style={{ color: 'var(--accent-emerald)' }}>
                        {s.runs.toLocaleString()}
                      </td>
                      <td className="num-cell">{s.hs}</td>
                      <td className="num-cell">{s.avg != null ? s.avg.toFixed(2) : '—'}</td>
                      <td className="num-cell">{s.hundreds}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="font-display" style={{ margin: '0 0 12px', fontSize: '1.3rem' }}>
            Top Wicket-Takers — {formatMeta?.badge}
          </h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Player</th>
                  <th style={{ textAlign: 'right' }}>Mat</th>
                  <th style={{ textAlign: 'right' }}>Wkts</th>
                  <th style={{ textAlign: 'right' }}>BBI</th>
                  <th style={{ textAlign: 'right' }}>Avg</th>
                  <th style={{ textAlign: 'right' }}>5W</th>
                </tr>
              </thead>
              <tbody>
                {topBowlers.map((p, idx) => {
                  const s = p.stats[selectedFormat];
                  const c = COUNTRIES[p.country];
                  return (
                    <tr key={p.id} className="clickable-row" onClick={() => onSelectPlayer(p)}>
                      <td className="font-mono" style={{ color: 'var(--text-muted)' }}>
                        {idx + 1}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <PlayerAvatar player={p} size={34} borderRadius={8} showJersey={false} />
                          <div>
                            <div style={{ fontWeight: 700 }}>{p.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              {c?.flag} {c?.name}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="num-cell">{s.matches}</td>
                      <td className="num-cell" style={{ color: 'var(--accent-gold)' }}>
                        {s.wickets}
                      </td>
                      <td className="num-cell">{s.bbi || '—'}</td>
                      <td className="num-cell">{s.bowlAvg != null ? s.bowlAvg.toFixed(2) : '—'}</td>
                      <td className="num-cell">{s.fiveW ?? '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
