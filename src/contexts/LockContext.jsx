import { createContext, useState, useCallback } from 'react';

export const LockContext = createContext();

export const LockProvider = ({ children, unlockDate = '05082023' }) => {
  const [phase, setPhase] = useState('locked'); // locked | validating | error | unlocked | entering
  const [error, setError] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [focusedField, setFocusedField] = useState('day');

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const resetForm = useCallback(() => {
    setDay('01');
    setMonth('01');
    setYear('23');
    setFocusedField('day');
    setError(null);
  }, []);

  const validatePassword = useCallback(() => {
    setPhase('validating');

    if (!day || !month || !year) {
      setError('Por favor completa todos los campos 📅');
      setPhase('error');
      return false;
    }

    const normalizedYear = year.length === 2 ? `20${year}` : year;
    const enteredPassword = day.padStart(2, '0') + month.padStart(2, '0') + normalizedYear.padStart(4, '0');

    if (enteredPassword === unlockDate) {
      setPhase('unlocked');
      return true;
    } else {
      setError('¡Fecha incorrecta! Intenta de nuevo ❌');
      setAttempts(prev => prev + 1);
      setPhase('error');
      resetForm();
      return false;
    }
  }, [day, month, year, unlockDate]);

  const value = {
    phase,
    setPhase,
    error,
    setError,
    clearError,
    attempts,
    day,
    setDay,
    month,
    setMonth,
    year,
    setYear,
    focusedField,
    setFocusedField,
    validatePassword,
    resetForm,
  };

  return (
    <LockContext.Provider value={value}>
      {children}
    </LockContext.Provider>
  );
};
