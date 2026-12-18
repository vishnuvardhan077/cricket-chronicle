import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  GitCompare,
  History,
  Shield,
  Shuffle,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Pavilion', icon: Compass },
  { id: 'players', label: 'Players', icon: Users },
  { id: 'formats', label: 'Formats', icon: BookOpen },
  { id: 'records', label: 'Records', icon: Trophy },
  { id: 'compare', label: 'Compare', icon: GitCompare },
  { id: 'dream-xi', label: 'Dream XI', icon: Shield },
  { id: 'quiz', label: 'Quiz', icon: Zap },
  { id: 'timeline', label: 'Eras', icon: History },
];

const CRICKET_THEMES = [
  { id: 'test-day', label: 'Test Day' },
  { id: 'pink-night', label: 'Pink Ball' },
  { id: 't20-lights', label: 'T20 Lights' },
];

export default function Navbar({ activeTab, onNavigate, theme, onSelectTheme, onRandomPlayer }) {
  return (
    <header className="top-nav">
      <div className="container top-nav-inner">
        <button className="brand" onClick={() => onNavigate('overview')} type="button">
          <div className="brand-crest">
            <Award size={22} />
          </div>
          <div>
            <div className="brand-title">Cricket Chronicle</div>
            <div className="brand-sub">Lord’s Turf · All Eras · World Records</div>
          </div>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`nav-btn ${activeTab === id ? 'active' : ''}`}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="random-btn"
            onClick={onRandomPlayer}
            title="Open a random cricket player's complete dossier"
          >
            <Shuffle size={14} />
            <span>Random Legend</span>
          </button>

          <div className="theme-switcher" role="group" aria-label="Cricket stadium theme">
            {CRICKET_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`theme-pill ${theme === t.id ? 'active' : ''}`}
                onClick={() => onSelectTheme(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
