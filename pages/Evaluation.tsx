
import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import TopNav from '../components/TopNav';
import { EvaluationType, UserProfile } from '../types';

interface EvaluationProps {
  user: UserProfile;
  addExpense: (amount: number, description: string) => void;
}

const Evaluation: React.FC<EvaluationProps> = ({ user, addExpense }) => {
  const { type } = useParams<{ type: EvaluationType }>();
  const location = useLocation();
  const navigate = useNavigate();
  const amount = location.state?.amount || 0;
  const balanceAfter = user.balance - amount;

  const handleConfirmPurchase = () => {
    addExpense(amount, "Compra evaluada");
    navigate('/reflection');
  };

  // --- Success Render ---
  const renderSuccess = () => (
    <div className="w-full max-w-[800px] flex flex-col items-center gap-8 animate-fade-in-up">
      <div className="w-full bg-card-light dark:bg-card-dark rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-2/5 bg-emerald-50 dark:bg-emerald-900/20 p-8 flex flex-col items-center justify-center text-center gap-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 dark:opacity-5" style={{backgroundImage: "radial-gradient(#10b981 1px, transparent 1px)", backgroundSize: "20px 20px"}}></div>
          <div className="relative z-10 size-24 bg-white dark:bg-emerald-950 rounded-full flex items-center justify-center shadow-md border-4 border-emerald-100 dark:border-emerald-800/50">
            <span className="text-emerald-600 dark:text-emerald-400 text-5xl font-black">A</span>
          </div>
          <div className="relative z-10">
            <p className="text-emerald-800 dark:text-emerald-200 font-bold text-xl">Compra Saludable</p>
            <p className="text-emerald-600 dark:text-emerald-400 text-sm font-medium mt-1">Evaluación Positiva</p>
          </div>
        </div>
        
        <div className="w-full md:w-3/5 p-8 flex flex-col justify-center">
          <div className="flex flex-col gap-3 mb-6">
            <span className="w-fit bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">Luz Verde</span>
            <h1 className="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">¡Adelante!</h1>
            <p className="text-text-muted dark:text-gray-400 text-base leading-relaxed">
              Esta compra encaja perfectamente en tu presupuesto disponible.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex flex-col gap-1 p-3 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-background-light dark:bg-gray-800/50">
              <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider">Saldo Actual</p>
              <p className="text-text-main dark:text-white text-xl font-bold">{user.balance.toFixed(2)}€</p>
            </div>
            <div className="flex flex-col gap-1 p-3 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10">
              <p className="text-emerald-700 dark:text-emerald-400 text-xs font-medium uppercase tracking-wider">Post-compra</p>
              <p className="text-emerald-800 dark:text-emerald-300 text-xl font-bold">{balanceAfter.toFixed(2)}€</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 mt-auto">
            <button onClick={handleConfirmPurchase} className="flex-1 bg-primary hover:bg-blue-600 text-white font-bold h-12 rounded-lg flex items-center justify-center gap-2 transition-colors">
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
              Registrar Gasto
            </button>
            <button onClick={() => navigate('/')} className="flex-1 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 text-text-main dark:text-white font-medium h-12 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center transition-colors">
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // --- Neutral Render ---
  const renderNeutral = () => (
    <div className="w-full max-w-[800px] flex flex-col gap-6 animate-fade-in-up">
      <div className="text-center space-y-2">
        <h1 className="text-text-main dark:text-white text-[32px] font-bold">Evaluación de Compra</h1>
        <p className="text-text-muted dark:text-gray-400">
          Has ingresado un monto de <span className="font-bold text-text-main dark:text-white">{amount.toFixed(2)}€</span>.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1 flex flex-col items-center justify-center gap-2 rounded-xl p-6 bg-white dark:bg-card-dark border border-[#dbe0e6] dark:border-gray-700 shadow-sm">
          <div className="relative flex items-center justify-center size-24 rounded-full bg-amber-50 dark:bg-amber-900/20 border-4 border-amber-400">
            <span className="text-amber-600 dark:text-amber-400 text-5xl font-bold">C</span>
          </div>
          <p className="text-text-main dark:text-white text-lg font-bold">Resultado Neutral</p>
        </div>
        <div className="col-span-1 md:col-span-2 flex flex-col justify-center rounded-xl bg-white dark:bg-card-dark border border-[#dbe0e6] dark:border-gray-700 shadow-sm overflow-hidden p-6 space-y-4">
          <div className="flex justify-between">
            <span className="text-text-muted">Saldo Disponible:</span>
            <span className="font-bold">{user.balance.toFixed(2)}€</span>
          </div>
          <div className="flex justify-between text-orange-500">
            <span className="font-medium">Esta Compra:</span>
            <span className="font-bold">-{amount.toFixed(2)}€</span>
          </div>
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between">
            <span className="text-text-main dark:text-white font-bold">Restante Proyectado:</span>
            <span className="text-primary font-black">{balanceAfter.toFixed(2)}€</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <button onClick={() => navigate('/')} className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold h-12 px-6 rounded-lg transition-all transform active:scale-95">
          <span className="material-symbols-outlined">savings</span>
          Reconsiderar y Ahorrar
        </button>
        <button onClick={handleConfirmPurchase} className="flex-1 flex items-center justify-center gap-2 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 text-text-muted dark:text-gray-300 font-medium h-12 px-6 rounded-lg border border-[#dbe0e6] dark:border-gray-600 transition-all">
          <span>Comprar de todos modos</span>
        </button>
      </div>
    </div>
  );

  // --- Warning Render ---
  const renderWarning = () => (
    <div className="w-full max-w-[800px] flex flex-col gap-6 animate-fade-in-up">
      <div className="flex flex-col gap-2">
        <h1 className="text-text-main dark:text-white text-[32px] font-bold">Evaluación Crítica</h1>
        <p className="text-text-muted dark:text-gray-400">Analizamos el impacto de esta compra en tu bienestar.</p>
      </div>
      
      <div className="bg-white dark:bg-card-dark rounded-2xl p-8 border-2 border-orange-500/20 flex flex-col md:flex-row gap-8">
        <div className="shrink-0 flex flex-col items-center gap-2">
          <div className="size-24 rounded-full bg-orange-50 dark:bg-orange-950 flex items-center justify-center border-4 border-orange-500">
            <span className="text-orange-500 text-5xl font-black">!</span>
          </div>
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Alerta</span>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-text-main dark:text-white">Esta compra compromete tu salud financiera</h3>
          <p className="text-text-muted dark:text-gray-400 leading-relaxed">
            Gastar {amount}€ ahora reduciría tu saldo a {balanceAfter.toFixed(2)}€, lo cual es menos de lo que solemos recomendar para tus gastos fijos.
          </p>
          <div className="p-4 bg-orange-50 dark:bg-orange-900/10 rounded-xl border border-orange-100 dark:border-orange-800/50 flex gap-3">
            <span className="material-symbols-outlined text-orange-500">info</span>
            <p className="text-sm text-orange-800 dark:text-orange-200">Recomendamos esperar al menos 48 horas antes de tomar una decisión.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button onClick={() => navigate('/mindfulness')} className="flex-1 bg-primary text-white font-bold h-14 rounded-xl shadow-lg transition-all">
          Hacer una pausa (Mindfulness)
        </button>
        <button onClick={() => navigate('/')} className="flex-1 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 font-bold h-14 rounded-xl">
          Cancelar compra
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <TopNav activeLink="Inicio" />
      <main className="flex-1 flex justify-center py-10 px-4 md:px-10 overflow-y-auto">
        {type === EvaluationType.SUCCESS && renderSuccess()}
        {type === EvaluationType.NEUTRAL && renderNeutral()}
        {type === EvaluationType.WARNING && renderWarning()}
      </main>
    </div>
  );
};

export default Evaluation;
