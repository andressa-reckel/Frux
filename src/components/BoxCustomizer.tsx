import React, { useState, useMemo } from 'react';
import { Product, BoxItem, BoxPreset } from '../types';
import { CATALOG_PRODUCTS } from '../data';
import { Plus, Minus, Search, Leaf, ShoppingBag, ChevronRight, Sparkles, HelpCircle } from 'lucide-react';

interface BoxCustomizerProps {
  preset?: BoxPreset;
  onSave: (items: BoxItem[]) => void;
  onCancel: () => void;
  isSubscription: boolean;
}

export const BoxCustomizer: React.FC<BoxCustomizerProps> = ({
  preset,
  onSave,
  onCancel,
  isSubscription
}) => {
  // Initialize items from preset defaults, or empty array if custom
  const [items, setItems] = useState<BoxItem[]>(() => {
    if (preset) {
      // Create a deep copy of default items
      return preset.defaultItems.map(item => ({ ...item }));
    }
    return [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Categories list
  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'fruta', name: 'Frutas' },
    { id: 'legume', name: 'Legumes' },
    { id: 'verdura', name: 'Verduras' },
    { id: 'tempero', name: 'Temperos & Ervas' }
  ];

  // Map product quantities in current configuration for easy access
  const productQuantityMap = useMemo(() => {
    const map: Record<string, number> = {};
    items.forEach(item => {
      map[item.product.id] = item.quantity;
    });
    return map;
  }, [items]);

  // Adjust product quantity
  const handleQuantityChange = (product: Product, delta: number) => {
    setItems(prevItems => {
      const existingIndex = prevItems.findIndex(item => item.product.id === product.id);

      if (existingIndex > -1) {
        const newQuantity = prevItems[existingIndex].quantity + delta;
        if (newQuantity <= 0) {
          // Remove item if quantity is 0 or less
          return prevItems.filter(item => item.product.id !== product.id);
        } else {
          // Update quantity
          const updated = [...prevItems];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: newQuantity
          };
          return updated;
        }
      } else if (delta > 0) {
        // Add new item
        return [...prevItems, { product, quantity: delta }];
      }
      return prevItems;
    });
  };

  // Filter catalog based on search and category tab
  const filteredProducts = useMemo(() => {
    return CATALOG_PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (product.description?.toLowerCase() || '').includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Calculate totals
  const totalItemsCount = useMemo(() => {
    return items.reduce((acc, item) => acc + item.quantity, 0);
  }, [items]);

  const totalCost = useMemo(() => {
    // If it's a fixed preset, and we haven't added custom extra items, use the preset price.
    // However, to make it realistic, we calculate price based on items. Or, we can set a flat rate
    // for standard sizes up to their limit, and any additional item adds to the total.
    // Let's implement an elegant pricing rule:
    // If it's a preset:
    // - Up to the preset itemsCount: covered by the flat box price!
    // - Additional items: cost their catalog price.
    // If it's custom from scratch: sum of all catalog items.
    
    if (preset) {
      const basePrice = isSubscription ? preset.priceSubscription : preset.priceSingle;
      const baseItemsLimit = preset.itemsCount;
      
      if (totalItemsCount <= baseItemsLimit) {
        return basePrice;
      } else {
        // Find items in excess. We sort items by price ascending so the user gets the cheapest as part of the box,
        // and only pays for the premium extras! This is super customer-friendly!
        const sortedItems = [...items].sort((a, b) => a.product.price - b.product.price);
        let itemsAllocated = 0;
        let extraCost = 0;
        
        for (const item of sortedItems) {
          for (let i = 0; i < item.quantity; i++) {
            if (itemsAllocated < baseItemsLimit) {
              itemsAllocated++;
            } else {
              extraCost += item.product.price;
            }
          }
        }
        return basePrice + extraCost;
      }
    } else {
      // Custom box: Sum of items with a 10% discount if it's subscribed
      const sum = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
      return isSubscription ? sum * 0.9 : sum;
    }
  }, [items, preset, totalItemsCount, isSubscription]);

  // Handle saving the customized box
  const handleCheckout = () => {
    if (items.length === 0) return;
    onSave(items);
  };

  const getEmojiForCategory = (category: string) => {
    switch (category) {
      case 'fruta': return '🍎';
      case 'legume': return '🥕';
      case 'verdura': return '🥬';
      case 'tempero': return '🌿';
      default: return '📦';
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row">
      
      {/* Left side: Item catalog to add/remove */}
      <div className="flex-1 flex flex-col p-4 sm:p-8 border-b md:border-b-0 md:border-r border-slate-100">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="p-2.5 rounded-lg bg-green-50 border border-green-100 text-green-800">
              <Sparkles className="w-5 h-5" />
            </span>
            <h2 className="text-2xl font-display font-black text-slate-900">
              {preset ? `Personalizar: ${preset.name}` : 'Monte seu Box do Zero'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600">
            {preset 
              ? `Adicione ou remova itens. Seu box inclui até ${preset.itemsCount} variedades na tarifa fixa!` 
              : 'Selecione e monte sua feira semanal sob medida.'}
          </p>
        </div>

        {/* Search & Tabs */}
        <div className="space-y-4 mb-6">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar fruta, legume, tempero..."
              className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-100 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-all text-slate-900 placeholder-slate-400 font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-3 rounded-xl text-sm font-black whitespace-nowrap transition-all border cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-green-800 text-white border-transparent shadow-sm'
                    : 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of Products */}
        <div className="flex-1 pr-1 space-y-3">
          {filteredProducts.length === 0 ? (
                   <div className="text-center py-20">
                    <ShoppingBag className="w-16 h-16 text-slate-700 mx-auto mb-6" />
                    <p className="text-slate-900 text-lg font-bold">Nenhum produto encontrado</p>
                    <p className="text-sm text-slate-500 mt-2">Experimente buscar por outros termos.</p>
                  </div>
          ) : (
            filteredProducts.map((product) => {
              const qty = productQuantityMap[product.id] || 0;
              return (
                <div
                  key={product.id}
                  id={`product-card-${product.id}`}
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    qty > 0 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-slate-100 bg-white hover:border-green-100 hover:bg-green-50'
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <span className="text-3xl w-16 h-16 bg-green-50 border border-green-100 rounded-2xl flex items-center justify-center shrink-0 select-none">
                      {getEmojiForCategory(product.category)}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">{product.name}</h4>
                      <p className="text-sm text-slate-600 mt-1">
                        {product.unit} • <span className="font-mono text-green-800 font-bold">R$ {product.price.toFixed(2)}</span>
                      </p>
                    </div>
                  </div>

                  {/* Quantity Controls - Much larger targets for mobile comfort */}
                  <div className="flex items-center gap-4">
                    {qty > 0 ? (
                      <>
                        <button
                          onClick={() => handleQuantityChange(product, -1)}
                          className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 shadow-sm transition-all cursor-pointer text-lg font-bold"
                        >
                          <Minus className="w-5 h-5 text-green-800" />
                        </button>
                        <span className="font-extrabold text-base text-slate-900 w-8 text-center font-mono">
                          {qty}
                        </span>
                      </>
                    ) : null}
                    <button
                      onClick={() => handleQuantityChange(product, 1)}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm transition-all cursor-pointer text-lg font-bold ${
                        qty > 0
                          ? 'bg-green-800 text-white hover:bg-green-900 font-extrabold'
                          : 'bg-green-50 text-green-800 border border-green-100 hover:bg-green-100'
                      }`}
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right side: Summary / Cart breakdown */}
      <div className="w-full md:w-85 bg-white p-4 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-100">
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-5 border-b border-slate-100 pb-4 shrink-0">
            <h3 className="font-display font-black text-slate-900 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-green-800" />
              Seu Box
            </h3>
            <span className="bg-green-50 text-green-800 border border-green-100 text-xs px-3 py-1.5 rounded-full font-extrabold">
              {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'itens'}
            </span>
          </div>

          {/* Chosen Items List */}
          <div className="flex-1 space-y-3.5 pr-1 pb-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 py-12">
                <Leaf className="w-12 h-12 mb-3 stroke-1 text-green-200" />
                <p className="text-sm font-bold text-slate-900">Seu box está vazio</p>
                <p className="text-xs text-slate-500 mt-1">Selecione produtos ao lado.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-center text-xs bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-xs">
                    <div>
                      <span className="font-extrabold text-green-800">{item.quantity}x</span>{' '}
                      <span className="text-slate-900 font-semibold">{item.product.name}</span>
                    </div>
                    <div className="text-right shrink-0 ml-2">
                      <p className="font-mono text-slate-600 font-bold">
                        R$ {(item.product.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => handleQuantityChange(item.product, -item.quantity)}
                        className="text-[11px] text-red-500 hover:text-red-600 hover:underline font-bold mt-0.5 cursor-pointer"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pricing Rules info box */}
          {preset && (
            <div className="mt-3 p-4 bg-green-50 rounded-xl border border-green-100 text-xs text-green-800 shrink-0">
              <div className="flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Franquia do Box:</p>
                  <p className="text-slate-700 mt-1 leading-relaxed">
                    Até <strong>{preset.itemsCount} itens</strong> estão inclusos no preço fixo do box! Itens extras serão cobrados à parte.
                  </p>
                  {totalItemsCount > preset.itemsCount && (
                    <p className="text-green-800 font-extrabold mt-1.5 flex items-center gap-1">
                      ⚡ Você selecionou {totalItemsCount - preset.itemsCount} itens extras.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pricing & Actions */}
        <div className="mt-5 pt-5 border-t border-slate-100 shrink-0">
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Subtotal dos Itens</span>
              <span className="font-mono text-slate-900">R$ {items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0).toFixed(2)}</span>
            </div>
            {preset && (
              <div className="flex justify-between text-xs text-green-800 font-bold">
                <span>Desconto Franquia</span>
                <span>Ativo</span>
              </div>
            )}
            <div className="flex justify-between items-end border-t border-slate-100 pt-3 mt-3">
              <span className="text-sm font-bold text-slate-900">Total do Box</span>
              <div className="text-right">
                <span className="text-2xl font-display font-black text-green-900 font-mono">
                  R$ {totalCost.toFixed(2)}
                </span>
                <span className="block text-[10px] text-slate-500 mt-0.5 font-bold">
                  {isSubscription ? '/entrega semanal' : 'compra única'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 py-3 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 text-xs font-black rounded-xl transition-all cursor-pointer"
            >
              Voltar
            </button>
            <button
              onClick={handleCheckout}
              disabled={items.length === 0}
              className={`flex-2 py-3 text-xs font-black rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer ${
                items.length === 0
                  ? 'bg-slate-100 text-slate-500 border border-slate-200 cursor-not-allowed shadow-none'
                  : 'bg-green-800 text-white hover:bg-green-900'
              }`}
            >
              Confirmar Box <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
