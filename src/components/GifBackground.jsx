import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// GIFs estables
const gifs = [
  'https://media.tenor.com/images/84a20b852932c0d23c1033008ea5e3a2/tenor.gif', // Rosa
  'https://media.tenor.com/images/3aae0c7f2178ff06859c227443833dfb/tenor.gif', // Destellos
  'https://media.tenor.com/images/05698b63e8d2495d8583486c4765d787/tenor.gif', // Corazón
  'https://media.tenor.com/images/31818d6e98ba09c31408104e76831d10/tenor.gif', // Flores
];

export default function GifBackground() {
  // Generar elementos flotantes (flores y corazones giratorios)
  const floatingElements = useMemo(() => {
    return [...Array(45)].map((_, i) => ({
      id: i,
      emoji: ['🌸', '🌹', '💖', '✨', '💗', '🎀'][i % 6],
      size: Math.random() * 20 + 20,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 10,
      duration: Math.random() * 15 + 15,
      rotateDir: i % 2 === 0 ? 360 : -360,
    }));
  }, []);

  return (
    <div style={{ 
      position: 'fixed', 
      width: '100vw', 
      height: '100vh', 
      top: 0, 
      left: 0, 
      zIndex: 0, 
      pointerEvents: 'none',
      overflow: 'hidden'
    }}>
      {/* GIFs fijos decorativos */}
      {gifs.map((gif, idx) => (
        <img
          key={idx}
          src={gif}
          alt=""
          style={{
            position: 'absolute',
            top: `${5 + (idx % 2) * 60}%`,
            left: `${idx < 2 ? '5%' : '75%'}`,
            width: '150px',
            opacity: 0.15,
            filter: 'hue-rotate(280deg)',
            animation: `float${idx} ${10 + idx * 2}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Corazones y Flores que cruzan la pantalla girando */}
      {floatingElements.map((el) => (
        <motion.div
          key={el.id}
          style={{
            position: 'absolute',
            fontSize: el.size,
            left: el.left,
            top: '-50px',
            opacity: 0.3,
            filter: 'blur(1px)',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, (Math.random() - 0.5) * 200],
            rotate: [0, el.rotateDir],
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: "linear"
          }}
        >
          {el.emoji}
        </motion.div>
      ))}

      <style>{`
        @keyframes float0 { 0% { transform: translateY(0); } 50% { transform: translateY(-20px); } 100% { transform: translateY(0); } }
        @keyframes float1 { 0% { transform: translateY(0); } 50% { transform: translateY(-30px); } 100% { transform: translateY(0); } }
        @keyframes float2 { 0% { transform: translateY(0); } 50% { transform: translateY(-25px); } 100% { transform: translateY(0); } }
        @keyframes float3 { 0% { transform: translateY(0); } 50% { transform: translateY(-15px); } 100% { transform: translateY(0); } }
      `}</style>
    </div>
  );
}
