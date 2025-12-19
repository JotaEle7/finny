
import React, { useState } from 'react';

interface OnboardingProps {
  onComplete: (name: string) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) onComplete(name.trim());
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white dark:bg-surface-dark p-8 rounded-3xl shadow-xl animate-fade-in-up">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-5xl">savings</span>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-text-main dark:text-white">Bienvenido a Finny</h1>
            <p className="text-text-muted dark:text-gray-400">Tu asistente personal para el bienestar financiero. ¿Cómo te llamas?</p>
          </div>
          
          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <input
              autoFocus
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="w-full px-4 py-4 rounded-xl border-2 border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-text-main dark:text-white focus:border-primary outline-none transition-all text-lg font-medium"
            />
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all transform active:scale-95"
            >
              Empezar ahora
            </button>
          </form>
          
          <p className="text-xs text-text-muted dark:text-gray-500">
            Empezarás con un saldo de 0.00€. Podrás añadir tus ingresos en la sección de Presupuesto.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
