import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styles from './MemoryTour.module.css';

const memories = [
  {
    type: 'welcome',
    title: 'Bienvenida a una pequeña historia que preparé de nosotros',
    emoji: '🐈🕺✨',
    gif: 'https://media.giphy.com/media/ozPaoquAeaMskUxhjM/giphy.gif'
  },
  {
    type: 'image',
    src: '/media/nosotrosfelicescomonovios.jpeg',
    date: 'Nuestra Felicidad',
    text: 'Lo más lindo que me ha pasado eres tú.'
  },
  {
    type: 'image',
    src: '/media/fotitodenosotrosfelicesellasentadaencimamio.jpeg',
    date: 'Momentos Juntos',
    text: 'Amo estar así contigo.'
  },
  {
    type: 'image',
    src: '/media/ellaconfriosacandosefotoalespejo.jpeg',
    date: 'Tu Estilo',
    text: 'Incluso con frío te ves hermosa.'
  },
  {
    type: 'image',
    src: '/media/ellasacandolalenguita.jpeg',
    date: 'Tu Lado Divertido',
    text: 'Esa lengüita que me encanta.'
  },
  {
    type: 'image',
    src: '/media/ellasaliendoasubrigadademedicina.jpeg',
    date: 'Tu Vocación',
    text: 'Orgulloso de verte cumplir tus sueños.'
  },
  {
    type: 'image',
    src: '/media/ellaenelhospital.jpeg',
    date: 'Nuestra Doctora',
    text: 'La doctora más bella del mundo.'
  },
  {
    type: 'video',
    src: '/media/ellausandoequipoquesunchaeldedoparamedirnoseque.mp4',
    date: 'Aprendiendo Juntos',
    text: 'Siempre me sorprendes con lo que haces.'
  },
  {
    type: 'image',
    src: '/media/ellaysugrupitodeamigas.jpeg',
    date: 'Tus Amistades',
    text: 'Compartiendo momentos con quienes quieres.'
  },
  {
    type: 'image',
    src: '/media/ellaysujitoconbarbijo.jpeg',
    date: 'Protegiéndote',
    text: 'Incluso con barbijo, tus ojos lo dicen todo.'
  },
  {
    type: 'image',
    src: '/media/miicondeparejasdeduoenmobilelegends.jpeg',
    date: 'Nuestras Partidas',
    text: 'Mi dúo favorito en la vida y en el juego.'
  },
  {
    type: 'image',
    src: '/media/suicondeparejasdeduoenmobilelegends.jpeg',
    date: 'Equipo Perfecto',
    text: 'No hay mejores aliados que nosotros.'
  },
  {
    type: 'video',
    src: '/media/youngatofelizdehaberseenamoradodeti.mp4',
    date: 'Para Siempre',
    text: 'Soy el gato más feliz por haberme enamorado de ti. ❤️'
  }
];

const babyMemories = [
  {
    type: 'welcome-baby',
    title: 'Nuestra Mayor Bendición',
    emoji: '🦖👣🍼',
    text: 'Lo más hermoso que hemos construido juntos.'
  },
  {
    type: 'image',
    src: '/media/radiografiadenuestrobebe.jpeg',
    date: 'La Primera Vez que te Vimos',
    text: 'Ese momento cambió nuestras vidas para siempre.'
  },
  {
    type: 'image',
    src: '/media/mibebeenlapanza.jpeg',
    date: 'Llevándote conmigo',
    text: 'La conexión más pura que existe.'
  },
  {
    type: 'image',
    src: '/media/nuestrobebecomoloextraño.jpeg',
    date: 'Siempre con Nosotros',
    text: 'Nuestro angelito que siempre cuidaremos.'
  },
  {
    type: 'video',
    src: '/media/teamodondeseaqueestes.mp4',
    date: 'Amor Sin Fronteras',
    text: 'Te amo donde sea que estés, siempre estarás en mi corazón.'
  },
  {
    type: 'video',
    src: '/media/yollorandoconcadadetallequedesarrolleenesteproyecto.mp4',
    date: 'Con Amor Infinito',
    text: 'Cada detalle de esto lo hice pensando en nosotros y en nuestro angelito. ❤️😢'
  },
  {
    type: 'welcome-baby',
    title: 'Perdóname...',
    emoji: '❤️',
    text: 'Perdóname si a veces parezco malo o si esto fue muy difícil... Solo quería que supieras cuánto te amo y cuánto significas todo esto para mí.'
  },
  {
    type: 'valentine-finale',
    text: 'Feliz día de San Valentín mi amor... Perdón por todo lo malo y gracias por estar conmigo en mis peores y mejores momentos. Te amo infinito. ❤️🌹',
    sticker: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGt0dzJnenpzaTNrYWYyaHRjYm93aWF4MnkwZW42NGlhd2s3OXpjeSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/H6Yv2GsSjBSnArRtfa/giphy.gif'
  }
];

