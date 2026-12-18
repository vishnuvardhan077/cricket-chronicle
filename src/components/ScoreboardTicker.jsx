import React from 'react';
import { PLAYERS } from '../data/players.js';

const TICKER_HIGHLIGHTS = [
  { label: 'MS DHONI: 3 ICC White-Ball Trophies · 195 Intl Stumpings · 17,266 Intl Runs', playerId: 'ms-dhoni' },
  { label: 'BRADMAN: 99.94 Test Avg (52 Tests)', playerId: 'don-bradman' },
  { label: 'TENDULKAR: 34,357 Intl Runs · 100 Centuries', playerId: 'sachin-tendulkar' },
  { label: 'MURALITHARAN: 800 Test Wkts · 1,347 Intl Wkts', playerId: 'muttiah-muralitharan' },
  { label: 'KOHLI: 51 ODI Centuries · 765 WC 2023 Runs', playerId: 'virat-kohli' },
  { label: 'LARA: 400* Test HS · 501* First-Class HS', playerId: 'brian-lara' },
  { label: 'ROHIT: 264 ODI HS · 637+ Intl Sixes', playerId: 'rohit-sharma' },
  { label: 'BUMRAH: 19.40 Test Bowl Avg · 4.17 T20WC Econ', playerId: 'jasprit-bumrah' },
  { label: 'PERRY: 213* Test HS · 1,000+ Runs & 100+ Wkts T20I', playerId: 'ellyse-perry' },
  { label: 'ANDERSON: 704 Test Wkts (Fast Bowler Record)', playerId: 'james-anderson' },
  { label: 'DE VILLIERS: 31-Ball Fastest ODI 100', playerId: 'ab-de-villiers' },
];

export default function ScoreboardTicker({ onSelectPlayer }) {
  const doubled = [...TICKER_HIGHLIGHTS, ...TICKER_HIGHLIGHTS];

  return (
    <div className="scoreboard-ticker" role="region" aria-label="All-time cricket records ticker">
      <div className="container ticker-inner">
        <span className="ticker-tag">Scoreboard</span>
        <div className="ticker-track-wrap">
          <div className="ticker-track">
            {doubled.map((item, idx) => {
              const player = PLAYERS.find((p) => p.id === item.playerId);
              return (
                <button
                  key={`${item.playerId}-${idx}`}
                  type="button"
                  className="ticker-item"
                  onClick={() => player && onSelectPlayer(player)}
                  title="Click to open player dossier"
                >
                  <span className="cricket-ball-dot" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
