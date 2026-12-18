import React, { useMemo, useState } from 'react';
import { Award, Search, Trophy } from 'lucide-react';
import { PLAYERS } from '../data/players.js';
import { ALL_TIME_RECORDS, TEAM_RECORDS } from '../data/records.js';

const FORMAT_TABS = [
  'All',
  'All Formats',
  'Test',
  'ODI',
  'T20I',
  'World Cups & ICC',
  "Women's Cricket",
];

const DISCIPLINES = ['All', 'Batting', 'Bowling', 'All-Round', 'Fielding', 'Leadership'];

export default function RecordsView({ onSelectPlayer }) {
  const [formatFilter, setFormatFilter] = useState('All');
  const [disciplineFilter, setDisciplineFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_TIME_RECORDS.filter((r) => {
      if (formatFilter !== 'All' && r.format !== formatFilter) return false;
      if (disciplineFilter !== 'All' && r.category !== disciplineFilter) return false;
      if (q) {
        const hay = `${r.title} ${r.holder} ${r.value} ${r.context} ${r.runnerUp}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [formatFilter, disciplineFilter, query]);

  return (
    <div className="container main-content">
      <div className="section-header">
        <div>
          <h1 className="section-title">All-Time Cricket Records Vault</h1>
          <p className="section-desc">
            Every monumental batting, bowling, fielding, World Cup, and Women’s cricket world record.
            Click any linked record holder to inspect their full dossier.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-panel">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div className="pill-tabs">
              {FORMAT_TABS.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  className={`pill-tab ${formatFilter === fmt ? 'active' : ''}`}
                  onClick={() => setFormatFilter(fmt)}
                >
                  {fmt}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: 250, flex: '0 1 320px' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 11,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                type="text"
                className="input-control"
                style={{ paddingLeft: 34 }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search records or holders..."
              />
            </div>
          </div>

          <div className="pill-tabs">
            <span className="field-label" style={{ marginRight: 6 }}>Discipline:</span>
            {DISCIPLINES.map((d) => (
              <button
                key={d}
                type="button"
                className={`pill-tab ${disciplineFilter === d ? 'active' : ''}`}
                onClick={() => setDisciplineFilter(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Individual Records Cards */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ marginBottom: 14, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Showing <strong>{filteredRecords.length}</strong> of {ALL_TIME_RECORDS.length} individual records
        </div>
        <div className="records-grid">
          {filteredRecords.map((rec) => {
            const linked = rec.playerId ? PLAYERS.find((p) => p.id === rec.playerId) : null;
            return (
              <div key={rec.id} className="record-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span className="badge badge-format">{rec.format}</span>
                  <span className="badge badge-era">{rec.category}</span>
                </div>

                <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{rec.title}</div>
                <div className="record-value">{rec.value}</div>

                <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  <Trophy size={14} style={{ verticalAlign: 'middle', marginRight: 6, color: 'var(--accent-gold)' }} />
                  {linked ? (
                    <button
                      type="button"
                      onClick={() => onSelectPlayer(linked)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        color: 'var(--accent-emerald)',
                        fontWeight: 700,
                        cursor: 'pointer',
                        textDecoration: 'underline',
                        fontSize: 'inherit',
                      }}
                    >
                      {rec.holder}
                    </button>
                  ) : (
                    rec.holder
                  )}
                </div>

                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  {rec.context}
                </p>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <strong>Next Best:</strong> {rec.runnerUp}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team & Match Milestone Records */}
      <section>
        <div className="section-header" style={{ marginBottom: 14 }}>
          <div>
            <h2 className="section-title" style={{ fontSize: '1.45rem' }}>
              <Award size={20} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--accent-gold)' }} />
              Historic Team &amp; Tournament Records
            </h2>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Format</th>
                <th>Record</th>
                <th>Mark</th>
                <th>Team / Match</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {TEAM_RECORDS.map((t) => (
                <tr key={t.record + t.format}>
                  <td>
                    <span className="badge badge-format">{t.format}</span>
                  </td>
                  <td style={{ fontWeight: 700 }}>{t.record}</td>
                  <td className="num-cell" style={{ textAlign: 'left', color: 'var(--accent-emerald)', fontSize: '1rem' }}>
                    {t.value}
                  </td>
                  <td style={{ fontWeight: 600 }}>{t.team}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>{t.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
