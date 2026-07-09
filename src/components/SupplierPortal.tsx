import React from 'react';
import { Upload, Calendar, FileSpreadsheet } from 'lucide-react';

export const SupplierPortal: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-20">
      <h2 className="text-2xl font-display font-black text-slate-900">Portal do Fornecedor</h2>
      
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Atualizar Estoque Semanal</h3>
          <p className="text-sm text-slate-600 mt-1">Selecione a data da próxima feira e faça o upload da planilha com os produtos disponíveis.</p>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase">Data da Feira</label>
          <div className="relative mt-1">
            <Calendar className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="date" className="w-full pl-10 p-3 rounded-xl border border-slate-200" />
          </div>
        </div>

        <div className="border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-green-300 transition-all">
          <Upload className="w-10 h-10 text-green-800 mb-4" />
          <p className="text-sm font-bold text-slate-900">Arraste a planilha aqui ou clique para selecionar</p>
          <p className="text-xs text-slate-500 mt-1">Formatos aceitos: .xlsx, .csv</p>
        </div>
      </div>
      
      <button className="w-full bg-green-800 text-white py-4 rounded-2xl font-black shadow-lg hover:bg-green-900 transition-all">
        Atualizar Painel
      </button>
    </div>
  );
};
