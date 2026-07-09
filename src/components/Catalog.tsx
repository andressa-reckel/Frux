import React from 'react';
import { BoxPreset, Product } from '../types';
import { BOX_PRESETS, CATALOG_PRODUCTS } from '../data';
import { Check, Settings, Sparkles, ShoppingBag, ChevronRight, HelpCircle, ArrowRight, Truck, Flame, TrendingUp, Heart } from 'lucide-react';

interface CatalogProps {
  onSelectPreset: (preset: BoxPreset, customize: boolean) => void;
  onCustomFromScratch: () => void;
  onViewDashboard?: () => void;
  onViewNutrition?: () => void;
}

export const Catalog: React.FC<CatalogProps> = ({
  onSelectPreset,
  onCustomFromScratch,
  onViewDashboard,
  onViewNutrition
}) => {

  return (
    <div className="space-y-12">
      
      {/* 2. Pre-assembled Boxes Row */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-900 uppercase tracking-tight">Boxes Prontos da Semana</h3>
          <p className="text-sm sm:text-base text-slate-600">
            Selecionamos as melhores variedades da época. Escolha o tamanho ideal e personalize como preferir!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BOX_PRESETS.map((box) => (
            <div
              key={box.id}
              id={`box-card-${box.id}`}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between hover:border-green-200 hover:shadow-md transition-all overflow-hidden"
            >
              <div className="p-8 space-y-6">
                {/* Header Icon + Badge */}
                <div className="flex justify-between items-start">
                  <span className="text-5xl w-16 h-16 bg-green-50 flex items-center justify-center rounded-3xl">
                    {box.image}
                  </span>
                  <span className="text-xs uppercase font-black tracking-wider text-green-800 bg-green-100 px-4 py-2 rounded-full">
                    {box.itemsCount} variedades
                  </span>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <h4 className="font-display font-black text-slate-900 text-xl">{box.name}</h4>
                  <p className="text-sm font-bold text-green-700">{box.tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">{box.description}</p>
                </div>

                {/* Items Description */}
                <div className="py-4 border-t border-b border-slate-100 text-sm text-slate-600 space-y-2">
                  <p className="font-bold text-green-900">O que vem em média:</p>
                  <p className="text-slate-500 leading-relaxed">{box.itemsDescription}</p>
                </div>
              </div>

              {/* Pricing & Call to Action Footer */}
              <div className="bg-slate-50 p-8 border-t border-slate-100 space-y-5">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-xs text-slate-500 font-bold block uppercase">Na Assinatura</span>
                    <p className="text-3xl font-display font-extrabold text-green-900 font-mono">
                      R$ {box.priceSubscription.toFixed(2)}<span className="text-sm font-semibold text-slate-500 font-sans">/sem</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-500 font-bold block uppercase">Compra Única</span>
                    <p className="text-base font-semibold text-slate-700 font-mono">
                      R$ {box.priceSingle.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Actions button group */}
                <div className="grid grid-cols-1 gap-3">
                  <button
                    onClick={() => onSelectPreset(box, false)}
                    className="w-full py-4 bg-green-800 hover:bg-green-900 text-white text-sm font-black rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    Assinar este Box <ChevronRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => onSelectPreset(box, true)}
                    className="w-full py-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-green-700" /> Personalizar Itens
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero / CTA Crie Seu Box */}
      <div className="bg-green-900 rounded-3xl overflow-hidden shadow-lg relative text-white mt-12">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles className="w-64 h-64" />
        </div>
        <div className="p-8 sm:p-12 relative z-10 flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 bg-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-green-200">
              <Sparkles className="w-4 h-4" />
              100% Personalizado
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black leading-tight text-white">
              Monte seu Box <br/> do seu jeito
            </h2>
            <p className="text-green-100/90 text-sm sm:text-base max-w-md leading-relaxed">
              Não quer um box pronto? Você pode criar o seu próprio box do zero, escolhendo apenas os produtos que você e sua família mais gostam.
            </p>
            
            <button
              onClick={onCustomFromScratch}
              className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-black flex items-center justify-center gap-3 transition-all cursor-pointer transform hover:scale-105 shadow-md active:scale-95 w-full sm:w-auto"
            >
              Criar meu Box <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 w-full bg-green-950/40 rounded-2xl p-6 sm:p-8 backdrop-blur-sm border border-green-800/50">
            <h3 className="font-display font-black text-xl mb-6 text-green-50">Como funciona?</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-800 flex items-center justify-center font-bold shrink-0 text-green-200">1</div>
                <div>
                  <h4 className="font-bold text-white text-base">Escolha o tamanho</h4>
                  <p className="text-sm text-green-200/80 mt-1">Defina a capacidade do seu box (Pequeno, Médio ou Grande).</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-800 flex items-center justify-center font-bold shrink-0 text-green-200">2</div>
                <div>
                  <h4 className="font-bold text-white text-base">Selecione os itens</h4>
                  <p className="text-sm text-green-200/80 mt-1">Navegue pela nossa feira e adicione o que quiser até encher o box.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-800 flex items-center justify-center font-bold shrink-0 text-green-200">3</div>
                <div>
                  <h4 className="font-bold text-white text-base">Receba fresco em casa</h4>
                  <p className="text-sm text-green-200/80 mt-1">Entregamos toda semana com máxima praticidade e frescor.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Relatório Nutricional Feature Highlight */}
      <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-3xl border border-orange-200 overflow-hidden shadow-sm">
        <div className="p-8 sm:p-12 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Heart className="w-4 h-4" />
              Exclusividade Frux
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-black leading-tight text-slate-900">
              Relatório Nutricional <br/> Inteligente
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Descubra exatamente quais vitaminas e minerais estão chegando na sua casa. Toda semana, analisamos a composição do seu box e sugerimos alimentos para uma alimentação mais rica e equilibrada, tudo automaticamente direto no seu Painel.
            </p>
            
            <button
              onClick={onViewNutrition}
              className="mt-4 bg-orange-100 hover:bg-orange-200 text-orange-700 px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer w-full sm:w-auto"
            >
              Ver Exemplo Completo <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1 w-full flex justify-center">
             <div className="bg-green-900 rounded-2xl border border-slate-200 p-5 space-y-4 max-w-sm w-full transform rotate-2 hover:rotate-0 transition-transform shadow-xl">
                <div className="flex items-center gap-2.5">
                  <Heart className="w-5 h-5 text-[#84CC16] fill-[#84CC16]/10 shrink-0" />
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">Relatório Nutricional</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">Análise nutricional dos itens desta entrega</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-3 border border-slate-200">
                  <p className="text-xs text-slate-800 leading-relaxed">
                    🎉 <strong>Excelente escolha!</strong> Sua alimentação está riquíssima em:
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                      <span className="bg-green-900/40 text-green-300 text-[10px] font-bold px-2 py-1 rounded-md">
                        ✨ Vitamina C
                      </span>
                      <span className="bg-green-900/40 text-green-300 text-[10px] font-bold px-2 py-1 rounded-md">
                        ✨ Potássio
                      </span>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-200">
                  <p className="text-[11px] font-bold text-[#84CC16]">Dica de Saúde:</p>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex justify-between items-center gap-3">
                      <div className="space-y-1.5 flex-1">
                        <p className="text-[10px] text-slate-800 leading-normal">
                          Adicione <strong className="text-green-400">Espinafre</strong> para aumentar o consumo de <strong className="text-green-400">Ferro</strong>.
                        </p>
                        <p className="text-[9px] text-slate-500 font-bold tracking-wider">
                          + Ferro, Vitamina A, Cálcio
                        </p>
                      </div>
                    </div>
                </div>
              </div>
          </div>
        </div>
      </div>

    </div>
  );
};
