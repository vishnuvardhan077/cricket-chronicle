import React, { useState } from 'react';
import { COUNTRIES } from '../data/countries.js';
import { getInitials } from '../data/players.js';
import { PLAYER_PHOTOS } from '../data/playerPhotos.js';

export default function PlayerAvatar({
  player,
  size = 56,
  borderRadius = 14,
  showJersey = true,
}) {
  const [imgError, setImgError] = useState(false);

  const country = COUNTRIES[player.country] || {
    color: '#1b5eb8',
    accent: '#d4a63f',
  };

  const photoUrl = PLAYER_PHOTOS[player.id];
  const hasPhoto = Boolean(photoUrl) && !imgError;

  return (
    <div
      className="player-avatar"
      style={{
        width: size,
        height: size,
        borderRadius,
        overflow: 'hidden',
        padding: 0,
        position: 'relative',
        background: `linear-gradient(135deg, ${country.color}, #07111e)`,
        borderColor: country.accent,
        fontSize: size >= 70 ? '1.6rem' : size <= 40 ? '0.82rem' : '1.1rem',
      }}
    >
      {hasPhoto ? (
        <img
          src={photoUrl}
          alt={player.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            display: 'block',
          }}
        />
      ) : (
        <>
          <span>{getInitials(player.name)}</span>
          {showJersey && player.jersey && player.jersey !== 'Pre-jersey era' && size >= 48 && (
            <span style={{ fontSize: '0.6rem', opacity: 0.85, fontFamily: 'var(--font-mono)' }}>
              #{player.jersey.split('/')[0].trim()}
            </span>
          )}
        </>
      )}
    </div>
  );
}
