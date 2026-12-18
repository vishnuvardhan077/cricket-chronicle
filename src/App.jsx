import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import PlayerDossierModal from './components/PlayerDossierModal.jsx';
import ScoreboardTicker from './components/ScoreboardTicker.jsx';
import { PLAYERS } from './data/players.js';
import CompareView from './views/CompareView.jsx';
import CricketQuizView from './views/CricketQuizView.jsx';
import DreamXIView from './views/DreamXIView.jsx';
import FormatsView from './views/FormatsView.jsx';
import OverviewView from './views/OverviewView.jsx';
import PlayersDirectoryView from './views/PlayersDirectoryView.jsx';
import RecordsView from './views/RecordsView.jsx';
import TimelineView from './views/TimelineView.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [theme, setTheme] = useState('test-day');
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [directorySearch, setDirectorySearch] = useState('');
  const [compareIds, setCompareIds] = useState(['sachin-tendulkar', 'virat-kohli', 'don-bradman']);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchPlayers = (query) => {
    setDirectorySearch(query);
    setActiveTab('players');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRandomPlayer = () => {
    const pool = selectedPlayer
      ? PLAYERS.filter((p) => p.id !== selectedPlayer.id)
      : PLAYERS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) setSelectedPlayer(pick);
  };

  const handleComparePlayer = (playerId) => {
    setCompareIds((prev) => {
      const rest = prev.filter((id) => id !== playerId);
      return [playerId, ...rest].slice(0, 3);
    });
    setSelectedPlayer(null);
    setActiveTab('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onNavigate={handleNavigate}
        theme={theme}
        onSelectTheme={setTheme}
        onRandomPlayer={handleRandomPlayer}
      />

      <ScoreboardTicker onSelectPlayer={setSelectedPlayer} />

      <main style={{ flex: 1 }}>
        {activeTab === 'overview' && (
          <OverviewView
            onSelectPlayer={setSelectedPlayer}
            onNavigate={handleNavigate}
            onSearchPlayers={handleSearchPlayers}
          />
        )}

        {activeTab === 'players' && (
          <PlayersDirectoryView
            key={directorySearch}
            initialSearch={directorySearch}
            onSelectPlayer={setSelectedPlayer}
          />
        )}

        {activeTab === 'formats' && <FormatsView onSelectPlayer={setSelectedPlayer} />}

        {activeTab === 'records' && <RecordsView onSelectPlayer={setSelectedPlayer} />}

        {activeTab === 'compare' && (
          <CompareView
            key={compareIds.join(',')}
            initialPlayerIds={compareIds}
            onSelectPlayer={setSelectedPlayer}
          />
        )}

        {activeTab === 'dream-xi' && <DreamXIView onSelectPlayer={setSelectedPlayer} />}

        {activeTab === 'quiz' && <CricketQuizView onSelectPlayer={setSelectedPlayer} />}

        {activeTab === 'timeline' && <TimelineView onSelectPlayer={setSelectedPlayer} />}
      </main>

      <footer className="footer">
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="cricket-ball-dot" />
            <span>
              <strong style={{ color: '#f8f6f0' }}>Cricket Chronicle</strong> — Complete Players,
              Formats, Dream XI, Quiz &amp; All-Time Records (1877–2026)
            </span>
          </div>
          <div>Men’s &amp; Women’s International · Test · ODI · T20I · First-Class &amp; IPL/WPL</div>
        </div>
      </footer>

      {selectedPlayer && (
        <PlayerDossierModal
          player={selectedPlayer}
          onClose={() => setSelectedPlayer(null)}
          onComparePlayer={handleComparePlayer}
        />
      )}
    </div>
  );
}
