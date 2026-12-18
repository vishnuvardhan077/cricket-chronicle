import React, { useState } from 'react';
import { ArrowRight, BookOpen, GitCompare, History, Search, Shield, Trophy, Users, Zap } from 'lucide-react';
import { ERAS, FORMAT_DETAILS } from '../data/countries.js';
import { PLAYERS } from '../data/players.js';
import { ALL_TIME_RECORDS } from '../data/records.js';
import PlayerCard from '../components/PlayerCard.jsx';

export default function OverviewView({ onSelectPlayer, onNavigate, onSearchPlayers }) {
  const [heroQuery, setHeroQuery] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    onSearchPlayers(heroQuery);
  };

  const featuredIds = [
    'don-bradman',
    'sachin-tendulkar',
    'virat-kohli',
    'muttiah-muralitharan',
    'jasprit-bumrah',
    'ellyse-perry',
  ];
  const featuredPlayers = featuredIds
    .map((id) => PLAYERS.find((p) => p.id === id))
    .filter(Boolean);

  const spotlightRecords = ALL_TIME_RECORDS.slice(0, 6);

  const activeCount = PLAYERS.filter((p) => p.status === 'Active').length;
  const retiredCount = PLAYERS.filter((p) => p.status === 'Retired').length;

  return (
    <div>
      {/* Editorial Hero */}
      <section className="hero-banner">
        <div className="hero-pitch-strip" />
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <Trophy size={14} /> Complete Cricket Encyclopedia · 1877–2026
            </div>
            <h1 className="hero-title">
              Every Era. Every Format. Every All-Time Cricket Record.
            </h1>
            <p className="hero-subtitle">
              Explore complete career dossiers, format-by-format statistics (Test, ODI, T20I &amp;
              First-Class/IPL), and all-time world records spanning classic pioneers, golden-era
              icons, modern masters, and today’s rising stars.
            </p>

            <form className="hero-search-row" onSubmit={handleHeroSearch}>
              <div className="hero-search-box">
                <Search size={18} color="#d4a63f" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search Bradman, Tendulkar, Kohli, Bumrah, Perry, 400*..."
                  aria-label="Search cricket players or records"
                />
              </div>
              <button type="submit" className="btn-primary">
                <span>Search Vault</span>
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

          <div className="hero-metrics">
            <div className="hero-metric-card">
              <div className="hero-metric-val">{PLAYERS.length}</div>
              <div className="hero-metric-label">
                Complete Player Dossiers ({activeCount} Active · {retiredCount} Legends)
              </div>
            </div>
            <div className="hero-metric-card">
              <div className="hero-metric-val">{ALL_TIME_RECORDS.length}+</div>
              <div className="hero-metric-label">
                All-Time Batting, Bowling &amp; ICC World Records
              </div>
            </div>
            <div className="hero-metric-card">
              <div className="hero-metric-val">4</div>
              <div className="hero-metric-label">
                Full Format Breakdowns (Test · ODI · T20I · FC/T20)
              </div>
            </div>
            <div className="hero-metric-card">
              <div className="hero-metric-val">149 yrs</div>
              <div className="hero-metric-label">
                Cricket History Covered (1877 First Test – 2026)
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container main-content">
        {/* Quick Navigation Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14,
            marginBottom: 40,
          }}
        >
          {[
            {
              tab: 'players',
              icon: Users,
              title: 'All Players Directory',
              desc: 'Filter old & new players by country, era, role, and format.',
            },
            {
              tab: 'formats',
              icon: BookOpen,
              title: 'Format Explorer',
              desc: 'Rules, specs & top performers in Test, ODI, T20I & Leagues.',
            },
            {
              tab: 'records',
              icon: Trophy,
              title: 'All-Time Records Vault',
              desc: 'Highest scores, most runs, wickets, averages & World Cups.',
            },
            {
              tab: 'compare',
              icon: GitCompare,
              title: 'Cross-Era Comparator',
              desc: 'Compare any 2 or 3 players side-by-side across all formats.',
            },
            {
              tab: 'dream-xi',
              icon: Shield,
              title: 'Dream XI Builder',
              desc: 'Draft your ultimate 1–11 Playing XI on the stadium pitch.',
            },
            {
              tab: 'quiz',
              icon: Zap,
              title: 'Cricket Quiz Arena',
              desc: 'Hit boundaries & sixes in a 12-ball all-time trivia match.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                type="button"
                onClick={() => onNavigate(item.tab)}
                className="surface-card"
                style={{
                  padding: 18,
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <Icon size={20} color="var(--accent-emerald)" />
                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{item.desc}</div>
              </button>
            );
          })}
        </div>

        {/* Featured Icons Across Eras */}
        <section style={{ marginBottom: 44 }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">Hall of Fame &amp; Modern Spotlight</h2>
              <p className="section-desc">
                Click any player to open their complete career dossier, format tables, and world records.
              </p>
            </div>
            <button type="button" className="btn-secondary" onClick={() => onNavigate('players')}>
              <span>Browse All {PLAYERS.length} Players</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="players-grid">
            {featuredPlayers.map((p) => (
              <PlayerCard key={p.id} player={p} onSelect={onSelectPlayer} />
            ))}
          </div>
        </section>

        {/* Format Pillars */}
        <section style={{ marginBottom: 44 }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">All Cricket Formats Covered</h2>
              <p className="section-desc">
                From five-day red-ball Tests to 20-over T20 fireworks and domestic/franchise leagues.
              </p>
            </div>
            <button type="button" className="btn-secondary" onClick={() => onNavigate('formats')}>
              <span>Explore Format Leaderboards</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
            }}
          >
            {FORMAT_DETAILS.map((fmt) => (
              <div key={fmt.id} className="record-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-era">Est. {fmt.inauguralYear}</span>
                  <span className="badge badge-format">{fmt.badge}</span>
                </div>
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.2rem' }}>
                  {fmt.name}
                </h3>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {fmt.overview}
                </p>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 'auto' }}>
                  <strong>Elite Benchmark:</strong> {fmt.benchMarks.eliteMilestone}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Highlight All-Time Records */}
        <section style={{ marginBottom: 44 }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">Crown Jewels of the Record Book</h2>
              <p className="section-desc">
                Iconic world records across Test, ODI, T20I, and combined international cricket.
              </p>
            </div>
            <button type="button" className="btn-secondary" onClick={() => onNavigate('records')}>
              <span>View Full Record Vault</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="records-grid">
            {spotlightRecords.map((rec) => {
              const linkedPlayer = rec.playerId
                ? PLAYERS.find((p) => p.id === rec.playerId)
                : null;
              return (
                <div key={rec.id} className="record-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span className="badge badge-format">{rec.format}</span>
                    <span className="badge badge-era">{rec.category}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{rec.title}</div>
                  <div className="record-value">{rec.value}</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                    {linkedPlayer ? (
                      <button
                        type="button"
                        onClick={() => onSelectPlayer(linkedPlayer)}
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
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {rec.context}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Eras Banner */}
        <section className="surface-card" style={{ padding: 24 }}>
          <div className="section-header" style={{ marginBottom: 14 }}>
            <div>
              <h2 className="section-title">149 Years of Cricket Eras</h2>
              <p className="section-desc">
                Trace how cricket evolved from uncovered 1877 Test pitches to modern T20I &amp; WTC battles.
              </p>
            </div>
            <button type="button" className="btn-secondary" onClick={() => onNavigate('timeline')}>
              <History size={15} />
              <span>Open Eras Timeline</span>
            </button>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12,
            }}
          >
            {ERAS.map((era) => (
              <div key={era.id} className="info-box">
                <div className="info-box-label">{era.range}</div>
                <div className="info-box-val" style={{ marginBottom: 4 }}>
                  {era.short}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{era.tagline}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
