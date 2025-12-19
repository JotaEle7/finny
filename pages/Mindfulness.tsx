
import React from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import { USER_DEFAULT } from '../constants';

const Mindfulness: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <TopNav showLinks={false} />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-[560px] bg-white dark:bg-[#1a2632] rounded-2xl shadow-xl overflow-hidden border border-[#e5e7eb] dark:border-[#2a3b4d] relative animate-fade-in-up">
          <button onClick={() => navigate(-1)} className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <span className="material-symbols-outlined">close</span>
          </button>
          
          <div className="flex flex-col items-center px-8 py-10 md:px-12 md:py-14">
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full scale-125 opacity-30 animate-pulse"></div>
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary relative z-10">
                <span className="material-symbols-outlined text-5xl">spa</span>
              </div>
            </div>
            
            <h1 className="text-text-main dark:text-white text-[28px] md:text-[32px] font-bold leading-tight text-center pb-4">
              Hola, {USER_DEFAULT.name}. <br/>Respiremos un momento.
            </h1>
            
            <p className="text-text-muted dark:text-[#9ba8b8] text-base leading-relaxed pb-8 text-center max-w-[400px]">
              Hemos notado varias transacciones seguidas. A veces, una pausa de 60 segundos nos ayuda a gastar con mayor intención.
            </p>
            
            <button className="flex w-full items-center justify-center gap-2 bg-primary hover:bg-[#116ecf] text-white font-bold h-14 rounded-xl shadow-md transition-all">
              <span className="material-symbols-outlined">timer</span>
              <span>Iniciar ejercicio de 1 minuto</span>
            </button>
            
            <button onClick={() => navigate('/reflection')} className="mt-4 text-sm font-medium text-text-muted dark:text-[#9ba8b8] hover:text-text-main dark:hover:text-white underline underline-offset-4 decoration-transparent hover:decoration-current transition-all py-2">
              Estoy bien, continuar con mis gastos
            </button>
          </div>
          
          <div className="bg-[#fcfdfe] dark:bg-[#15202b] py-4 px-6 text-center border-t border-[#f0f2f4] dark:border-[#2a3b4d]">
            <p className="text-xs text-[#9ba8b8] dark:text-[#637588] flex items-center justify-center gap-1.5">
              <span className="material-symbols-outlined text-sm">favorite</span>
              Finny está aquí para cuidarte, no para juzgarte.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Mindfulness;
