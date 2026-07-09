import React, { useState } from 'react';
import { Chrome, Upload, Calendar } from 'lucide-react';
import { Logo } from './Logo';

export const Profile: React.FC = () => {
  const [view, setView] = useState<'home' | 'select_type' | 'register'>('home');
  const [userType, setUserType] = useState<'consumidor' | 'fornecedor'>('consumidor');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    street: '',
    number: '',
    neighborhood: '',
    zipCode: '',
    complement: '',
    companyName: '',
    cnpj: ''
  });

  const renderAddressFields = () => (
    <>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase">CEP</label>
        <input type="text" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="00000-000" value={formData.zipCode} onChange={e => setFormData({...formData, zipCode: e.target.value})} />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-500 uppercase">Rua</label>
          <input type="text" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="Rua" value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase">Número</label>
          <input type="text" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="Nº" value={formData.number} onChange={e => setFormData({...formData, number: e.target.value})} />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase">Bairro</label>
        <input type="text" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="Bairro" value={formData.neighborhood} onChange={e => setFormData({...formData, neighborhood: e.target.value})} />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase">Complemento</label>
        <input type="text" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="Apto, Bloco..." value={formData.complement} onChange={e => setFormData({...formData, complement: e.target.value})} />
      </div>
    </>
  );

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    console.log('Dados do cadastro:', { userType, ...formData });
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 5000);
  };

  return (
    <div className="max-w-md mx-auto space-y-6 pb-20 pt-8">
      {/* Logo */}
      <div className="flex justify-center mb-8">
        <Logo size="lg" isDark={false} />
      </div>
      
      <h2 className="text-2xl font-display font-black text-slate-900 text-center relative">
        {view !== 'home' && (
          <button 
            onClick={() => setView(view === 'register' ? 'select_type' : 'home')}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-bold"
          >
            Voltar
          </button>
        )}
        {view === 'home' ? 'Bem-vindo(a)' : view === 'select_type' ? 'Quem é você?' : 'Seu Cadastro'}
      </h2>
      
      {view === 'home' && (
        <div className="space-y-4">
          <button className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 py-3 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all">
            <Chrome className="w-5 h-5" />
            Entrar com Google
          </button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-slate-50 px-2 text-slate-500">ou</span>
            </div>
          </div>
          <button 
            onClick={() => setView('select_type')}
            className="w-full bg-green-800 text-white py-3 rounded-xl font-black shadow-lg hover:bg-green-900 transition-all"
          >
            Cadastre-se
          </button>
        </div>
      )}

      {view === 'select_type' && (
        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={() => { setUserType('consumidor'); setView('register'); }}
            className="p-6 bg-white border-2 border-green-800 rounded-3xl text-left hover:shadow-md active:scale-[0.98] transition-all cursor-pointer"
          >
            <h3 className="font-black text-green-900">Sou Consumidor</h3>
            <p className="text-sm text-slate-600 mt-1">Quero comprar hortifruti fresco.</p>
          </button>
          <button 
            onClick={() => { setUserType('fornecedor'); setView('register'); }}
            className="p-6 bg-white border border-slate-200 rounded-3xl text-left hover:border-green-800 hover:shadow-md active:scale-[0.98] transition-all cursor-pointer"
          >
            <h3 className="font-black text-slate-900">Sou Fornecedor</h3>
            <p className="text-sm text-slate-600 mt-1">Quero vender meus produtos.</p>
          </button>
        </div>
      )}

      {view === 'register' && (
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            {userType === 'consumidor' ? (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase">Nome</label>
                  <input type="text" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="Seu nome completo" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase">Email</label>
                  <input type="email" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="seuemail@exemplo.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase">WhatsApp</label>
                  <input type="tel" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="(00) 00000-0000" value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})} />
                </div>
                {renderAddressFields()}
              </>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase">Nome da Empresa/Fornecedor</label>
                  <input type="text" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="Nome da sua marca" value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase">CNPJ</label>
                  <input type="text" className="w-full mt-1 p-3 rounded-xl border border-slate-200" placeholder="00.000.000/0000-00" value={formData.cnpj} onChange={e => setFormData({...formData, cnpj: e.target.value})} />
                </div>
                {renderAddressFields()}
              </>
            )}
          </div>
          {saveSuccess && (
            <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-2xl text-xs font-semibold text-center animate-fade-in shadow-sm">
              ✨ Cadastro realizado com sucesso! Esta é uma simulação de cadastro.
            </div>
          )}
          
          <button onClick={handleSave} className="w-full bg-green-800 text-white py-4 rounded-2xl font-black shadow-lg hover:bg-green-900 transition-all cursor-pointer">
            Salvar Cadastro
          </button>
        </div>
      )}
    </div>
  );
};
