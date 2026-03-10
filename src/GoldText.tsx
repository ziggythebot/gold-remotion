import React from 'react';
import { AbsoluteFill } from 'remotion';

export const GoldText: React.FC = () => {
  return (
    <AbsoluteFill style={{
      backgroundColor: 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <h1 style={{
        fontSize: '240px',
        margin: 0,
        background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #C0C0C0 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontWeight: 900,
        letterSpacing: '0.1em',
        textShadow: '0 10px 40px rgba(255, 215, 0, 0.4)'
      }}>
        GOLD
      </h1>
    </AbsoluteFill>
  );
};
