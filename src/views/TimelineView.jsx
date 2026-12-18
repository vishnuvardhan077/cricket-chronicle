import React from 'react';
import { CheckCircle2, History } from 'lucide-react';
import { COUNTRIES, ERAS } from '../data/countries.js';
import { PLAYERS } from '../data/players.js';
import PlayerAvatar from '../components/PlayerAvatar.jsx';

export default function TimelineView({ onSelectPlayer }) {
  return (
    <div className="container main-content">
      <div className="section-header">
        <div>
          <h1 className="section-title">Eras of Cricket History (1877–2026)</h1>
          <p className="section-desc">
            From uncovered Victorian Test grounds to colored-clothing World Cups and modern multi-format
            superstars—explore the defining icons and milestones of every era.
          </p>
        </div>
      </div>

      <div className="timeline-list">
        {ERAS.map((era) => {
          const eraPlayers = PLAYERS.filter((p) => p.era === era.id);
          return (
            <section key={era.id} className="timeline-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
                <span className="badge badge-era">
                  <History size={13} /> {era.range}
                </span>
                <span className="badge badge-format">{eraPlayers.length} Profiles in Vault</span>
              </div>

              <h2 className="font-display" style={{ margin: '0 0 6px', fontSize: '1.55rem' }}>
                {era.label}
              </h2>
              <p style={{ margin: '0 0 14px', fontSize: '0.96rem', color: 'var(--text-secondary)' }}>
                {era.description}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: 18,
                  marginTop: 14,
                }}
              >
                <div className="info-box">
                  <div className="info-box-label" style={{ marginBottom: 8 }}>Defining Historical Milestones</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {era.keyMilestones.map((m) => (
                      <div key={m} style={{ display: 'flex', gap: 8, fontSize: '0.84rem' }}>
                        <CheckCircle2 size={15} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="info-box">
                  <div className="info-box-label" style={{ marginBottom: 8 }}>
                    Icons of the {era.short} Era (Click to View Dossier)
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {eraPlayers.map((p) => {
                      const c = COUNTRIES[p.country];
                      return (
                        <button
                          key={p.id}
                          type="button"
                          className="btn-secondary"
                          style={{ padding: '5px 10px', fontSize: '0.81rem' }}
                          onClick={() => onSelectPlayer(p)}
                        >
                          <PlayerAvatar player={p} size={24} borderRadius={999} showJersey={false} />
                          <span>{c?.flag}</span>
                          <span>{p.name}</span>
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                            ({p.debutYear})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