export const MemoryTour = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSecretUnlocked, setIsSecretUnlocked] = useState(false);
  const [showPasswordGate, setShowPasswordGate] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  
  const audioRef = React.useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // El audio se manejará a través del elemento JSX y su ref
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Cambiar música cuando se desbloquea el secreto
  useEffect(() => {
    if (isSecretUnlocked && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "/media/fantasmas.mp3";
      audioRef.current.load();
      if (hasStarted) {
        audioRef.current.play().catch(e => console.error("Secret music playback failed:", e));
      }
    }
  }, [isSecretUnlocked, hasStarted]);

  // Manejar pausa de música para videos específicos
  useEffect(() => {
    if (!audioRef.current) return;
    
    const currentSrc = currentMemories[currentIndex].src;
    const isCatVideo = currentSrc === '/media/youngatofelizdehaberseenamoradodeti.mp4';
    
    if (isCatVideo) {
      audioRef.current.pause();
    } else if (hasStarted && !isMuted) {
      audioRef.current.play().catch(() => {});
    }
  }, [currentIndex, isSecretUnlocked, hasStarted, isMuted]);

  const currentMemories = isSecretUnlocked ? babyMemories : memories;

  const handleStart = () => {
    setHasStarted(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.error("Playback failed:", e));
      audioRef.current.muted = isMuted;
    }
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (audioRef.current) {
      audioRef.current.muted = newMuted;
    }
  };

  const handleNext = () => {
    if (!hasStarted) {
      handleStart();
      return;
    }
    if (currentIndex < currentMemories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else if (!isSecretUnlocked) {
      setShowPasswordGate(true);
    } else {
      navigate('/home');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password.toLowerCase() === 'dinoraw') {
      setShowPasswordGate(false);
      setShowConfirmModal(true);
      setPassword('');
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  const handleConfirmAccess = () => {
    setIsSecretUnlocked(true);
    setShowConfirmModal(false);
    setCurrentIndex(0);
    // La música se cambiará automáticamente por el useEffect
  };

  return (
    <div className={`${styles.tourContainer} ${isSecretUnlocked ? styles.babyTheme : ''}`}>
      {/* Background Music Player (Hidden JSX Element) */}
      <audio
        ref={audioRef}
        src="/media/dieforyou.mp3"
        loop
        playsInline
      />

      {/* Music Toggle Button */}
      {hasStarted && (
        <motion.button
          className={styles.musicToggle}
          onClick={toggleMute}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isMuted ? '🔇' : '🎵'}
        </motion.button>
      )}

      {/* Start Overlay for Mobile Autoplay */}
      {!hasStarted && (
        <div className={styles.startOverlay}>
          <motion.div 
            className={styles.startCard}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <span style={{ fontSize: '3rem' }}>🎧</span>
            <h2>¿Lista para la música?</h2>
            <p>He preparado una canción especial para acompañar nuestra historia.</p>
            <motion.button
              onClick={handleStart}
              className={styles.startBtn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Iniciar Experiencia ✨
            </motion.button>
          </motion.div>
        </div>
      )}

      {/* Music Toggle Button */}
      <motion.button
        className={styles.musicToggle}
        onClick={() => setIsMuted(!isMuted)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isMuted ? '🔇' : '🎵'}
      </motion.button>

      {/* Progress Bar */}
      <div className={styles.progressBarWrapper}>
        {currentMemories.map((_, i) => (
          <div key={i} className={`${styles.progressItem} ${i <= currentIndex ? styles.progressActive : ''}`}>
            <div className={styles.progressFill} />
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {showConfirmModal ? (
          <motion.div
            key="confirm-modal"
            className={styles.slide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className={styles.confirmCard}>
              <div className={styles.stickerContainer}>
                <img 
                  src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExenhrcHl0a3QzdGV1Zzl2aXFhYml6aWEyaTFvaGJqdmdnZ2c2MWQ0dyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/W4RizlO6qZWQRYw9mb/giphy.gif" 
                  alt="Dino Crying"
                  className={styles.dinoSticker}
                />
              </div>
              <h3>Un pequeño mensaje...</h3>
              <p className={styles.emotionalText}>
                Mientras desarrollaba esta parte, la desarrollé llorando... 
                Son recuerdos que guardo con todo mi corazón.
              </p>
              <p className={styles.questionText}>¿Estás lista para ver esto conmigo?</p>
              
              <div className={styles.confirmButtons}>
                <motion.button 
                  onClick={handleConfirmAccess}
                  className={styles.btnYes}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sí, quiero ver 🌹
                </motion.button>
                <button 
                  onClick={() => navigate('/home')}
                  className={styles.btnNotYet}
                >
                  Aún no estoy lista
                </button>
              </div>
            </div>
          </motion.div>
        ) : showPasswordGate ? (
          <motion.div
            key="password-gate"
            className={styles.slide}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
          >
            <div className={styles.passwordCard}>
              <div className={styles.gateImageContainer}>
                <img src="/media/dinoraw.jpeg" alt="Dinoraw" className={styles.gateImage} />
              </div>
              <h2>¿Cómo se llama él?</h2>
              <p>Solo quienes conocen el secreto pueden entrar:</p>
              
              <form onSubmit={handlePasswordSubmit} className={styles.passwordForm}>
                <input
                  type="password"
                  placeholder="Contraseña mágica"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${styles.passwordInput} ${error ? styles.shake : ''}`}
                  autoFocus
                />
                <motion.button 
                  type="submit"
                  className={styles.dinoBtn}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  🦖 Abrir
                </motion.button>
              </form>
              
              <button 
                onClick={() => navigate('/home')}
                className={styles.skipBtn}
              >
                Volver al inicio
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={isSecretUnlocked ? `baby-${currentIndex}` : `main-${currentIndex}`}
            className={styles.slide}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {currentMemories[currentIndex].type === 'welcome' ? (
              <div style={{ textAlign: 'center' }}>
                <div className={styles.catGifContainer}>
                  <img src={currentMemories[currentIndex].gif} className={styles.catGif} alt="Cats dancing" />
                </div>
                <h1 className={styles.welcomeTitle}>{currentMemories[currentIndex].title}</h1>
                <span className={styles.welcomeHeart}>{currentMemories[currentIndex].emoji}</span>
                <p style={{ marginTop: '20px', opacity: 0.8 }}>Toca la derecha para empezar</p>
              </div>
            ) : currentMemories[currentIndex].type === 'welcome-baby' ? (
              <div style={{ textAlign: 'center' }}>
                <motion.div 
                  className={styles.babyIcon}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🍼
                </motion.div>
                <h1 className={styles.welcomeTitle} style={{ color: '#bae6fd' }}>{currentMemories[currentIndex].title}</h1>
                <span style={{ fontSize: '1.5rem', opacity: 0.9 }}>{currentMemories[currentIndex].emoji}</span>
                <p className={styles.babyWelcomeText}>{currentMemories[currentIndex].text}</p>
                <p style={{ marginTop: '20px', opacity: 0.6, fontSize: '0.9rem' }}>Pulsa para ver sus recuerdos...</p>
              </div>
            ) : currentMemories[currentIndex].type === 'valentine-finale' ? (
              <div className={styles.valentineCard}>
                <img 
                  src={currentMemories[currentIndex].sticker} 
                  alt="Valentine Bear" 
                  className={styles.valentineSticker} 
                />
                <h2 className={styles.valentineTitle}>¡Feliz San Valentín!</h2>
                <p className={styles.valentineText}>{currentMemories[currentIndex].text}</p>
                
                <div className={styles.finalButtons}>
                  <button onClick={() => navigate('/home')} className={styles.btnHome}>
                    🏠 Volver al Inicio
                  </button>
                  <button onClick={() => {
                    setIsSecretUnlocked(false);
                    setCurrentIndex(0);
                    setShowPasswordGate(false);
                  }} className={styles.btnRestartMain}>
                    📖 Volver a ver Historias
                  </button>
                  <button onClick={() => setCurrentIndex(0)} className={styles.btnRestartSecret}>
                    🦖 Volver a Sección Secreta
                  </button>
                  <a 
                    href="https://wa.me/59165944960?text=¡Me%20encantó%20mi%20regalo!%20Te%20amo%20mucho%20❤️🦖" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.btnWhatsapp}
                  >
                    💬 Mandarme un Mensaje
                  </a>
                </div>
              </div>
            ) : (
              <div className={styles.mediaContainer}>
                {currentMemories[currentIndex].type === 'image' ? (
                  <img src={currentMemories[currentIndex].src} className={styles.mediaContent} alt="Memory" />
                ) : (
                  <video 
                    src={currentMemories[currentIndex].src} 
                    className={styles.mediaContent} 
                    autoPlay 
                    loop 
                    muted={currentMemories[currentIndex].src !== '/media/youngatofelizdehaberseenamoradodeti.mp4'} 
                    playsInline 
                  />
                )}
                
                <div className={styles.storyCard}>
                  <span className={styles.storyDate}>{currentMemories[currentIndex].date}</span>
                  <p className={styles.storyText}>{currentMemories[currentIndex].text}</p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav Overlays */}
      <div className={`${styles.navOverlay} ${styles.navLeft}`} onClick={handlePrev} />
      <div className={`${styles.navOverlay} ${styles.navRight}`} onClick={handleNext} />
      
      {/* Close Button */}
      <motion.button 
        className={styles.closeBtn}
        onClick={() => navigate('/home')}
        whileTap={{ scale: 0.9 }}
        style={{
          position: 'absolute',
          top: '40px',
          right: '20px',
          background: 'rgba(0,0,0,0.3)',
          border: 'none',
          color: 'white',
          fontSize: '1.5rem',
          zIndex: 30,
          borderRadius: '50%',
          width: '40px',
          height: '40px'
        }}
      >
        ✕
      </motion.button>
    </div>
  );
};
