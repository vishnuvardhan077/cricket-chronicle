import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import PlayerDossierModal from './components/PlayerDossierModal.jsx';
import CompareView from './views/CompareView.jsx';
import FormatsView from './views/FormatsView.jsx';
import OverviewView from './views/OverviewView.jsx';
import PlayersDirectoryView from './views/PlayersDirectoryView.jsx';
import RecordsView from './views/RecordsView.jsx';
import TimelineView from './views/TimelineView.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [theme, setTheme] = useState('light');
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
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      />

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
          <div>
            <strong style={{ color: '#f8f6f0' }}>Cricket Chronicle</strong> — Complete Players,
            Formats &amp; All-Time Records Archive (1877–2026)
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
