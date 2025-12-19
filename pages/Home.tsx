
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import { UserProfile } from '../types';

interface HomeProps {
  user: UserProfile;
}

const Home: React.FC<HomeProps> = ({ user }) => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');

  const handleEvaluate = () => {
    if (!amount) return;
    const val = parseFloat(amount);
    
    // Evaluation logic based on current balance
    if (val > user.balance * 0.5 && val > 50) {
      navigate('/evaluation/warning', { state: { amount: val } });
    } else if (val > user.balance * 0.2) {
      navigate('/evaluation/neutral', { state: { amount: val } });
    } else {
      navigate('/evaluation/success', { state: { amount: val } });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <TopNav activeLink="Inicio" />
      
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto">
        <div className="w-full max-w-xl flex flex-col items-center animate-fade-in-up">
          <p className="text-text-muted dark:text-gray-400 text-lg font-medium mb-2">
            ¡Hola, {user.name}!
          </p>
          
          <div className="text-center mb-10">
            <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight text-text-main dark:text-white mb-3">
              {user.balance.toLocaleString('es-ES', { minimumFractionDigits: 2, style: 'currency', currency: 'EUR' })}
            </h1>
            <div className="flex items-center justify-center gap-2 text-text-muted dark:text-gray-400">
              <span className="material-symbols-outlined text-lg">check_circle</span>
              <h2 className="text-lg font-medium">Saldo disponible</h2>
            </div>
          </div>
          
          <div className="w-full bg-surface-light dark:bg-surface-dark rounded-2xl shadow-soft p-6 sm:p-8 border border-gray-100 dark:border-gray-800 transition-colors">
            <label className="block mb-6">
              <p className="text-text-main dark:text-gray-200 text-lg font-semibold mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">shopping_bag</span>
                ¿Quieres comprar algo?
              </p>
              <div className="relative flex items-center group">
                <div className="absolute left-4 text-gray-400 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-2xl">euro_symbol</span>
                </div>
                <input 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="form-input block w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-gray-800 focus:ring-0 rounded-xl text-2xl font-bold text-text-main dark:text-white placeholder-gray-300 dark:placeholder-gray-700 transition-all shadow-inner" 
                  placeholder="0.00" 
                  type="number"
                />
              </div>
            </label>
            
            <button 
              onClick={handleEvaluate}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold text-lg py-4 px-6 rounded-xl transition-all transform active:scale-[0.98] shadow-lg shadow-primary/20"
            >
              <span className="material-symbols-outlined">analytics</span>
              <span>Evaluar compra</span>
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 w-full">
            <Link to="/budget" className="flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all">
              <span className="material-symbols-outlined text-primary text-3xl">account_balance_wallet</span>
              <span className="font-bold text-text-main dark:text-white">Presupuesto</span>
            </Link>
            <Link to="/goals" className="flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all">
              <span className="material-symbols-outlined text-primary text-3xl">emoji_events</span>
              <span className="font-bold text-text-main dark:text-white">Metas</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
