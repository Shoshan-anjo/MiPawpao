import { useContext } from 'react';
import { LockContext } from '../contexts/LockContext';

export const useLockValidation = () => {
  const context = useContext(LockContext);

  if (!context) {
    throw new Error('useLockValidation debe ser usado dentro de LockProvider');
  }

  return context;
};
