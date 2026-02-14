import React from 'react';
import { LockProvider } from '../contexts/LockContext.jsx';
import { Chest } from './Chest/Chest';
import { FullscreenButton } from './FullscreenButton';
import GifBackground from './GifBackground';

export const LoginPage = () => {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <FullscreenButton />
      <GifBackground />
      {/* Fondo suave de rosas como fondo principal único */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: 'url("https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?q=80&w=2000&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.45,
        zIndex: -1
      }} />

      <LockProvider unlockDate="05082023">
        <Chest />
      </LockProvider>
    </div>
  );
};
