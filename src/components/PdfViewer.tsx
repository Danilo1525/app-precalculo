
import type { ListType } from '../data/questionsDB';

interface Props {
  activeList: ListType;
}

const pdfMap: Record<ListType, string> = {
  L1: '/pdfs/Resp_L1_Conj_Desig_Intervalos.pdf',
  L2: '/pdfs/L2_Exp_Algebricas.pdf',
  L3: '/pdfs/Resp_L3_Eq_Ineq_Modulo.pdf',
  L4: '/pdfs/Resp_L4_Polinomios.pdf'
};

export function PdfViewer({ activeList }: Props) {
  const pdfUrl = pdfMap[activeList];

  return (
    <div className="w-full h-full bg-slate-900 rounded-2xl shadow-xl overflow-hidden flex flex-col relative border border-slate-700">
      <div className="bg-slate-800 p-3 text-slate-200 text-sm font-bold flex justify-between items-center border-b border-slate-700 z-10 shadow-md">
        <span className="flex items-center gap-2">
          📄 Visualizador do Material Original
        </span>
        <a 
          href={pdfUrl} 
          target="_blank" 
          rel="noreferrer"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded transition-colors text-xs"
        >
          Abrir Noutra Aba
        </a>
      </div>
      <div className="flex-1 w-full bg-slate-300">
        <object
          data={pdfUrl}
          type="application/pdf"
          className="w-full h-full"
        >
          <div className="flex flex-col items-center justify-center p-10 h-full text-center">
             <p className="text-slate-800 mb-4 font-medium">Ops! Parece que seu navegador ou celular não suporta a visualização embutida de PDFs.</p>
             <a 
               href={pdfUrl} 
               target="_blank" 
               rel="noreferrer" 
               className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg"
             >
               Baixar / Visualizar PDF
             </a>
          </div>
        </object>
      </div>
    </div>
  );
}
