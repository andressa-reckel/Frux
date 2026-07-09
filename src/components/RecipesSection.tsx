import React, { useState, useMemo } from 'react';
import { Recipe, Subscription, Order, BoxItem, Product } from '../types';
import { RECIPES, CATALOG_PRODUCTS } from '../data';
import { ChefHat, Clock, Sparkles, Plus, Check, ArrowRight, Heart, Utensils, Apple, HelpCircle, Flame } from 'lucide-react';

interface RecipesSectionProps {
  subscriptions: Subscription[];
  orders: Order[];
  onAddItemsToSubscription: (items: BoxItem[]) => void;
  onNavigateToCustomizer: () => void;
}

export const RecipesSection: React.FC<RecipesSectionProps> = ({
  subscriptions,
  orders,
  onAddItemsToSubscription,
  onNavigateToCustomizer
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'todos' | 'salada' | 'sopa' | 'suco' | 'acompanhamento'>('todos');
  const [activeRecipeId, setActiveRecipeId] = useState<string | null>(null);

  // 1. Resolve Active Subscription
  const activeSubscription = useMemo(() => {
    return subscriptions.find(s => s.status === 'active');
  }, [subscriptions]);

  // 2. Resolve Purchased Product IDs (from previous orders)
  const purchasedProductIds = useMemo(() => {
    const ids = new Set<string>();
    orders.forEach(order => {
      order.items.forEach(item => {
        ids.add(item.product.id);
      });
    });
    return Array.from(ids);
  }, [orders]);

  // 3. Reverse Suggestion: Smart Pairing Combinations based on previous purchases
  const smartSuggestions = useMemo(() => {
    if (purchasedProductIds.length === 0) return [];

    const matches = RECIPES.map(recipe => {
      const acquired: string[] = [];
      const missing: { productId: string; quantity: number }[] = [];

      recipe.ingredients.forEach(ing => {
        if (purchasedProductIds.includes(ing.productId)) {
          const prod = CATALOG_PRODUCTS.find(p => p.id === ing.productId);
          if (prod) acquired.push(prod.name);
        } else {
          missing.push(ing);
        }
      });

      return {
        recipe,
        acquired,
        missing,
        matchCount: acquired.length,
        totalCount: recipe.ingredients.length
      };
    })
    .filter(item => item.matchCount > 0 && item.missing.length > 0) // Overlap exists, but not complete
    .sort((a, b) => b.matchCount - a.matchCount); // Sort by highest match count

    return matches;
  }, [purchasedProductIds]);

  // 4. Handle adding recipe ingredients to box
  const handleAddRecipeIngredients = (recipe: Recipe) => {
    const boxItems: BoxItem[] = recipe.ingredients.map(ing => {
      const product = CATALOG_PRODUCTS.find(p => p.id === ing.productId) || CATALOG_PRODUCTS[0];
      return {
        product,
        quantity: ing.quantity
      };
    });

    onAddItemsToSubscription(boxItems);
  };

  // 5. Handle adding single suggestion ingredient to box
  const handleAddSingleProduct = (productId: string) => {
    const product = CATALOG_PRODUCTS.find(p => p.id === productId);
    if (product) {
      onAddItemsToSubscription([{ product, quantity: 1 }]);
    }
  };

  const filteredRecipes = useMemo(() => {
    if (selectedCategory === 'todos') return RECIPES;
    return RECIPES.filter(r => r.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-6">
      
      {/* HEADER SECTION */}
      <div className="text-center max-w-md mx-auto space-y-1">
        <span className="text-4xl block mb-2 select-none">👩‍🍳</span>
        <h3 className="text-3xl font-display font-black text-slate-900">Sugestões de Receitas</h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Escolha uma receita saudável e adicione os ingredientes direto no seu box semanal de forma 100% integrada!
        </p>
      </div>

      {/* REVERSE RECOMMENDATION SYSTEM (RECOMPOSITIONS BASED ON PURCHASES) */}
      {smartSuggestions.length > 0 && (
        <div className="bg-green-50 border border-green-100 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-[#84CC16] animate-pulse" />
            <div>
              <h4 className="font-display font-black text-slate-900 text-base">Combinações Inteligentes</h4>
              <p className="text-xs text-green-800 font-bold">Sugerido com base nas suas compras anteriores de hortifruti</p>
            </div>
          </div>

          <div className="space-y-4">
            {smartSuggestions.slice(0, 1).map(({ recipe, acquired, missing }) => {
              // Calculate total missing price
              const missingPrice = missing.reduce((sum, ing) => {
                const prod = CATALOG_PRODUCTS.find(p => p.id === ing.productId);
                return sum + (prod ? prod.price * ing.quantity : 0);
              }, 0);

              return (
                <div key={recipe.id} className="bg-[#16271a] rounded-2xl p-5 border border-green-950/40 space-y-4">
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl select-none">{recipe.imageEmoji}</span>
                      <div>
                        <h5 className="font-bold text-slate-900 text-sm">{recipe.name}</h5>
                        <p className="text-xs text-slate-500 mt-1">{recipe.benefits}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-green-800 bg-green-100 border border-green-200 px-3 py-1 rounded-full font-mono shrink-0">
                      Falta pouco!
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-200 leading-relaxed">
                    Você já comprou <span className="font-bold text-[#84CC16]">{acquired.join(', ')}</span> recentemente! Complete com os itens abaixo para preparar esta receita:
                  </p>

                  {/* Missing items display list */}
                  <div className="grid grid-cols-1 gap-2 pt-1">
                    {missing.map((ing) => {
                      const prod = CATALOG_PRODUCTS.find(p => p.id === ing.productId);
                      if (!prod) return null;
                      return (
                        <div key={prod.id} className="flex justify-between items-center bg-[#122116] p-3 rounded-xl border border-green-950/40 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="text-[#84CC16] font-bold font-mono">+{ing.quantity}</span>
                            <div>
                              <p className="font-bold text-slate-100">{prod.name}</p>
                              <p className="text-[9px] text-slate-400 mt-0.5">{prod.unit}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleAddSingleProduct(prod.id)}
                            className="bg-[#16271a] border border-green-900/30 text-[#84CC16] hover:bg-[#1e3423] font-black text-[11px] py-1.5 px-3 rounded-xl flex items-center gap-1 shadow-2xs cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" /> R$ {prod.price.toFixed(2)}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {activeSubscription ? (
                    <div className="pt-2 flex justify-between items-center gap-3 border-t border-green-950/40">
                      <p className="text-[10px] text-slate-400 font-bold">
                        Adicionar todos os faltantes por <strong className="text-[#84CC16] font-mono">R$ {missingPrice.toFixed(2)}</strong>
                      </p>
                      <button
                        onClick={() => {
                          const boxItems = missing.map(ing => {
                            const product = CATALOG_PRODUCTS.find(p => p.id === ing.productId)!;
                            return { product, quantity: ing.quantity };
                          });
                          onAddItemsToSubscription(boxItems);
                        }}
                        className="bg-[#84CC16] hover:bg-lime-500 text-[#0c140d] font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                      >
                        <Utensils className="w-3.5 h-3.5 shrink-0" /> Completar Cesta
                      </button>
                    </div>
                  ) : (
                    <p className="text-[10px] text-amber-300 bg-amber-950/40 border border-amber-900/30 p-2.5 rounded-xl text-center font-semibold">
                      ⚠️ Ative uma assinatura no painel para incluir estes itens automaticamente!
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* RECIPE CATEGORY SELECTOR */}
      <div className="bg-slate-100 p-1.5 rounded-2xl flex overflow-x-auto scrollbar-none scroll-smooth">
        {(['todos', 'salada', 'sopa', 'suco', 'acompanhamento'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2.5 rounded-xl text-xs font-black whitespace-nowrap transition-all cursor-pointer flex-1 text-center ${
              selectedCategory === cat
                ? 'bg-green-800 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {cat === 'todos' ? '📋 Todos' : ''}
            {cat === 'salada' ? '🥗 Saladas' : ''}
            {cat === 'sopa' ? '🍲 Sopas' : ''}
            {cat === 'suco' ? '🥤 Sucos' : ''}
            {cat === 'acompanhamento' ? '🍳 Acompanhamentos' : ''}
          </button>
        ))}
      </div>

      {/* RECIPES LIST */}
      <div className="grid grid-cols-1 gap-4">
        {filteredRecipes.map((recipe) => {
          const isOpen = activeRecipeId === recipe.id;

          return (
            <div
              key={recipe.id}
              className={`bg-white rounded-3xl border shadow-sm transition-all overflow-hidden ${
                isOpen ? 'border-green-200' : 'border-slate-100 hover:border-green-100'
              }`}
            >
              <div 
                onClick={() => setActiveRecipeId(isOpen ? null : recipe.id)}
                className="p-5 flex items-center justify-between gap-3 cursor-pointer select-none"
              >
                <div className="flex items-center gap-3">
                  <span className="text-4xl w-16 h-16 rounded-3xl bg-green-50 border border-green-100 flex items-center justify-center shrink-0">
                    {recipe.imageEmoji}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base leading-tight">{recipe.name}</h4>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-600 font-bold">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-green-800" /> {recipe.prepTime}
                      </span>
                      <span>•</span>
                      <span>{recipe.difficulty}</span>
                      <span>•</span>
                      <span className="text-green-800 bg-green-50 border border-green-100 px-3 py-1 rounded-md">
                        {recipe.nutrients.join(', ')}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-slate-600 p-1">
                  <span className={`block transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
              </div>

              {/* Expandable Recipe Detail */}
              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50/50 p-5 space-y-5 text-xs">
                  {/* Benefits */}
                  <div className="bg-[#0a1a0f] text-slate-200 p-4 rounded-2xl border border-green-900/40 flex items-start gap-2.5">
                    <Heart className="w-4.5 h-4.5 text-[#84CC16] shrink-0 mt-0.5 fill-[#84CC16]/10" />
                    <div>
                      <p className="font-extrabold text-[11px] text-slate-100">Benefício Saudável</p>
                      <p className="text-[10px] text-slate-300 leading-relaxed mt-1">{recipe.benefits}</p>
                    </div>
                  </div>

                  {/* Ingredients needed */}
                  <div className="space-y-2.5">
                    <p className="font-black text-[#84CC16] uppercase text-[10px] tracking-wider">Ingredientes Necessários</p>
                    <div className="grid grid-cols-1 gap-1.5">
                      {recipe.ingredients.map((ing) => {
                        const prod = CATALOG_PRODUCTS.find(p => p.id === ing.productId);
                        return (
                          <div key={ing.productId} className="flex justify-between items-center bg-[#122116] p-3 rounded-xl border border-green-950/40">
                            <span className="text-[11px] text-slate-200 font-bold">
                              🥗 <strong className="text-white font-extrabold">{ing.quantity}x</strong> {ing.customNote || prod?.name}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400 font-bold">
                              {prod ? `R$ ${prod.price.toFixed(2)}` : ''}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cooking Instructions */}
                  <div className="space-y-2.5">
                    <p className="font-black text-[#84CC16] uppercase text-[10px] tracking-wider">Modo de Preparo</p>
                    <ol className="space-y-2 pl-3 list-decimal text-slate-300 text-[11px] leading-relaxed font-medium">
                      {recipe.instructions.map((step, idx) => (
                        <li key={idx} className="pl-1">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Action block to add recipe to box */}
                  <div className="pt-4 border-t border-green-950/40 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div className="text-left">
                      <p className="text-[10px] text-slate-400 font-bold">Composição para 1 porção</p>
                      <p className="text-xs text-slate-200 mt-0.5">
                        Total da receita: <strong className="text-[#84CC16] font-mono font-black">
                          R$ {recipe.ingredients.reduce((sum, ing) => {
                            const prod = CATALOG_PRODUCTS.find(p => p.id === ing.productId);
                            return sum + (prod ? prod.price * ing.quantity : 0);
                          }, 0).toFixed(2)}
                        </strong>
                      </p>
                    </div>

                    {activeSubscription ? (
                      <button
                        onClick={() => handleAddRecipeIngredients(recipe)}
                        className="w-full sm:w-auto bg-[#84CC16] hover:bg-lime-500 text-[#0c140d] font-black text-xs px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                      >
                        <Plus className="w-4 h-4" /> Adicionar Receita ao Box
                      </button>
                    ) : (
                      <button
                        onClick={onNavigateToCustomizer}
                        className="w-full sm:w-auto bg-[#84CC16] hover:bg-lime-500 text-[#143E1C] font-black text-xs px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                      >
                        Monte seu Box com esta Receita <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
