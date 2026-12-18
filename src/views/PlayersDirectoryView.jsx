import React, { useMemo, useState } from 'react';
import { LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import { COUNTRIES, ERAS } from '../data/countries.js';
import { getPlayerTotals, PLAYERS } from '../data/players.js';
import PlayerAvatar from '../components/PlayerAvatar.jsx';
import PlayerCard from '../components/PlayerCard.jsx';

export default function PlayersDirectoryView({
  initialSearch = '',
  onSelectPlayer,
}) {
  const [search, setSearch] = useState(initialSearch);
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [eraFilter, setEraFilter] = useState('ALL');
  const [formatFilter, setFormatFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');

  const filteredPlayers = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PLAYERS.filter((p) => {
      if (countryFilter !== 'ALL' && p.country !== countryFilter) return false;
      if (eraFilter !== 'ALL' && p.era !== eraFilter) return false;
      if (statusFilter !== 'ALL' && p.status !== statusFilter) return false;
      if (categoryFilter !== 'ALL' && p.category !== categoryFilter) return false;
      if (formatFilter !== 'ALL' && !p.stats?.[formatFilter]) return false;

      if (roleFilter !== 'ALL') {
        const r = p.role.toLowerCase();
        if (roleFilter === 'batsman' && !r.includes('batsman')) return false;
        if (roleFilter === 'bowler' && !r.includes('bowler')) return false;
        if (roleFilter === 'allrounder' && !r.includes('all-rounder')) return false;
        if (roleFilter === 'keeper' && !r.includes('wicketkeeper')) return false;
      }

      if (q) {
        const hay = [
          p.name,
          p.fullName,
          COUNTRIES[p.country]?.name || p.country,
          p.role,
          ...(p.nicknames || []),
          ...(p.teams || []),
          ...(p.recordsHeld || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.id === 'ms-dhoni') return -1;
        if (b.id === 'ms-dhoni') return 1;
        return getPlayerTotals(b).runs - getPlayerTotals(a).runs;
      }
      const ta = getPlayerTotals(a);
      const tb = getPlayerTotals(b);
      if (sortBy === 'runs') return tb.runs - ta.runs;
      if (sortBy === 'wickets') return tb.wickets - ta.wickets;
      if (sortBy === 'hundreds') return tb.hundreds - ta.hundreds;
      if (sortBy === 'matches') return tb.matches - ta.matches;
      if (sortBy === 'debutAsc') return a.debutYear - b.debutYear;
      if (sortBy === 'debutDesc') return b.debutYear - a.debutYear;
      return a.name.localeCompare(b.name);
    });
  }, [search, countryFilter, eraFilter, formatFilter, statusFilter, categoryFilter, roleFilter, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setCountryFilter('ALL');
    setEraFilter('ALL');
    setFormatFilter('ALL');
    setStatusFilter('ALL');
    setCategoryFilter('ALL');
    setRoleFilter('ALL');
    setSortBy('featured');
  };

  return (
    <div className="container main-content">
      <div className="section-header">
        <div>
          <h1 className="section-title">All Cricket Players Directory</h1>
          <p className="section-desc">
            Search &amp; filter {PLAYERS.length} old &amp; new cricket icons across Men’s, Women’s,
            Test, ODI, T20I, and Franchise cricket.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button
            type="button"
            className={`pill-tab ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            Cards
          </button>
          <button
            type="button"
            className={`pill-tab ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            <List size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            Full Stats Table
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-panel">
        <div className="filter-grid">
          <div className="field-group">
            <label className="field-label" htmlFor="player-search">
              Search Name / Team / Nickname / Record
            </label>
            <div style={{ position: 'relative' }}>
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
                id="player-search"
                type="text"
                className="input-control"
                style={{ paddingLeft: 34 }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="e.g. Bradman, Kohli, RCB, Yorker..."
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="filter-country">Country</label>
            <select
              id="filter-country"
              className="select-control"
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
            >
              <option value="ALL">All Countries</option>
              {Object.values(COUNTRIES).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="filter-era">Era (Old &amp; New)</label>
            <select
              id="filter-era"
              className="select-control"
              value={eraFilter}
              onChange={(e) => setEraFilter(e.target.value)}
            >
              <option value="ALL">All Eras (1877–2026)</option>
              {ERAS.map((era) => (
                <option key={era.id} value={era.id}>
                  {era.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="filter-format">Format Played</label>
            <select
              id="filter-format"
              className="select-control"
              value={formatFilter}
              onChange={(e) => setFormatFilter(e.target.value)}
            >
              <option value="ALL">All Formats</option>
              <option value="test">Test Cricket</option>
              <option value="odi">ODI Cricket</option>
              <option value="t20i">T20I Cricket</option>
              <option value="domestic">First-Class / IPL</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="filter-role">Role</label>
            <select
              id="filter-role"
              className="select-control"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="ALL">All Roles</option>
              <option value="batsman">Batsman</option>
              <option value="bowler">Bowler</option>
              <option value="allrounder">All-Rounder</option>
              <option value="keeper">Wicketkeeper</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="filter-sort">Sort By</label>
            <select
              id="filter-sort"
              className="select-control"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured (MS Dhoni #1)</option>
              <option value="runs">Most Intl Runs</option>
              <option value="wickets">Most Intl Wickets</option>
              <option value="hundreds">Most Centuries</option>
              <option value="matches">Most Intl Matches</option>
              <option value="debutAsc">Oldest Debut First</option>
              <option value="debutDesc">Newest Debut First</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </div>
        </div>

        <div
          style={{
            marginTop: 14,
            paddingTop: 14,
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div className="pill-tabs">
            {[
              { id: 'ALL', label: 'All Status' },
              { id: 'Active', label: 'Active Players' },
              { id: 'Retired', label: 'Retired Legends' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                className={`pill-tab ${statusFilter === s.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(s.id)}
              >
                {s.label}
              </button>
            ))}

            <span style={{ color: 'var(--border-strong)' }}>|</span>

            {[
              { id: 'ALL', label: 'Men & Women' },
              { id: 'Men', label: "Men's" },
              { id: 'Women', label: "Women's" },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                className={`pill-tab ${categoryFilter === c.id ? 'active' : ''}`}
                onClick={() => setCategoryFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Showing <strong>{filteredPlayers.length}</strong> of {PLAYERS.length} players
            </span>
            <button type="button" className="btn-secondary" onClick={resetFilters}>
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredPlayers.length === 0 ? (
        <div className="surface-card" style={{ padding: 48, textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 8px' }}>No matching players found</h3>
          <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)' }}>
            Try adjusting your search query or resetting the format/era filters.
          </p>
          <button type="button" className="btn-primary" onClick={resetFilters}>
            Reset All Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="players-grid">
          {filteredPlayers.map((p) => (
            <PlayerCard key={p.id} player={p} onSelect={onSelectPlayer} />
          ))}
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Player</th>
                <th>Country</th>
                <th>Span</th>
                <th>Status</th>
                <th>Role</th>
                <th style={{ textAlign: 'right' }}>Intl Mat</th>
                <th style={{ textAlign: 'right' }}>Intl Runs</th>
                <th style={{ textAlign: 'right' }}>100s / 50s</th>
                <th style={{ textAlign: 'right' }}>Intl Wkts</th>
                <th style={{ textAlign: 'right' }}>Test Avg</th>
                <th style={{ textAlign: 'right' }}>ODI Avg</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlayers.map((p) => {
                const c = COUNTRIES[p.country];
                const tot = getPlayerTotals(p);
                return (
                  <tr
                    key={p.id}
                    className="clickable-row"
                    onClick={() => onSelectPlayer(p)}
                  >
                    <td style={{ fontWeight: 700 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <PlayerAvatar player={p} size={34} borderRadius={8} showJersey={false} />
                        <span>{p.name}</span>
                      </div>
                    </td>
                    <td>
                      {c?.flag} {c?.name || p.country}
                    </td>
                    <td className="font-mono" style={{ fontSize: '0.8rem' }}>
                      {p.span.split('·')[0].trim()}
                    </td>
                    <td>
                      <span className={`badge ${p.status === 'Active' ? 'badge-active' : 'badge-retired'}`}>
                        {p.status}
                      </span>
                    </td>
                    <td>{p.role}</td>
                    <td className="num-cell">{tot.matches}</td>
                    <td className="num-cell" style={{ color: 'var(--accent-emerald)' }}>
                      {tot.runs.toLocaleString()}
                    </td>
                    <td className="num-cell">
                      {tot.hundreds}/{tot.fifties}
                    </td>
                    <td className="num-cell" style={{ color: 'var(--accent-gold)' }}>
                      {tot.wickets}
                    </td>
                    <td className="num-cell">
                      {p.stats?.test?.avg != null ? p.stats.test.avg.toFixed(2) : '—'}
                    </td>
                    <td className="num-cell">
                      {p.stats?.odi?.avg != null ? p.stats.odi.avg.toFixed(2) : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
