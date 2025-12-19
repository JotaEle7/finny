
import React, { useState } from 'react';
import TopNav from '../components/TopNav';
import { Transaction } from '../types';

interface BudgetProps {
  transactions: Transaction[];
  addIncome: (amount: number, description: string) => void;
  balance: number;
}

const Budget: React.FC<BudgetProps> = ({ transactions, addIncome, balance }) => {
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount && desc.trim()) {
      addIncome(parseFloat(amount), desc.trim());
      setAmount('');
      setDesc('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <TopNav activeLink="Presupuesto" />
      <main className="flex-1 max-w-4xl mx-auto w-full p-6 space-y-8 animate-fade-in-up">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-text-main dark:text-white">Presupuesto</h1>
            <p className="text-text-muted dark:text-gray-400">Gestiona tus ingresos y revisa tus movimientos.</p>
          </div>
          <div className="bg-primary/5 dark:bg-primary/10 px-6 py-4 rounded-2xl border border-primary/20 text-center">
            <p className="text-xs font-bold text-primary uppercase tracking-widest">Saldo Total</p>
            <p className="text-3xl font-black text-primary">{balance.toLocaleString('es-ES', { minimumFractionDigits: 2 })}€</p>
          </div>
        </header>

        <section className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-500">add_circle</span>
            Añadir Ingreso
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              required
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Cantidad (€)"
              className="sm:w-40 px-4 py-3 rounded-xl border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 dark:text-white outline-none focus:border-primary transition-all"
            />
            <input
              required
              type="text"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Descripción (ej. Salario, Regalo...)"
              className="flex-1 px-4 py-3 rounded-xl border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 dark:text-white outline-none focus:border-primary transition-all"
            />
            <button
              type="submit"
              className="bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">trending_up</span>
              Añadir
            </button>
          </form>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-text-main dark:text-white">Historial de Movimientos</h2>
          <div className="space-y-3">
            {transactions.length === 0 ? (
              <div className="py-20 text-center bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800">
                <span className="material-symbols-outlined text-6xl text-gray-200">receipt_long</span>
                <p className="text-text-muted mt-2">Aún no hay transacciones registradas.</p>
              </div>
            ) : (
              transactions.map(tx => (
                <div key={tx.id} className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-50 dark:border-gray-800 flex items-center justify-between transition-hover hover:border-gray-200 dark:hover:border-gray-700">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${tx.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>
                      <span className="material-symbols-outlined">
                        {tx.type === 'income' ? 'arrow_downward' : 'arrow_upward'}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-text-main dark:text-white">{tx.description}</p>
                      <p className="text-xs text-text-muted">{new Date(tx.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                  <p className={`font-black text-lg ${tx.type === 'income' ? 'text-emerald-500' : 'text-orange-500'}`}>
                    {tx.type === 'income' ? '+' : '-'}{tx.amount.toFixed(2)}€
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Budget;
