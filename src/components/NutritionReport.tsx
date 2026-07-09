import React, { useMemo } from 'react';
import { Heart, ArrowLeft, ChevronRight, Activity, Info, Plus } from 'lucide-react';
import { Subscription, Product } from '../types';
import { CATALOG_PRODUCTS, BOX_PRESETS } from '../data';

interface NutritionReportProps {
  subscription?: Subscription;
  onBack: () => void;
  onAddItemsToSubscription: (items: {product: Product, quantity: number}[]) => void;
}

export const NutritionReport: React.FC<NutritionReportProps> = ({ 
  subscription, 
  onBack,
  onAddItemsToSubscription
}) => {
  const boxItems = useMemo(() => {
    if (!subscription) return [];
    if (subscription.customItems && subscription.customItems.length > 0) {
      return subscription.customItems;
    }
    const preset = BOX_PRESETS.find(p => p.id === subscription.boxPresetId);
    return preset ? preset.defaultItems : [];
  }, [subscription]);

  // Helper to generate the report
  const generateReport = () => {
    if (boxItems.length === 0) return null;

    const nutrientCounts: Record<string, number> = {};
    boxItems.forEach(item => {
      item.product.nutrients?.forEach(nutrient => {
        nutrientCounts[nutrient] = (nutrientCounts[nutrient] || 0) + item.quantity;
      });
    });

    const sortedNutrients = Object.entries(nutrientCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([nutrient]) => nutrient);

    const richNutrients = sortedNutrients.slice(0, 3);
    const lackingNutrients = ['Fibras', 'Ferro', 'Vitamina C', 'Vitamina A', 'Potássio'].filter(n => !richNutrients.includes(n));

    const suggestions = lackingNutrients.map(nutrient => {
      const bestProduct = CATALOG_PRODUCTS.find(p => p.nutrients?.includes(nutrient) && !boxItems.some(i => i.product.id === p.id));
      return bestProduct ? { nutrient, recommendedProduct: bestProduct } : null;
    }).filter(Boolean) as { nutrient: string; recommendedProduct: Product }[];

    return { richNutrients, suggestions, nutrientCounts };
  };

  const report = generateReport();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div>
          <h2 className="text-2xl font-display font-black text-slate-900 tracking-tight">Saúde e Nutrição</h2>
          <p className="text-sm text-slate-500">Relatório Nutricional Inteligente</p>
        </div>
      </div>

      {!report ? (
        <div className="bg-slate-50 rounded-2xl p-10 text-center border border-slate-100">
          <Heart className="w-12 h-12 text-slate-700 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-700">Nenhum Box Ativo</h3>
          <p className="text-sm text-slate-500 mt-2">Você precisa ter um box montado para ver a análise nutricional.</p>
        </div>
      ) : (
        <div className="space-y-8">
          
          {/* Main Score Card */}
          <div className="bg-green-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Activity className="w-64 h-64" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-[#84CC16]/20 text-[#84CC16] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <Activity className="w-4 h-4" />
                Análise da Semana
              </div>
              
              <h3 className="text-3xl font-display font-black mb-4">Sua alimentação está rica e variada!</h3>
              <p className="text-green-100/80 text-sm max-w-lg mb-8 leading-relaxed">
                Baseado nos itens do seu box atual, identificamos uma excelente oferta de nutrientes essenciais para a sua saúde e da sua família.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {report.richNutrients.map((nutri, index) => (
                  <div key={nutri} className="bg-green-950/60 border border-green-900/50 rounded-2xl p-5 flex flex-col justify-center">
                    <span className="text-3xl mb-2">{index === 0 ? '✨' : index === 1 ? '🌟' : '💪'}</span>
                    <h4 className="font-bold text-lg text-green-50">{nutri}</h4>
                    <p className="text-xs text-green-400 font-medium uppercase tracking-wider mt-1">Alta Concentração</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed Nutrient Bars */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-display font-black text-slate-900 mb-6 flex items-center gap-2">
              <Info className="w-5 h-5 text-green-600" />
              Equilíbrio Nutricional
            </h3>
            
            <div className="space-y-6">
              {['Vitamina C', 'Fibras', 'Ferro', 'Vitamina A', 'Potássio'].map(nutrient => {
                const count = report.nutrientCounts[nutrient] || 0;
                const percentage = Math.min((count / 5) * 100, 100);
                const isLacking = percentage < 40;
                
                return (
                  <div key={nutrient} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <span className="font-bold text-slate-700 text-sm">{nutrient}</span>
                      <span className="text-xs font-bold text-slate-500">{isLacking ? 'Atenção' : 'Excelente'}</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${isLacking ? 'bg-orange-400' : 'bg-green-500'}`}
                        style={{ width: `${Math.max(percentage, 5)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Suggestions */}
          {report.suggestions.length > 0 && (
            <div className="bg-orange-50 rounded-3xl p-8 border border-orange-100">
              <h3 className="text-xl font-display font-black text-slate-900 mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-orange-500" />
                Sugestões para seu Box
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.suggestions.slice(0, 4).map(({ nutrient, recommendedProduct }) => (
                  <div key={nutrient} className="bg-white p-5 rounded-2xl border border-orange-200/60 shadow-sm flex items-center justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <p className="text-xs text-slate-500 font-medium">Falta um pouco de <strong className="text-orange-600">{nutrient}</strong></p>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{recommendedProduct.image}</span>
                        <div>
                          <h4 className="font-bold text-slate-800 text-sm">{recommendedProduct.name}</h4>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{recommendedProduct.category}</p>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => onAddItemsToSubscription([{ product: recommendedProduct, quantity: 1 }])}
                      className="bg-orange-100 hover:bg-orange-200 text-orange-700 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Adicionar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
};
