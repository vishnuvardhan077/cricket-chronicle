import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Crown, RotateCcw, Shield, Sparkles, Trash2 } from 'lucide-react';
import { COUNTRIES } from '../data/countries.js';
import { getInitials, getPlayerTotals, PLAYERS } from '../data/players.js';
import { DREAM_XI_PRESETS } from '../data/quizData.js';

export default function DreamXIView({ onSelectPlayer }) {
  const [format, setFormat] = useState('test');
  const [lineupName, setLineupName] = useState('All-Time World Test XI');
  const [playerIds, setPlayerIds] = useState(DREAM_XI_PRESETS[0].playerIds);
  const [captainId, setCaptainId] = useState(DREAM_XI_PRESETS[0].captainId);
  const [keeperId, setKeeperId] = useState(DREAM_XI_PRESETS[0].keeperId);
  const [pickerPlayerId, setPickerPlayerId] = useState(PLAYERS[0].id);

  const selectedPlayers = useMemo(
    () => playerIds.map((id) => PLAYERS.find((p) => p.id === id)).filter(Boolean),
    [playerIds]
  );

  const availablePlayers = useMemo(
    () => PLAYERS.filter((p) => !playerIds.includes(p.id)),
    [playerIds]
  );

  const loadPreset = (preset) => {
    setLineupName(preset.name);
    setFormat(preset.format);
    setPlayerIds(preset.playerIds);
    setCaptainId(preset.captainId);
    setKeeperId(preset.keeperId);
  };

  const addPlayer = () => {
    if (playerIds.length >= 11) return;
    const candidate = availablePlayers.find((p) => p.id === pickerPlayerId) || availablePlayers[0];
    if (!candidate) return;
    setPlayerIds((prev) => [...prev, candidate.id]);
    const remaining = availablePlayers.filter((p) => p.id !== candidate.id);
    if (remaining[0]) setPickerPlayerId(remaining[0].id);
  };

  const removeAt = (idx) => {
    const removed = playerIds[idx];
    setPlayerIds((prev) => prev.filter((_, i) => i !== idx));
    if (captainId === removed) setCaptainId('');
    if (keeperId === removed) setKeeperId('');
  };

  const moveSlot = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= playerIds.length) return;
    setPlayerIds((prev) => {
      const copy = [...prev];
      const temp = copy[idx];
      copy[idx] = copy[target];
      copy[target] = temp;
      return copy;
    });
  };

  const totals = useMemo(() => {
    let runs = 0;
    let wickets = 0;
    let hundreds = 0;
    let batters = 0;
    let allRounders = 0;
    let bowlers = 0;
    let keepers = 0;

    selectedPlayers.forEach((p) => {
      if (format === 'combined') {
        const t = getPlayerTotals(p);
        runs += t.runs;
        wickets += t.wickets;
        hundreds += t.hundreds;
      } else {
        const s = p.stats?.[format];
        if (s) {
          runs += s.runs || 0;
          wickets += s.wickets || 0;
          hundreds += s.hundreds || 0;
        }
      }

      const r = p.role.toLowerCase();
      if (r.includes('wicketkeeper')) keepers += 1;
      else if (r.includes('all-rounder')) allRounders += 1;
      else if (r.includes('bowler')) bowlers += 1;
      else batters += 1;
    });

    return { runs, wickets, hundreds, batters, allRounders, bowlers, keepers };
  }, [selectedPlayers, format]);

  return (
    <div className="container main-content">
      <div className="section-header">
        <div>
          <h1 className="section-title">Dream All-Time Playing XI Builder</h1>
          <p className="section-desc">
            Draft your ultimate 11-player cricket squad from any era—set your batting order (1–11),
            name your Captain &amp; Wicketkeeper, and inspect combined format firepower.
          </p>
        </div>

        <div className="pill-tabs">
          {[
            { id: 'test', label: 'Test XI' },
            { id: 'odi', label: 'ODI XI' },
            { id: 't20i', label: 'T20I XI' },
            { id: 'combined', label: 'Combined Career' },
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

      {/* Presets & Squad Controls */}
      <div className="filter-panel">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="field-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Sparkles size={13} color="var(--accent-gold)" /> Load Preset XI:
            </span>
            {DREAM_XI_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="pill-tab"
                onClick={() => loadPreset(preset)}
              >
                {preset.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setPlayerIds([]);
              setCaptainId('');
              setKeeperId('');
              setLineupName('My Custom Cricket XI');
            }}
          >
            <RotateCcw size={14} />
            <span>Clear XI</span>
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.6fr auto',
            gap: 12,
            alignItems: 'end',
          }}
        >
          <div className="field-group">
            <label className="field-label" htmlFor="xi-name">Squad Name</label>
            <input
              id="xi-name"
              type="text"
              className="input-control"
              value={lineupName}
              onChange={(e) => setLineupName(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="xi-picker">
              Draft Player ({playerIds.length}/11 Selected)
            </label>
            <select
              id="xi-picker"
              className="select-control"
              value={pickerPlayerId}
              onChange={(e) => setPickerPlayerId(e.target.value)}
              disabled={playerIds.length >= 11}
            >
              {availablePlayers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {COUNTRIES[p.country]?.name} ({p.role})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="btn-primary"
            disabled={playerIds.length >= 11 || availablePlayers.length === 0}
            onClick={addPlayer}
            style={playerIds.length >= 11 ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
          >
            + Add to XI
          </button>
        </div>
      </div>

      {/* Main Split: Cricket Oval Lineup + Squad Stats */}
      <div className="dream-xi-grid">
        <div className="cricket-oval-board">
          <div className="oval-pitch-center">
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              22-Yard Official Match Sheet · {format.toUpperCase()}
            </div>
            <h2 className="font-display" style={{ margin: '2px 0 0', fontSize: '1.45rem' }}>
              {lineupName || 'My Dream XI'}
            </h2>
          </div>

          {selectedPlayers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '42px 16px', color: '#e6f3ec' }}>
              Your playing XI is empty. Draft players above or load a World XI preset!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {selectedPlayers.map((p, idx) => {
                const c = COUNTRIES[p.country];
                const isCap = captainId === p.id;
                const isWk = keeperId === p.id;
                const statLine =
                  format === 'combined'
                    ? `${getPlayerTotals(p).runs.toLocaleString()} runs · ${getPlayerTotals(p).wickets} wkts`
                    : p.stats?.[format]
                      ? `${p.stats[format].runs.toLocaleString()} runs · ${p.stats[format].wickets} wkts`
                      : `No ${format.toUpperCase()} matches`;

                return (
                  <div key={p.id} className="xi-slot-card">
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer', flex: 1, minWidth: 0 }}
                      onClick={() => onSelectPlayer(p)}
                    >
                      <span
                        className="font-mono"
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          background: '#eab84b',
                          color: '#0b1912',
                          display: 'grid',
                          placeItems: 'center',
                          fontWeight: 800,
                          fontSize: '0.8rem',
                          flexShrink: 0,
                        }}
                      >
                        {idx + 1}
                      </span>

                      <div
                        className="player-avatar"
                        style={{
                          width: 38,
                          height: 38,
                          fontSize: '0.82rem',
                          borderRadius: 10,
                          background: `linear-gradient(135deg, ${c?.color || '#1b5eb8'}, #07111e)`,
                        }}
                      >
                        {getInitials(p.name)}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <span>
                            {c?.flag} {p.name}
                          </span>
                          {isCap && (
                            <span className="badge" style={{ background: '#eab84b', color: '#0b1912', fontSize: '0.66rem' }}>
                              (C)
                            </span>
                          )}
                          {isWk && (
                            <span className="badge" style={{ background: '#9e1b26', color: '#ffffff', fontSize: '0.66rem' }}>
                              (WK)
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: '#cde0d4' }}>
                          {p.role} · <span className="font-mono">{statLine}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                      <button
                        type="button"
                        onClick={() => setCaptainId(isCap ? '' : p.id)}
                        title="Assign Captain"
                        style={{
                          padding: '4px 7px',
                          borderRadius: 6,
                          border: '1px solid rgba(255,255,255,0.25)',
                          background: isCap ? '#eab84b' : 'rgba(255,255,255,0.08)',
                          color: isCap ? '#0b1912' : '#fff',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        C
                      </button>
                      <button
                        type="button"
                        onClick={() => setKeeperId(isWk ? '' : p.id)}
                        title="Assign Wicketkeeper"
                        style={{
                          padding: '4px 7px',
                          borderRadius: 6,
                          border: '1px solid rgba(255,255,255,0.25)',
                          background: isWk ? '#9e1b26' : 'rgba(255,255,255,0.08)',
                          color: '#fff',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        WK
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSlot(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move up"
                        style={{
                          padding: 4,
                          background: 'transparent',
                          border: 'none',
                          color: idx === 0 ? 'rgba(255,255,255,0.25)' : '#fff',
                          cursor: idx === 0 ? 'default' : 'pointer',
                        }}
                      >
                        <ArrowUp size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSlot(idx, 1)}
                        disabled={idx === selectedPlayers.length - 1}
                        aria-label="Move down"
                        style={{
                          padding: 4,
                          background: 'transparent',
                          border: 'none',
                          color: idx === selectedPlayers.length - 1 ? 'rgba(255,255,255,0.25)' : '#fff',
                          cursor: idx === selectedPlayers.length - 1 ? 'default' : 'pointer',
                        }}
                      >
                        <ArrowDown size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeAt(idx)}
                        aria-label="Remove player"
                        style={{
                          padding: 4,
                          background: 'transparent',
                          border: 'none',
                          color: '#ff9ca5',
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Squad Analytics Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="surface-card" style={{ padding: 20 }}>
            <h3 className="font-display" style={{ margin: '0 0 14px', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Shield size={18} color="var(--accent-emerald)" />
              Squad Match Scorecard
            </h3>

            <div className="info-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 14 }}>
              <div className="info-box">
                <div className="info-box-label">XI Combined Runs</div>
                <div className="info-box-val font-mono" style={{ fontSize: '1.3rem', color: 'var(--accent-emerald)' }}>
                  {totals.runs.toLocaleString()}
                </div>
              </div>
              <div className="info-box">
                <div className="info-box-label">XI Combined Wickets</div>
                <div className="info-box-val font-mono" style={{ fontSize: '1.3rem', color: 'var(--accent-gold)' }}>
                  {totals.wickets.toLocaleString()}
                </div>
              </div>
              <div className="info-box">
                <div className="info-box-label">Total Centuries</div>
                <div className="info-box-val font-mono" style={{ fontSize: '1.25rem' }}>
                  {totals.hundreds}
                </div>
              </div>
              <div className="info-box">
                <div className="info-box-label">Players Drafted</div>
                <div className="info-box-val font-mono" style={{ fontSize: '1.25rem' }}>
                  {selectedPlayers.length} / 11
                </div>
              </div>
            </div>

            <div className="info-box" style={{ marginBottom: 14 }}>
              <div className="info-box-label" style={{ marginBottom: 8 }}>Playing XI Balance</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: '0.84rem' }}>
                <div>Specialist Batters: <strong>{totals.batters}</strong></div>
                <div>All-Rounders: <strong>{totals.allRounders}</strong></div>
                <div>Specialist Bowlers: <strong>{totals.bowlers}</strong></div>
                <div>Wicketkeepers: <strong>{totals.keepers}</strong></div>
              </div>
            </div>

            <div className="info-box">
              <div className="info-box-label" style={{ marginBottom: 6 }}>Leadership Roles</div>
              <div style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: 5 }}>
                <div>
                  <Crown size={14} color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  <strong>Captain:</strong>{' '}
                  {PLAYERS.find((p) => p.id === captainId)?.name || 'Not assigned'}
                </div>
                <div>
                  <span className="cricket-ball-dot" style={{ width: 11, height: 11, marginRight: 6 }} />
                  <strong>Keeper:</strong>{' '}
                  {PLAYERS.find((p) => p.id === keeperId)?.name || 'Not assigned'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
