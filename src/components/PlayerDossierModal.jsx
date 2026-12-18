import React, { useEffect, useState } from 'react';
import { Award, Calendar, GitCompare, MapPin, Shield, Star, Trophy, X } from 'lucide-react';
import { COUNTRIES, ERAS } from '../data/countries.js';
import { getInitials, getPlayerMilestoneBadges, getPlayerTotals } from '../data/players.js';

function FormatStatsSection({ title, stat }) {
  if (!stat) {
    return (
      <div
        className="surface-card"
        style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}
      >
        Did not play official matches in {title}.
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h4 style={{ margin: '0 0 10px', fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
          Batting & Fielding — {title}
        </h4>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Mat</th>
                <th>Inn</th>
                <th>NO</th>
                <th>Runs</th>
                <th>HS</th>
                <th>Avg</th>
                <th>SR</th>
                <th>100s</th>
                <th>50s</th>
                <th>4s</th>
                <th>6s</th>
                <th>Ct</th>
                <th>St</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.matches}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.innings}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.notOuts}</td>
                <td className="num-cell" style={{ textAlign: 'left', color: 'var(--accent-emerald)' }}>
                  {stat.runs.toLocaleString()}
                </td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.hs}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>
                  {stat.avg != null ? stat.avg.toFixed(2) : '—'}
                </td>
                <td className="num-cell" style={{ textAlign: 'left' }}>
                  {stat.sr != null ? stat.sr.toFixed(2) : '—'}
                </td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.hundreds}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.fifties}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.fours}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.sixes}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.catches}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.stumpings}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h4 style={{ margin: '0 0 10px', fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
          Bowling — {title}
        </h4>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Mat</th>
                <th>Wickets</th>
                <th>BBI</th>
                <th>BBM</th>
                <th>Bowl Avg</th>
                <th>Economy</th>
                <th>Bowl SR</th>
                <th>5W</th>
                <th>10W</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.matches}</td>
                <td className="num-cell" style={{ textAlign: 'left', color: 'var(--accent-emerald)' }}>
                  {stat.wickets}
                </td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.bbi || '—'}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.bbm || '—'}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>
                  {stat.bowlAvg != null ? stat.bowlAvg.toFixed(2) : '—'}
                </td>
                <td className="num-cell" style={{ textAlign: 'left' }}>
                  {stat.econ != null ? stat.econ.toFixed(2) : '—'}
                </td>
                <td className="num-cell" style={{ textAlign: 'left' }}>
                  {stat.bowlSr != null ? stat.bowlSr.toFixed(1) : '—'}
                </td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.fiveW}</td>
                <td className="num-cell" style={{ textAlign: 'left' }}>{stat.tenW}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function PlayerDossierModal({ player, onClose, onComparePlayer }) {
  const [formatTab, setFormatTab] = useState('summary');

  useEffect(() => {
    setFormatTab('summary');
  }, [player?.id]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!player) return null;

  const country = COUNTRIES[player.country] || {
    name: player.country,
    flag: '🏏',
    color: '#1b5eb8',
    accent: '#d4a63f',
  };
  const eraObj = ERAS.find((e) => e.id === player.era);
  const totals = getPlayerTotals(player);
  const milestoneBadges = getPlayerMilestoneBadges(player);

  const tabs = [
    { id: 'summary', label: 'All Formats Summary' },
    { id: 'test', label: 'Test', disabled: !player.stats?.test },
    { id: 'odi', label: 'ODI', disabled: !player.stats?.odi },
    { id: 't20i', label: 'T20I', disabled: !player.stats?.t20i },
    { id: 'domestic', label: player.stats?.domestic?.label || 'Domestic / T20', disabled: !player.stats?.domestic },
  ];

  const maxRun = Math.max(
    player.stats?.test?.runs || 0,
    player.stats?.odi?.runs || 0,
    player.stats?.t20i?.runs || 0,
    1
  );

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`${player.name} complete profile`}
    >
      <div className="dossier-modal">
        <div className="dossier-hero">
          <div className="hero-pitch-strip" />
          <button className="dossier-close" onClick={onClose} type="button" aria-label="Close dossier">
            <X size={20} />
          </button>

          <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap', paddingRight: 44 }}>
            <div
              className="player-avatar"
              style={{
                width: 78,
                height: 78,
                fontSize: '1.65rem',
                background: `linear-gradient(135deg, ${country.color}, #07111e)`,
                borderColor: country.accent,
              }}
            >
              {getInitials(player.name)}
            </div>

            <div style={{ flex: 1, minWidth: 240 }}>
              <div className="badge-row" style={{ marginBottom: 8 }}>
                <span className={`badge ${player.status === 'Active' ? 'badge-active' : 'badge-retired'}`}>
                  {player.status}
                </span>
                <span className="badge badge-era">{eraObj ? eraObj.label : player.era}</span>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff' }}>
                  {player.category}’s International
                </span>
              </div>

              <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                {player.name}
              </h2>

              <div style={{ color: '#c8d5e6', fontSize: '0.94rem', marginTop: 4 }}>
                {country.flag} {country.name} · {player.role} · Career Span: <strong>{player.span}</strong>
                {player.jersey ? ` · Jersey #${player.jersey}` : ''}
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => onComparePlayer(player.id)}
            >
              <GitCompare size={16} />
              <span>Compare Player</span>
            </button>
          </div>
        </div>

        <div className="dossier-body">
          {/* Career Milestone Badges */}
          {milestoneBadges.length > 0 && (
            <div className="badge-row" style={{ marginBottom: 18 }}>
              {milestoneBadges.map((b) => (
                <span
                  key={b.label}
                  className={`badge ${
                    b.tone === 'gold'
                      ? 'badge-era'
                      : b.tone === 'crimson'
                        ? 'badge-crimson'
                        : 'badge-active'
                  }`}
                >
                  <span className="cricket-ball-dot" style={{ width: 10, height: 10 }} />
                  {b.label}
                </span>
              ))}
            </div>
          )}

          {/* Quick Totals Strip */}
          <div className="info-grid" style={{ marginBottom: 20 }}>
            <div className="info-box">
              <div className="info-box-label">Combined Intl Matches</div>
              <div className="info-box-val font-mono" style={{ fontSize: '1.3rem', color: 'var(--accent-emerald)' }}>
                {totals.matches.toLocaleString()}
              </div>
            </div>
            <div className="info-box">
              <div className="info-box-label">Combined Intl Runs</div>
              <div className="info-box-val font-mono" style={{ fontSize: '1.3rem', color: 'var(--accent-emerald)' }}>
                {totals.runs.toLocaleString()}
              </div>
            </div>
            <div className="info-box">
              <div className="info-box-label">Intl Centuries / 50s</div>
              <div className="info-box-val font-mono" style={{ fontSize: '1.3rem' }}>
                {totals.hundreds} / {totals.fifties}
              </div>
            </div>
            <div className="info-box">
              <div className="info-box-label">Combined Intl Wickets</div>
              <div className="info-box-val font-mono" style={{ fontSize: '1.3rem', color: 'var(--accent-gold)' }}>
                {totals.wickets.toLocaleString()}
              </div>
            </div>
            <div className="info-box">
              <div className="info-box-label">Catches / Stumpings</div>
              <div className="info-box-val font-mono" style={{ fontSize: '1.3rem' }}>
                {totals.catches} / {totals.stumpings}
              </div>
            </div>
          </div>

          {/* Biographical Metadata */}
          <div className="info-grid">
            <div className="info-box">
              <div className="info-box-label">Full Name</div>
              <div className="info-box-val">{player.fullName}</div>
            </div>
            <div className="info-box">
              <div className="info-box-label">
                <Calendar size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Born{player.died ? ' / Died' : ''}
              </div>
              <div className="info-box-val" style={{ fontSize: '0.84rem' }}>
                {player.born}
                {player.died ? ` — Died: ${player.died}` : ''}
              </div>
            </div>
            <div className="info-box">
              <div className="info-box-label">Batting & Bowling Style</div>
              <div className="info-box-val" style={{ fontSize: '0.85rem' }}>
                Bat: {player.battingStyle}
                <br />
                Bowl: {player.bowlingStyle}
              </div>
            </div>
            <div className="info-box">
              <div className="info-box-label">Nicknames</div>
              <div className="info-box-val" style={{ fontSize: '0.85rem' }}>
                {player.nicknames?.join(', ') || '—'}
              </div>
            </div>
          </div>

          {/* Bio & Teams */}
          <div className="surface-card" style={{ padding: 18, marginBottom: 24, background: 'var(--bg-page)' }}>
            <p style={{ margin: '0 0 10px', fontSize: '0.96rem', lineHeight: 1.65 }}>{player.bio}</p>
            <p style={{ margin: '0 0 12px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <strong>Playing Style:</strong> {player.playingStyle}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: '0.82rem' }}>
              <Shield size={14} color="var(--accent-emerald)" />
              <strong>Major Teams:</strong>
              {player.teams.map((t) => (
                <span key={t} className="badge badge-format">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Format Stats Tabs */}
          <div style={{ marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <h3 className="font-display" style={{ margin: 0, fontSize: '1.3rem' }}>
              Format-by-Format Complete Statistics
            </h3>
            <div className="pill-tabs">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  disabled={t.disabled}
                  onClick={() => setFormatTab(t.id)}
                  className={`pill-tab ${formatTab === t.id ? 'active' : ''}`}
                  style={t.disabled ? { opacity: 0.4, cursor: 'not-allowed' } : undefined}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {formatTab === 'summary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Format</th>
                      <th style={{ textAlign: 'right' }}>Mat</th>
                      <th style={{ textAlign: 'right' }}>Inn</th>
                      <th style={{ textAlign: 'right' }}>Runs</th>
                      <th style={{ textAlign: 'right' }}>HS</th>
                      <th style={{ textAlign: 'right' }}>Bat Avg</th>
                      <th style={{ textAlign: 'right' }}>Bat SR</th>
                      <th style={{ textAlign: 'right' }}>100/50</th>
                      <th style={{ textAlign: 'right' }}>Wkts</th>
                      <th style={{ textAlign: 'right' }}>BBI</th>
                      <th style={{ textAlign: 'right' }}>Bowl Avg</th>
                      <th style={{ textAlign: 'right' }}>Econ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {['test', 'odi', 't20i'].map((fmt) => {
                      const s = player.stats?.[fmt];
                      if (!s) return null;
                      return (
                        <tr
                          key={fmt}
                          className="clickable-row"
                          onClick={() => setFormatTab(fmt)}
                          title={`Click to view full ${fmt.toUpperCase()} breakdown`}
                        >
                          <td style={{ fontWeight: 700 }}>{fmt.toUpperCase()}</td>
                          <td className="num-cell">{s.matches}</td>
                          <td className="num-cell">{s.innings}</td>
                          <td className="num-cell" style={{ color: 'var(--accent-emerald)' }}>
                            {s.runs.toLocaleString()}
                          </td>
                          <td className="num-cell">{s.hs}</td>
                          <td className="num-cell">{s.avg != null ? s.avg.toFixed(2) : '—'}</td>
                          <td className="num-cell">{s.sr != null ? s.sr.toFixed(2) : '—'}</td>
                          <td className="num-cell">
                            {s.hundreds}/{s.fifties}
                          </td>
                          <td className="num-cell" style={{ color: 'var(--accent-gold)' }}>
                            {s.wickets}
                          </td>
                          <td className="num-cell">{s.bbi || '—'}</td>
                          <td className="num-cell">{s.bowlAvg != null ? s.bowlAvg.toFixed(2) : '—'}</td>
                          <td className="num-cell">{s.econ != null ? s.econ.toFixed(2) : '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Run Distribution Bars */}
              <div className="surface-card" style={{ padding: 16, background: 'var(--bg-page)' }}>
                <div className="field-label" style={{ marginBottom: 10 }}>
                  International Runs Distribution Across Formats
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { key: 'test', label: 'Test Cricket', color: '#136f47' },
                    { key: 'odi', label: 'ODI Cricket', color: '#1b5eb8' },
                    { key: 't20i', label: 'T20I Cricket', color: '#b88b2e' },
                  ].map((item) => {
                    const s = player.stats?.[item.key];
                    const val = s ? s.runs : 0;
                    const pct = Math.round((val / maxRun) * 100);
                    return (
                      <div key={item.key} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 80px', gap: 12, alignItems: 'center' }}>
                        <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>{item.label}</span>
                        <div className="compare-bar-track">
                          <div className="compare-bar-fill" style={{ width: `${pct}%`, background: item.color }} />
                        </div>
                        <span className="font-mono" style={{ fontSize: '0.84rem', textAlign: 'right' }}>
                          {s ? val.toLocaleString() : 'N/A'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {formatTab === 'test' && <FormatStatsSection title="Test Cricket" stat={player.stats?.test} />}
          {formatTab === 'odi' && <FormatStatsSection title="One Day Internationals (ODI)" stat={player.stats?.odi} />}
          {formatTab === 't20i' && <FormatStatsSection title="Twenty20 Internationals (T20I)" stat={player.stats?.t20i} />}

          {formatTab === 'domestic' && player.stats?.domestic && (
            <div className="surface-card" style={{ padding: 20, background: 'var(--bg-page)' }}>
              <h4 style={{ margin: '0 0 12px' }}>{player.stats.domestic.label}</h4>
              <div className="info-grid" style={{ marginBottom: 12 }}>
                <div className="info-box">
                  <div className="info-box-label">Matches</div>
                  <div className="info-box-val font-mono">{player.stats.domestic.matches}</div>
                </div>
                <div className="info-box">
                  <div className="info-box-label">Runs (HS)</div>
                  <div className="info-box-val font-mono">
                    {player.stats.domestic.runs.toLocaleString()} ({player.stats.domestic.hs})
                  </div>
                </div>
                <div className="info-box">
                  <div className="info-box-label">Bat Avg / 100s</div>
                  <div className="info-box-val font-mono">
                    {player.stats.domestic.avg != null ? player.stats.domestic.avg.toFixed(2) : '—'} /{' '}
                    {player.stats.domestic.hundreds}
                  </div>
                </div>
                <div className="info-box">
                  <div className="info-box-label">Wickets (BBI)</div>
                  <div className="info-box-val font-mono">
                    {player.stats.domestic.wickets} ({player.stats.domestic.bbi})
                  </div>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {player.stats.domestic.notes}
              </p>
            </div>
          )}

          {/* Honors, Records & Signature Moments */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
              marginTop: 26,
            }}
          >
            <div className="surface-card" style={{ padding: 18 }}>
              <h4 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Trophy size={16} color="var(--accent-gold)" /> World Records Held
              </h4>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.87rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {player.recordsHeld.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="surface-card" style={{ padding: 18 }}>
              <h4 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Award size={16} color="var(--accent-emerald)" /> Major Honors & Titles
              </h4>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.87rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {player.honors.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="surface-card" style={{ padding: 18 }}>
              <h4 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Star size={16} color="var(--accent-crimson)" /> Signature Moments
              </h4>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.87rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {player.signatureMoments.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
