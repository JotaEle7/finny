
import React, { useState } from 'react';
import TopNav from '../components/TopNav';
import { Goal } from '../types';

interface GoalsProps {
  goals: Goal[];
  addGoal: (name: string, target: number) => void;
  balance: number;
}

const Goals: React.FC<GoalsProps> = ({ goals, addGoal, balance }) => {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && target) {
      addGoal(name.trim(), parseFloat(target));
      setName('');
      setTarget('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <TopNav activeLink="Metas" />
      <main className="flex-1 max-w-4xl mx-auto w-full p-6 space-y-8 animate-fade-in-up">
        <header>
          <h1 className="text-3xl font-black text-text-main dark:text-white">Tus Metas</h1>
          <p className="text-text-muted dark:text-gray-400">Planifica tu futuro y visualiza tus ahorros.</p>
        </header>

        <section className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">add_circle</span>
            Nueva Meta
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="¿Para qué estás ahorrando?"
              className="flex-1 px-4 py-3 rounded-xl border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 dark:text-white outline-none focus:border-primary transition-all"
            />
            <input
              required
              type="number"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="Objetivo (€)"
              className="sm:w-32 px-4 py-3 rounded-xl border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 dark:text-white outline-none focus:border-primary transition-all"
            />
            <button
              type="submit"
              className="bg-primary text-white font-bold px-6 py-3 rounded-xl hover:bg-primary/90 transition-all"
            >
              Añadir
            </button>
          </form>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {goals.length === 0 ? (
            <div className="col-span-full py-20 text-center space-y-4">
              <span className="material-symbols-outlined text-6xl text-gray-200">flag</span>
              <p className="text-text-muted">Aún no tienes metas registradas. ¡Crea la primera!</p>
            </div>
          ) : (
            goals.map(goal => {
              const progress = Math.min(100, (balance / goal.target) * 100);
              return (
                <div key={goal.id} className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xl text-text-main dark:text-white">{goal.name}</h3>
                    <span className="text-primary font-black">{goal.target}€</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-text-muted">
                      <span>Progreso actual</span>
                      <span>{progress.toFixed(0)}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-1000" 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <p className="text-xs text-text-muted italic">
                    {balance >= goal.target 
                      ? "¡Felicidades! Tienes suficiente saldo para esto." 
                      : `Te faltan ${(goal.target - balance).toFixed(2)}€`}
                  </p>
                </div>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
};

export default Goals;
