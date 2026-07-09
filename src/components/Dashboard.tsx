import React, { useState, useMemo } from 'react';
import { Subscription, Order, BoxPreset, BoxItem, DeliveryDay, DeliveryPeriod, Product } from '../types';
import { BOX_PRESETS, CATALOG_PRODUCTS } from '../data';
import { 
  Calendar, 
  Truck, 
  CreditCard, 
  RefreshCw, 
  AlertCircle, 
  Play, 
  Pause, 
  CheckCircle2, 
  ShoppingBag, 
  MapPin, 
  Heart, 
  Plus, 
  Sparkles, 
  TrendingUp, 
  History, 
  AlertTriangle 
} from 'lucide-react';

interface DashboardProps {
  subscriptions: Subscription[];
  orders: Order[];
  onPauseSubscription: (id: string) => void;
  onResumeSubscription: (id: string) => void;
  onChangeDeliverySettings: (id: string, day: DeliveryDay, period: DeliveryPeriod) => void;
  onEditSubscriptionItems: (subscription: Subscription) => void;
  onCancelSubscription: (id: string) => void;
  onRepeatOrder: (order: Order) => void;
  onAddItemsToSubscription: (items: BoxItem[]) => void;
  onToggleKeepSameComposition: (id: string, value: boolean) => void;
  onToggleHasChosenThisWeek: (id: string, value: boolean) => void;
  onViewNutrition: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  subscriptions,
  orders,
  onPauseSubscription,
  onResumeSubscription,
  onChangeDeliverySettings,
  onEditSubscriptionItems,
  onCancelSubscription,
  onRepeatOrder,
  onAddItemsToSubscription,
  onToggleKeepSameComposition,
  onToggleHasChosenThisWeek,
  onViewNutrition
}) => {
  const [activeTab, setActiveTab] = useState<'subscriptions' | 'history'>('subscriptions');
  const [reschedulingSubId, setReschedulingSubId] = useState<string | null>(null);
  const [newDay, setNewDay] = useState<DeliveryDay>('Quarta-feira');
  const [newPeriod, setNewPeriod] = useState<DeliveryPeriod>('Manhã (08h às 12h)');

  // 1. Get active subscription
  const activeSubscription = useMemo(() => {
    return subscriptions.find(s => s.status === 'active');
  }, [subscriptions]);

  // 2. Resolve box preset name
  const getBoxName = (sub: Subscription) => {
    if (sub.boxPresetId === 'custom') {
      return 'Box Customizado';
    }
    const found = BOX_PRESETS.find(p => p.id === sub.boxPresetId);
    return found ? found.name : 'Box Frux';
  };

  // 3. Resolve box image/emoji
  const getBoxEmoji = (sub: Subscription) => {
    if (sub.boxPresetId === 'custom') return '🥬';
    const found = BOX_PRESETS.find(p => p.id === sub.boxPresetId);
    return found ? found.image : '📦';
  };

  // 4. Resolve exact current items in active box
  const currentBoxItems = useMemo(() => {
    if (!activeSubscription) return [];
    if (activeSubscription.customItems && activeSubscription.customItems.length > 0) {
      return activeSubscription.customItems;
    }
    const preset = BOX_PRESETS.find(p => p.id === activeSubscription.boxPresetId);
    return preset ? preset.defaultItems : [];
  }, [activeSubscription]);

  // 5. Calculate Nutrition Report
  const nutritionReport = useMemo(() => {
    if (currentBoxItems.length === 0) return null;

    const nutrientCounts: Record<string, number> = {
      'Vitamina C': 0,
      'Fibras': 0,
      'Ferro': 0,
      'Potássio': 0,
      'Vitamina A': 0
    };

    currentBoxItems.forEach(item => {
      const fullProd = CATALOG_PRODUCTS.find(p => p.id === item.product.id);
      const nutrients = fullProd?.nutrients || item.product.nutrients || [];
      nutrients.forEach(n => {
        if (n in nutrientCounts) {
          nutrientCounts[n] += item.quantity;
        }
      });
    });

    // Rich nutrients (occurrences >= 2)
    const richNutrients = Object.entries(nutrientCounts)
      .filter(([_, count]) => count >= 2)
      .map(([name]) => name);

    // Lacking nutrients (occurrences === 0)
    const lackingNutrients = Object.entries(nutrientCounts)
      .filter(([_, count]) => count === 0)
      .map(([name]) => name);

    // Dynamic product recommendations for lacking nutrients
    const suggestions = lackingNutrients.map(nutrient => {
      const recommendedProduct = CATALOG_PRODUCTS.find(p => p.nutrients?.includes(nutrient));
      return {
        nutrient,
        recommendedProduct
      };
    }).filter(s => s.recommendedProduct !== undefined) as { nutrient: string; recommendedProduct: Product }[];

    return {
      richNutrients,
      lackingNutrients,
      suggestions
    };
  }, [currentBoxItems]);

  // 6. Purchase Stats (Favoritos vs Tempo sem comprar)
  const purchaseStats = useMemo(() => {
    const counts: Record<string, number> = {};
    const productMap: Record<string, Product> = {};

    orders.forEach(order => {
      order.items.forEach(item => {
        counts[item.product.id] = (counts[item.product.id] || 0) + item.quantity;
        productMap[item.product.id] = item.product;
      });
    });

    // Most purchased (top 3)
    const mostPurchased = Object.entries(counts)
      .map(([id, count]) => ({ product: productMap[id], count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);

    // Not bought in a while: bought in the past, but NOT present in the most recent order.
    // Also include some high-value catalog items if they haven't been bought at all.
    const lastOrderProductIds = orders.length > 0 ? orders[0].items.map(i => i.product.id) : [];
    const notBoughtInAWhile = CATALOG_PRODUCTS.filter(prod => {
      const totalPurchasedCount = counts[prod.id] || 0;
      // Has been purchased in the past, but is not in the latest delivery
      return totalPurchasedCount > 0 && !lastOrderProductIds.includes(prod.id);
    }).slice(0, 3);

    return {
      mostPurchased,
      notBoughtInAWhile
    };
  }, [orders]);

  // Handle scheduling updates
  const handleRescheduleSubmit = (subId: string) => {
    onChangeDeliverySettings(subId, newDay, newPeriod);
    setReschedulingSubId(null);
  };

  const getOrderStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'processing': return 'bg-amber-950/60 text-amber-300 border-amber-900/30';
      case 'assembling': return 'bg-green-950/60 text-green-300 border-slate-200';
      case 'shipping': return 'bg-blue-950/60 text-blue-300 border-blue-900/30';
      case 'delivered': return 'bg-slate-900 text-slate-700 border-slate-800/65';
      default: return 'bg-slate-900 text-slate-500';
    }
  };

  const getOrderStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'processing': return 'Aprovado / Pendente';
      case 'assembling': return 'Montando seu Box';
      case 'shipping': return 'Saiu para entrega';
      case 'delivered': return 'Entregue com sucesso';
      default: return status;
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto space-y-6">
      
      {/* 1. INTERACTIVE SYSTEM NOTIFICATION FOR WEEKLY SELECTION */}
      {activeSubscription && !activeSubscription.keepSameComposition && !activeSubscription.hasChosenThisWeek && (
        <div className="bg-gradient-to-br from-[#84CC16] to-green-600 text-white rounded-3xl p-6 shadow-lg relative overflow-hidden space-y-4">
          <div className="flex gap-4 items-start">
            <span className="text-3xl shrink-0 select-none">🔔</span>
            <div className="space-y-1">
              <h4 className="font-display font-black text-[10px] uppercase tracking-wider text-green-950 opacity-80">Aviso da Semana</h4>
              <h3 className="font-black text-base leading-snug">Escolha a composição do seu box!</h3>
              <p className="text-xs text-green-950 font-medium leading-relaxed">
                Falta escolher os produtos do seu box para a entrega de <strong>{activeSubscription.deliveryDay}</strong>.
              </p>
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-1">
            <button
              onClick={() => onToggleKeepSameComposition(activeSubscription.id, true)}
              className="bg-green-950/20 hover:bg-green-950/30 text-green-950 border border-slate-200 text-[11px] font-black px-4 py-2 rounded-xl cursor-pointer"
            >
              Manter composição anterior
            </button>
            <button
              onClick={() => onEditSubscriptionItems(activeSubscription)}
              className="bg-slate-50 hover:bg-black text-white text-[11px] font-black px-5 py-2 rounded-xl shadow-sm cursor-pointer"
            >
              Escolher Itens Agora
            </button>
          </div>
        </div>
      )}

      {/* Tab Switcher (Light styled) */}
      <div className="bg-slate-100 p-2 rounded-2xl flex">
        <button
          onClick={() => setActiveTab('subscriptions')}
          className={`flex-1 py-4 text-center text-sm font-black rounded-xl transition-all cursor-pointer ${
            activeTab === 'subscriptions'
              ? 'bg-green-800 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Minha Assinatura
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-4 text-center text-sm font-black rounded-xl transition-all cursor-pointer ${
            activeTab === 'history'
              ? 'bg-green-800 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Histórico ({orders.length})
        </button>
      </div>

      {activeTab === 'subscriptions' ? (
        /* SUBSCRIPTIONS SECTION */
        <div className="space-y-5">
          {subscriptions.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm p-8 max-w-sm mx-auto">
              <span className="text-4xl block mb-4">🧺</span>
              <h3 className="text-base font-bold text-slate-900">Você ainda não assina um box</h3>
              <p className="text-xs text-slate-700 mt-2 leading-relaxed">
                Nossas assinaturas garantem hortifruti fresco direto da feira na sua porta toda semana, com 10% de desconto fixo e frete grátis!
              </p>
            </div>
          ) : (
            subscriptions.map((sub) => {
              const isRescheduling = reschedulingSubId === sub.id;
              return (
                <div 
                  key={sub.id} 
                  id={`sub-card-${sub.id}`}
                  className={`bg-white rounded-3xl border border-slate-100 shadow-sm transition-all overflow-hidden ${
                    sub.status === 'paused' ? 'border-slate-100 bg-slate-50 opacity-75' : ''
                  }`}
                >
                  {/* Card Main Body */}
                  <div className="p-6 md:p-8 space-y-6">
                    
                    {/* Header: Box title and pricing */}
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex items-center gap-4">
                        <span className="text-3xl w-16 h-16 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center select-none shrink-0">
                          {getBoxEmoji(sub)}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-slate-900 text-base leading-tight">{getBoxName(sub)}</h4>
                            <span className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase shrink-0 ${
                              sub.status === 'active' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {sub.status === 'active' ? 'Ativa' : 'Pausada'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 font-mono font-medium mt-1">Assinatura: {sub.id}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-xs font-bold text-slate-500">Total Semanal</p>
                        <p className="text-2xl font-black text-green-900 font-mono leading-none mt-2">
                          R$ {sub.price.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Keep same composition weekly option */}
                    {sub.status === 'active' && (
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-start gap-2">
                            <RefreshCw className="w-4 h-4 text-[#84CC16] mt-0.5" />
                            <div>
                              <p className="text-xs font-bold text-slate-900">Manter mesma composição</p>
                              <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">Repetir automaticamente os itens anteriores</p>
                            </div>
                          </div>
                          <input
                            type="checkbox"
                            checked={sub.keepSameComposition || false}
                            onChange={(e) => onToggleKeepSameComposition(sub.id, e.target.checked)}
                            className="w-5 h-5 rounded text-[#84CC16] bg-slate-50 border-slate-200 focus:ring-[#84CC16] cursor-pointer"
                          />
                        </div>

                        {sub.keepSameComposition ? (
                          <div className="text-[10px] text-green-200 font-bold bg-green-950/60 border border-slate-200 px-3 py-1.5 rounded-xl">
                            🔄 Composição fixa ativa. Não precisa escolher nada!
                          </div>
                        ) : (
                          <div className="text-[10px] text-amber-200 font-bold bg-amber-950/60 border border-amber-900/30 px-3 py-1.5 rounded-xl flex justify-between items-center gap-2">
                            <span>💡 Você será avisada para escolher seu box semanalmente.</span>
                            {sub.hasChosenThisWeek ? (
                              <span className="text-green-400 font-black shrink-0">✓ Feito!</span>
                            ) : (
                              <button
                                onClick={() => onToggleHasChosenThisWeek(sub.id, true)}
                                className="text-[9px] bg-amber-600 hover:bg-amber-500 text-white font-black px-2.5 py-1 rounded-lg shrink-0 cursor-pointer"
                              >
                                Marcar como escolhido
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Delivery details */}
                    <div className="space-y-3 text-xs text-slate-700 border-t border-slate-200 pt-4">
                      
                      {isRescheduling ? (
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                          <p className="text-[10px] font-bold text-[#84CC16] uppercase tracking-wider">Novo Agendamento</p>
                          <div>
                            <label className="text-[9px] font-bold text-slate-500 block mb-1">Dia de Entrega</label>
                            <select 
                              value={newDay} 
                              onChange={(e) => setNewDay(e.target.value as DeliveryDay)}
                              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg text-xs p-2 focus:outline-none focus:ring-1 focus:ring-[#84CC16]"
                            >
                              <option value="Segunda-feira">Segunda-feira</option>
                              <option value="Quarta-feira">Quarta-feira</option>
                              <option value="Sábado">Sábado</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-[9px] font-bold text-slate-500 block mb-1">Período de Entrega</label>
                            <select 
                              value={newPeriod} 
                              onChange={(e) => setNewPeriod(e.target.value as DeliveryPeriod)}
                              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg text-xs p-2 focus:outline-none focus:ring-1 focus:ring-[#84CC16]"
                            >
                              <option value="Manhã (08h às 12h)">Manhã (08h às 12h)</option>
                              <option value="Tarde (14h às 18h)">Tarde (14h às 18h)</option>
                            </select>
                          </div>
                          <div className="flex gap-2 pt-1.5">
                            <button 
                              onClick={() => handleRescheduleSubmit(sub.id)}
                              className="flex-1 bg-[#84CC16] hover:bg-lime-500 text-white text-xs font-black py-2 rounded-xl cursor-pointer"
                            >
                              Salvar
                            </button>
                            <button 
                              onClick={() => setReschedulingSubId(null)}
                              className="flex-1 bg-slate-100 border border-slate-200 text-slate-800 text-xs font-black py-2 rounded-xl cursor-pointer"
                            >
                              Voltar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                          <div className="space-y-1">
                            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Próximo Envio</p>
                            <p className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                              <Calendar className="w-4 h-4 text-[#84CC16]" />
                              <span>{sub.deliveryDay} ({sub.deliveryPeriod.split(' ')[0]})</span>
                            </p>
                            <p className="text-[9px] font-bold text-[#84CC16] bg-green-950/60 border border-slate-200 px-2.5 py-1 rounded-md inline-block mt-1">
                              🚚 Próxima Entrega: {sub.nextDeliveryDate}
                            </p>
                          </div>

                          <div className="text-left sm:text-right space-y-1">
                            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Endereço</p>
                            <p className="text-[11px] text-slate-800 font-bold">
                              {sub.address.street}, {sub.address.number}
                            </p>
                            <p className="text-[10px] text-slate-500">
                              {sub.address.neighborhood}, SP
                            </p>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* ITEMS PREVIEW LIST inside subscription */}
                    <div className="space-y-2 pt-2 border-t border-slate-200">
                      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Produtos do seu Box ({currentBoxItems.length})</p>
                      <div className="flex flex-wrap gap-1.5 pb-1">
                        {currentBoxItems.map((item) => (
                          <span key={item.product.id} className="text-[10px] font-bold text-slate-800 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg">
                            🥦 {item.quantity}x {item.product.name.split(' ')[0]}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 7. WEEKLY NUTRITIONAL REPORT LINK */}
                    {nutritionReport && sub.status === 'active' && (
                      <div className="bg-gradient-to-br from-[#0a1b0e] to-[#0d2514] rounded-2xl border border-slate-200 p-5 flex items-center justify-between gap-4 mt-4">
                        <div className="flex items-center gap-3">
                          <div className="bg-green-900/50 p-2 rounded-xl">
                            <Heart className="w-5 h-5 text-[#84CC16]" />
                          </div>
                          <div>
                            <h5 className="font-bold text-slate-900 text-sm">Saúde e Nutrição</h5>
                            <p className="text-[10px] text-slate-500 mt-0.5">Veja a análise completa do seu box</p>
                          </div>
                        </div>
                        <button
                          onClick={onViewNutrition}
                          className="bg-green-800 hover:bg-green-700 text-green-100 text-[10px] font-bold px-3 py-2 rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          Ver Relatório
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Actions Bar - with roomy buttons */}
                  <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex gap-3 justify-between items-center flex-wrap">
                    
                    <div className="flex gap-2">
                      {sub.status === 'active' ? (
                        <button
                          onClick={() => onPauseSubscription(sub.id)}
                          className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-300 border border-red-900/30 text-[10px] font-bold rounded-xl flex items-center gap-1 cursor-pointer"
                        >
                          <Pause className="w-3.5 h-3.5" /> Pausar
                        </button>
                      ) : (
                        <button
                          onClick={() => onResumeSubscription(sub.id)}
                          className="px-3 py-2 bg-[#84CC16] text-white text-[10px] font-black rounded-xl flex items-center gap-1 hover:bg-lime-500 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" /> Retomar
                        </button>
                      )}

                      {!isRescheduling && (
                        <button
                          onClick={() => {
                            setNewDay(sub.deliveryDay);
                            setNewPeriod(sub.deliveryPeriod);
                            setReschedulingSubId(sub.id);
                          }}
                          className="px-3 py-2 bg-white border border-slate-200 text-slate-800 text-[10px] font-bold rounded-xl flex items-center gap-1 hover:bg-slate-100 cursor-pointer"
                        >
                          <Calendar className="w-3.5 h-3.5 text-[#84CC16]" /> Reagendar
                        </button>
                      )}
                    </div>

                    <div className="flex gap-2 items-center">
                      <button
                        onClick={() => onEditSubscriptionItems(sub)}
                        className="px-4 py-2 bg-[#84CC16] text-white text-[10px] font-black rounded-xl hover:bg-lime-500 cursor-pointer"
                      >
                        Personalizar Box
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm('Deseja cancelar sua assinatura do box Frux? Não há taxa de cancelamento.')) {
                            onCancelSubscription(sub.id);
                          }
                        }}
                        className="text-[10px] font-black text-red-400 hover:text-red-300 hover:underline cursor-pointer ml-1"
                      >
                        Cancelar
                      </button>
                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* HISTORY SECTION */
        <div className="space-y-5">
          
          {/* STATS FROM PREVIOUS PURCHASES (O QUE MAIS COMPRA / TEMPO QUE NÃO COMPRA) */}
          {orders.length > 0 && (
            <div className="space-y-4 bg-white p-6 rounded-3xl border border-slate-200">
              
              {/* Most Purchased (Favorites) */}
              {purchaseStats.mostPurchased.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#84CC16]" />
                    <h5 className="font-bold text-slate-900 text-[11px] uppercase tracking-wider">O que você mais compra</h5>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {purchaseStats.mostPurchased.map(({ product, count }) => (
                      <div key={product.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-900">
                          🍎 {product.name}
                        </span>
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] text-slate-500 font-mono font-bold">Pediu {count}x</span>
                          {activeSubscription && (
                            <button
                              onClick={() => onAddItemsToSubscription([{ product, quantity: 1 }])}
                              className="bg-slate-100 border border-slate-200 text-[#84CC16] hover:bg-slate-200 font-extrabold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer"
                            >
                              + Adicionar
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Not Bought in a While */}
              {purchaseStats.notBoughtInAWhile.length > 0 && (
                <div className="space-y-2.5 pt-3.5 border-t border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <History className="w-4 h-4 text-amber-400" />
                    <h5 className="font-bold text-slate-900 text-[11px] uppercase tracking-wider">Faz tempo que você não compra</h5>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {purchaseStats.notBoughtInAWhile.map((product) => (
                      <div key={product.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-800">
                          🥬 {product.name}
                        </span>
                        {activeSubscription && (
                          <button
                            onClick={() => onAddItemsToSubscription([{ product, quantity: 1 }])}
                            className="bg-amber-950/60 border border-amber-900/30 text-amber-300 hover:bg-amber-950/80 font-extrabold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer"
                          >
                            Pedir novamente
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

          {orders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 max-w-sm mx-auto">
              <ShoppingBag className="w-12 h-12 text-slate-500 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-900">Nenhum pedido realizado</h3>
              <p className="text-xs text-slate-700 mt-2">
                Aqui aparecerá o histórico de todas as suas entregas avulsas ou automáticas da assinatura.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                  
                  {/* Order header */}
                  <div className="flex justify-between items-start gap-3 border-b border-slate-200 pb-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-green-300 bg-green-950/80 border border-slate-200 px-2 py-0.5 rounded">
                          {order.type === 'subscription_delivery' ? 'Assinatura' : 'Avulso'}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">ID: {order.id}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-xs mt-1.5">{order.boxName}</h4>
                      <p className="text-[9px] text-slate-500 mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>

                    <div className="text-right flex flex-col items-end gap-1 shrink-0">
                      <span className={`text-[9px] font-extrabold px-2.5 py-1 rounded-full border ${getOrderStatusColor(order.status)}`}>
                        {getOrderStatusLabel(order.status)}
                      </span>
                      <p className="font-mono font-bold text-sm text-[#84CC16] mt-1">R$ {order.price.toFixed(2)}</p>
                    </div>
                  </div>

                  {/* Items preview */}
                  <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-[10px] text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    {order.items.map((item) => (
                      <span key={item.product.id} className="whitespace-nowrap">
                        🥦 <strong>{item.quantity}x</strong> {item.product.name.split(' ')[0]}
                      </span>
                    ))}
                  </div>

                  {/* Actions (Allow repeat for ANY order type!) */}
                  <div className="flex justify-between items-center mt-3.5 pt-1 text-[10px] text-slate-500">
                    <p className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-green-500" />
                      <span>{order.address.street.slice(0, 18)}...</span>
                    </p>
                    <button
                      onClick={() => onRepeatOrder(order)}
                      className="text-[10px] font-black text-[#84CC16] hover:text-lime-400 flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Repetir Pedido
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
