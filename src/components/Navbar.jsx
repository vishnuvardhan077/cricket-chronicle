import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  GitCompare,
  History,
  Moon,
  Sun,
  Trophy,
  Users,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: Compass },
  { id: 'players', label: 'All Players', icon: Users },
  { id: 'formats', label: 'Formats', icon: BookOpen },
  { id: 'records', label: 'All-Time Records', icon: Trophy },
  { id: 'compare', label: 'Compare', icon: GitCompare },
  { id: 'timeline', label: 'Eras Timeline', icon: History },
];

export default function Navbar({ activeTab, onNavigate, theme, onToggleTheme }) {
  return (
    <header className="top-nav">
      <div className="container top-nav-inner">
        <button className="brand" onClick={() => onNavigate('overview')} type="button">
          <div className="brand-crest">
            <Award size={22} />
          </div>
          <div>
            <div className="brand-title">Cricket Chronicle</div>
            <div className="brand-sub">Players · Formats · All-Time Records</div>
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
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={theme === 'light' ? 'Switch to Floodlight Dark mode' : 'Switch to Pavilion Light mode'}
            aria-label="Toggle color theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
