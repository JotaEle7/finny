
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import { EMOTIONS } from '../constants';

const Reflection: React.FC = () => {
  const navigate = useNavigate();
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <TopNav activeLink="Inicio" />
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-2xl flex flex-col gap-6 animate-fade-in-up">
          <div className="flex items-start gap-4">
            <div className="shrink-0 rounded-full bg-primary/10 p-2">
              <div className="size-10 rounded-full bg-primary flex items-center justify-center text-white shadow-lg">
                <span className="material-symbols-outlined">smart_toy</span>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1e2a36] p-4 rounded-xl rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-800 max-w-lg">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Hola, notamos que esta transacción es un poco inusual. Tomarnos un momento para reflexionar puede ayudar a entender mejor nuestros hábitos.
              </p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-[#1e2a36] rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="px-8 pt-8 pb-4 text-center">
              <h1 className="text-2xl font-bold text-text-main dark:text-white mb-2">Reflexión de Compra</h1>
              <p className="text-slate-500 dark:text-slate-400 text-base max-w-md mx-auto">
                Identificar tus emociones te ayuda a tomar el control. ¿Cómo te sentías en el momento de esta compra?
              </p>
            </div>
            
            <div className="px-6 py-2">
              <div className="flex items-center gap-4 bg-slate-50 dark:bg-[#15202b] px-4 py-3 rounded-xl border border-slate-100 dark:border-slate-700">
                <div className="size-12 rounded-lg bg-center bg-cover shadow-sm bg-gray-200 overflow-hidden">
                  <img src="https://picsum.photos/100/100?coffee" alt="Starbucks" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <p className="text-text-main dark:text-white text-base font-bold">Starbucks</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Hoy, 10:30 AM</p>
                </div>
                <p className="text-text-main dark:text-white text-lg font-bold">-$15.50</p>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {EMOTIONS.map((emo) => (
                  <button 
                    key={emo.id}
                    onClick={() => setSelectedEmotion(emo.id)}
                    className={`group flex flex-col items-center justify-center gap-3 p-4 rounded-xl border transition-all 
                        ${selectedEmotion === emo.id 
                            ? 'border-primary bg-primary/5 dark:bg-primary/10 ring-2 ring-primary ring-offset-2 dark:ring-offset-[#1e2a36]' 
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1e2a36] hover:border-primary hover:bg-primary/5'
                        }`}
                  >
                    <div className={`p-3 rounded-full text-${emo.color}-600 bg-${emo.color}-50 group-hover:scale-110 transition-transform`}>
                      <span className="material-symbols-outlined" style={{fontSize: "32px"}}>{emo.icon}</span>
                    </div>
                    <span className="font-medium text-sm text-slate-700 dark:text-slate-200">{emo.label}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="px-6 pb-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Notas adicionales <span className="text-slate-400 font-normal">(Opcional)</span>
              </label>
              <textarea 
                className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#15202b] text-text-main dark:text-white placeholder-slate-400 focus:ring-primary p-3 resize-none transition-shadow" 
                placeholder="Escribe aquí si quieres profundizar..." 
                rows={3}
              />
            </div>
            
            <div className="p-6 flex flex-col gap-3">
              <button onClick={() => navigate('/')} className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[20px]">check</span>
                Guardar Etiqueta
              </button>
              <button onClick={() => navigate('/')} className="w-full text-slate-500 font-medium py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors text-sm">
                Omitir por ahora
              </button>
            </div>
          </div>
          
          <p className="text-center text-xs text-slate-400">
            Tus respuestas son privadas y solo se usan para tus insights personales.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Reflection;
