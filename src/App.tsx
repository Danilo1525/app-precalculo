import { useState, useEffect } from 'react';
import type { ListType } from './data/questionsDB';
import { questionsDB } from './data/questionsDB';
import { QuestionCard } from './components/QuestionCard';
import { PdfViewer } from './components/PdfViewer';

declare global {
  interface Window {
    MathJax: { typesetPromise: () => Promise<void> };
  }
}

const listNames: Record<ListType, { icon: string, name: string }> = {
  L1: { icon: '📌', name: 'Conjuntos e Intervalos' },
  L2: { icon: '🧮', name: 'Expressões e Potências' },
  L3: { icon: '⚖️', name: 'Equações e Inequações' },
  L4: { icon: '📐', name: 'Polinômios' }
};



function App() {
  const [activeList, setActiveList] = useState<ListType>('L1');
  const [completed, setCompleted] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('estudos_precalculo_progresso');
    return saved ? JSON.parse(saved) : {};
  });
  
  // Mobile tabs state
  const [mobileTab, setMobileTab] = useState<'pdf' | 'questions'>('questions');

  // Trigger mathjax globally when list changes
  useEffect(() => {
    if (window.MathJax) {
      setTimeout(() => {
        window.MathJax.typesetPromise();
      }, 100);
    }
  }, [activeList]);

  // Save progress
  const toggleComplete = (id: string) => {
    const newCompleted = { ...completed, [id]: true };
    setCompleted(newCompleted);
    localStorage.setItem('estudos_precalculo_progresso', JSON.stringify(newCompleted));
  };

  const getProgressPercentage = () => {
    const total = questionsDB[activeList].length;
    let done = 0;
    questionsDB[activeList].forEach(q => {
      if (completed[q.id]) done++;
    });
    return Math.round((done / total) * 100) || 0;
  };

  return (
    <div className="bg-slate-50 text-slate-800 font-sans h-screen flex flex-col md:flex-row overflow-hidden selection:bg-indigo-300">
      
      {/* SIDEBAR FOR DESKTOP */}
      <aside className="hidden md:flex w-72 bg-white border-r border-slate-200 shadow-2xl z-20 shrink-0 flex-col">
          <div className="p-6 bg-gradient-to-br from-indigo-800 to-blue-900 text-white relative overflow-hidden">
             <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
             <h1 className="text-xl font-black flex items-center gap-2 relative z-10 tracking-tight">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
               Pré-Cálculo PRO
             </h1>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
             {(Object.keys(listNames) as ListType[]).map(key => {
                const isActive = activeList === key;
                return (
                  <button 
                    key={key}
                    onClick={() => setActiveList(key)}
                    className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all border block
                      ${isActive 
                        ? 'bg-indigo-50 text-indigo-800 border-indigo-300 shadow-md scale-[1.02]' 
                        : 'text-slate-600 border-transparent hover:bg-slate-100'
                      }`}
                  >
                     <span className="text-xl mr-2">{listNames[key].icon}</span>
                     {listNames[key].name}
                  </button>
                )
             })}
          </nav>
          
          <div className="p-5 border-t border-slate-200">
             <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Seu Progresso Atual:</p>
             <div className="w-full bg-slate-200 rounded-full h-2.5">
                <div className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${getProgressPercentage()}%`}}></div>
             </div>
             <p className="text-sm font-bold text-slate-700 mt-2 text-right">{getProgressPercentage()}% Concluído</p>
          </div>
      </aside>

      {/* MOBILE HEADER */}
      <header className="md:hidden bg-gradient-to-br from-indigo-800 to-blue-900 text-white p-4 shadow-md z-30">
        <h1 className="text-xl font-black text-center mb-3">Pré-Cálculo PRO</h1>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {(Object.keys(listNames) as ListType[]).map(key => (
            <button 
               key={key}
               onClick={() => {
                 setActiveList(key);
                 setMobileTab('questions');
               }}
               className={`px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap transition-all border
                 ${activeList === key ? 'bg-white text-indigo-900 border-white' : 'bg-indigo-900/50 text-indigo-100 border-indigo-700/50'}`}
            >
               {listNames[key].icon} Lista {key.replace('L','')}
            </button>
          ))}
        </div>
      </header>
      
      {/* MOBILE TABS MENU */}
      <div className="md:hidden flex w-full border-b border-slate-200 bg-white shrink-0">
        <button 
          className={`flex-1 py-3 font-bold text-sm transition-colors border-b-2
            ${mobileTab === 'questions' ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-slate-500'}`}
          onClick={() => setMobileTab('questions')}
        >
          📝 Questões
        </button>
        <button 
          className={`flex-1 py-3 font-bold text-sm transition-colors border-b-2
            ${mobileTab === 'pdf' ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-slate-500'}`}
          onClick={() => setMobileTab('pdf')}
        >
          📄 Material Original
        </button>
      </div>

      {/* MAIN VIEW AREA (RESPONSIVE) */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        
        {/* PDF SECTION */}
        <section className={`${mobileTab === 'pdf' ? 'flex' : 'hidden'} md:flex flex-col flex-1 h-full p-0 md:p-6 md:pr-3 bg-slate-200`}>
          <PdfViewer activeList={activeList} />
        </section>

        {/* QUESTIONS SECTION */}
        <section className={`${mobileTab === 'questions' ? 'flex' : 'hidden'} md:flex flex-col flex-1 h-full p-4 md:p-6 md:pl-3 overflow-y-auto scroll-smooth`}>
          <div className="max-w-2xl w-full mx-auto md:mx-0 pb-20">
            <div className="flex items-center justify-between mb-6 md:hidden">
               <h2 className="text-2xl font-black text-slate-800 border-b-4 border-indigo-200 pb-2 inline-block">Macetes e Soluções</h2>
               <div className="text-right">
                 <span className="text-xs uppercase font-bold text-slate-400 block">Progresso</span>
                 <span className="text-lg font-bold text-emerald-600">{getProgressPercentage()}%</span>
               </div>
            </div>

            <h2 className="hidden md:inline-block text-3xl font-black text-slate-800 mb-8 border-b-4 border-indigo-200 pb-3">{listNames[activeList].icon} {listNames[activeList].name}</h2>
            
            {questionsDB[activeList].map(q => (
              <QuestionCard 
                key={q.id} 
                question={q} 
                isCompleted={!!completed[q.id]}
                onComplete={() => toggleComplete(q.id)}
              />
            ))}
            
            {questionsDB[activeList].length === 0 && (
              <div className="text-center p-10 bg-slate-100 rounded-xl border border-slate-200">
                 <p className="text-slate-500 font-bold">Nenhuma questão cadastrada nesta lista ainda.</p>
              </div>
            )}
          </div>
        </section>

      </main>

    </div>
  );
}

export default App;
