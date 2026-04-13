import { useState, useEffect } from 'react';
import type { Question } from '../data/questionsDB';

interface Props {
  question: Question;
  isCompleted: boolean;
  onComplete: () => void;
}

export function QuestionCard({ question, isCompleted, onComplete }: Props) {
  const [showSolution, setShowSolution] = useState(false);
  const [isSolving, setIsSolving] = useState(false);

  // Remount mathjax when solution is shown
  useEffect(() => {
    if ((showSolution || !showSolution ) && window.MathJax) {
      window.MathJax.typesetPromise();
    }
  }, [showSolution, question, isSolving]);

  return (
    <div className={`bg-white rounded-2xl p-6 md:p-8 mb-8 shadow-sm hover:shadow-lg border transition-all duration-300 relative overflow-hidden group 
      ${isCompleted ? 'border-emerald-400 bg-emerald-50/10' : 'border-slate-200'}`}>
      
      <div className={`absolute top-0 left-0 w-2 h-full transition-colors duration-500
        ${isCompleted ? 'bg-emerald-500' : 'bg-slate-300 group-hover:bg-indigo-500'}`}></div>
      
      <div className="flex flex-col ml-3">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-widest border-b-2 border-indigo-50 pb-2 inline-block w-max">
            {question.title}
          </h3>
          {isCompleted && (
             <span className="text-emerald-600 bg-emerald-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Resolvida ✓</span>
          )}
        </div>
        
        <div 
          className="text-lg text-slate-800 mb-6 leading-relaxed font-medium bg-slate-50 p-5 rounded-xl border border-slate-100"
          dangerouslySetInnerHTML={{ __html: question.text }} 
        />
        
        {!isSolving && !showSolution && (
           <div className="flex flex-wrap gap-3 mt-2">
             <button 
               onClick={() => setIsSolving(true)}
               className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md transform hover:-translate-y-1"
             >
               ✍️ Tentar Resolver
             </button>
             <button 
               onClick={() => setShowSolution(true)}
               className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-3 px-6 rounded-xl transition-all shadow-md transform hover:-translate-y-1"
             >
               👀 Ver Resolução
             </button>
           </div>
        )}

        {isSolving && !showSolution && (
          <div className="mt-4 p-5 border border-indigo-200 bg-indigo-50 rounded-xl">
             <p className="text-sm font-bold text-indigo-800 mb-2">Sua Resposta (Rascunho):</p>
             <textarea className="w-full p-3 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" rows={3}></textarea>
             <div className="flex gap-3 justify-end mt-4">
                <button 
                  onClick={() => setIsSolving(false)}
                  className="text-slate-600 font-bold px-4 py-2 hover:bg-slate-200 rounded-lg"
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => {
                    setShowSolution(true);
                  }}
                  className="bg-indigo-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-indigo-700 shadow-md"
                >
                  Conferir Gabarito
                </button>
             </div>
          </div>
        )}
        
        {showSolution && (
          <div className="mt-6">
             <div 
                className="bg-white rounded-xl border-t-2 border-slate-100 pt-6 solution-box animate-[fadeIn_0.5s_ease-in-out]"
                dangerouslySetInnerHTML={{ __html: question.solution }} 
             />
             {!isCompleted && (
                <button 
                  onClick={() => {
                     onComplete();
                     setShowSolution(false);
                     setIsSolving(false);
                  }}
                  className="mt-6 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-md transform transition-all hover:scale-[1.01]"
                >
                  Marcar como Compreendido ✓
                </button>
             )}
          </div>
        )}
      </div>
    </div>
  );
}
