import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useLockValidation } from '../../hooks/useLockValidation';
import styles from './Lock.module.css';

const DigitSpinner = ({ value, onChange }) => {
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const digitHeight = 40; 
  
  const dragY = useMotionValue(0);

  const handleDragEnd = (_, info) => {
    // Reducir sensibilidad: El desplazamiento total se divide por 1.5 o un factor mayor
    // Esto hace que se necesite más movimiento físico para cambiar de dígito
    const sensitivity = 1.6; 
    const totalOffset = info.offset.y;
    const movedDigits = Math.round(totalOffset / (digitHeight * sensitivity));
    
    // Solo si el movimiento fue suficiente
    if (Math.abs(movedDigits) >= 1) {
      let newValue = (value - movedDigits) % 10;
      if (newValue < 0) newValue += 10;
      onChange(newValue);
    }
    dragY.set(0); 
  };

  const handleStep = (dir) => {
    let newValue = dir === 'up' ? value + 1 : value - 1;
    if (newValue > 9) newValue = 0;
    if (newValue < 0) newValue = 9;
    onChange(newValue);
  };

  return (
    <div className={styles.digitSpinner}>
      <div className={styles.spinnerHighlight} />
      
      <div className={styles.spinnerControls}>
        <div className={styles.spinBtn} onClick={() => handleStep('down')} />
        <div className={styles.spinBtn} onClick={() => handleStep('up')} />
      </div>

      <motion.div 
        className={styles.digitColumn}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.4} // Menos elástico para que se sienta más pesado
        onDragEnd={handleDragEnd}
        animate={{ y: 20 - (value * digitHeight) }}
        transition={{ type: 'spring', stiffness: 250, damping: 25 }}
      >
        {digits.map((d) => (
          <div 
            key={d} 
            className={`${styles.digit} ${value === d ? styles.activeDigit : ''}`}
          >
            {d}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export const InputFields = ({ onValidate }) => {
  const { day, setDay, month, setMonth, year, setYear, phase } = useLockValidation();

  useEffect(() => {
    if (!day) setDay('01');
    if (!month) setMonth('01');
    if (!year) setYear('23'); // Por defecto 2 dígitos
  }, []);

  const handleDigitChange = (type, index, newValue) => {
    if (type === 'day') {
      const newDay = day.split('');
      newDay[index] = newValue.toString();
      setDay(newDay.join(''));
    } else if (type === 'month') {
      const newMonth = month.split('');
      newMonth[index] = newValue.toString();
      setMonth(newMonth.join(''));
    } else if (type === 'year') {
      let newYear = year.split('');
      if (newYear.length > 2) newYear = newYear.slice(-2); // Asegurar que solo manejamos 2
      newYear[index] = newValue.toString();
      setYear(newYear.join(''));
    }
  };

  const dayDigits = (day || '01').padStart(2, '0').split('').map(Number);
  const monthDigits = (month || '01').padStart(2, '0').split('').map(Number);
  // Solo los últimos 2 dígitos del año para los rodillos
  const yearDigits = (year || '23').slice(-2).padStart(2, '0').split('').map(Number);

  return (
    <div className={styles.lockGrid}>
      <div className={styles.spinnersRow}>
        <div className={styles.spinnerSection}>
          {dayDigits.map((d, i) => (
            <DigitSpinner 
              key={`day-${i}`} 
              value={d} 
              onChange={(val) => handleDigitChange('day', i, val)} 
            />
          ))}
        </div>

        <span className={styles.dateSeparator}>/</span>

        <div className={styles.spinnerSection}>
          {monthDigits.map((d, i) => (
            <DigitSpinner 
              key={`month-${i}`} 
              value={d} 
              onChange={(val) => handleDigitChange('month', i, val)} 
            />
          ))}
        </div>

        <span className={styles.dateSeparator}>/</span>

        <div className={styles.spinnerSection}>
          {yearDigits.map((d, i) => (
            <DigitSpinner 
              key={`year-${i}`} 
              value={d} 
              onChange={(val) => handleDigitChange('year', i, val)} 
            />
          ))}
        </div>
      </div>

      <motion.button
        className={styles.openButton}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onValidate}
        disabled={phase === 'validating'}
      >
        {phase === 'validating' ? 'Verificando...' : 'Abrir Regalo 🔓'}
      </motion.button>
    </div>
  );
};
