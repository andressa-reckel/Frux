import React, { useState, useEffect } from 'react';
import { Logo } from './components/Logo';
import { Catalog } from './components/Catalog';
import { BoxCustomizer } from './components/BoxCustomizer';
import { Checkout } from './components/Checkout';
import { Dashboard } from './components/Dashboard';
import { RecipesSection } from './components/RecipesSection';
import { Profile } from './components/Profile';
import { SupplierPortal } from './components/SupplierPortal';
import { NutritionReport } from './components/NutritionReport';
import { Subscription, Order, BoxPreset, BoxItem, DeliveryDay, DeliveryPeriod } from './types';
import { BOX_PRESETS } from './data';
import { 
  ShoppingBag, 
  Settings, 
  LayoutDashboard, 
  Sparkles, 
  AlertCircle, 
  CheckCircle, 
  User, 
  Phone, 
  MapPin, 
  BookOpen, 
  Smartphone, 
  Laptop, 
  Bell, 
  X, 
  Wifi, 
  Battery, 
  Signal,
  Heart 
} from 'lucide-react';

const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn("Storage access blocked by sandbox iframe:", e);
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("Storage write blocked by sandbox iframe:", e);
    }
  }
};

export default function App() {
  const [currentView, setCurrentView] = useState<'catalog' | 'customizer' | 'dashboard' | 'recipes' | 'profile' | 'supplier' | 'checkout' | 'nutrition'>('catalog');
  
  // User Authentication mock (Personalized for the user Alice)
  const userEmail = "alicertponcio@gmail.com";
  const userName = "Alice Poncio";

  // Modal / Customizer parameters
  const [selectedPresetForCustomizer, setSelectedPresetForCustomizer] = useState<BoxPreset | undefined>(undefined);
  const [isCustomizerSubscription, setIsCustomizerSubscription] = useState<boolean>(true);
  
  // Checkout Modal State
  const [checkoutPreset, setCheckoutPreset] = useState<BoxPreset | undefined>(undefined);
  const [checkoutCustomItems, setCheckoutCustomItems] = useState<BoxItem[] | undefined>(undefined);
  const [checkoutIsSubscription, setCheckoutIsSubscription] = useState<boolean>(true);

  // Core Data State
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Banner Notification State
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Simulated System Push Notification Card State
  const [pushNotification, setPushNotification] = useState<{ id: string; title: string; body: string; emoji: string } | null>(null);

  // Helper to trigger automated transient banner warnings/success messages
  const triggerNotification = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Trigger simulated mobile push notification
  const triggerPushNotification = (title: string, body: string, emoji: string) => {
    setPushNotification({
      id: Math.random().toString(),
      title,
      body,
      emoji
    });
  };

  // 1. Initial State Seed (If local storage is empty, seed 1 active subscription and past orders)
  useEffect(() => {
    const savedSubs = safeLocalStorage.getItem('frux_subscriptions');
    const savedOrders = safeLocalStorage.getItem('frux_orders');

    if (savedSubs && savedOrders) {
      try {
        setSubscriptions(JSON.parse(savedSubs));
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error("Failed to parse saved state:", e);
      }
    } else {
      // Seed realistic active subscription with customized flags
      const seedSub: Subscription = {
        id: 'sub-f3x8a1c9',
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days ago
        boxPresetId: 'box-familia',
        status: 'active',
        price: 98.90,
        deliveryDay: 'Sábado',
        deliveryPeriod: 'Manhã (08h às 12h)',
        frequency: 'weekly',
        address: {
          street: 'Avenida Paulista',
          number: '1000',
          complement: 'Apto 152',
          neighborhood: 'Bela Vista',
          city: 'São Paulo',
          zipCode: '01310100'
        },
        paymentType: 'credit_card',
        cardLastFour: '4242',
        nextDeliveryDate: 'Próximo Sábado',
        keepSameComposition: false,
        hasChosenThisWeek: false
      };

      // Seed past orders
      const seedOrders: Order[] = [
        {
          id: 'ord-v8s2c1a',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
          type: 'subscription_delivery',
          subscriptionId: 'sub-f3x8a1c9',
          boxName: 'Box Frux Família',
          items: BOX_PRESETS[1].defaultItems,
          price: 98.90,
          deliveryDay: 'Sábado',
          deliveryPeriod: 'Manhã (08h às 12h)',
          address: {
            street: 'Avenida Paulista',
            number: '1000',
            complement: 'Apto 152',
            neighborhood: 'Bela Vista',
            city: 'São Paulo',
            zipCode: '01310100'
          },
          paymentType: 'credit_card',
          status: 'delivered'
        },
        {
          id: 'ord-m9x3l2a',
          createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days ago
          type: 'subscription_delivery',
          subscriptionId: 'sub-f3x8a1c9',
          boxName: 'Box Frux Família',
          items: BOX_PRESETS[1].defaultItems,
          price: 98.90,
          deliveryDay: 'Sábado',
          deliveryPeriod: 'Manhã (08h às 12h)',
          address: {
            street: 'Avenida Paulista',
            number: '1000',
            complement: 'Apto 152',
            neighborhood: 'Bela Vista',
            city: 'São Paulo',
            zipCode: '01310100'
          },
          paymentType: 'credit_card',
          status: 'delivered'
        },
        {
          id: 'ord-avulso-1',
          createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(), // 20 days ago
          type: 'single',
          boxName: 'Box Frux Essencial (Avulso)',
          items: BOX_PRESETS[0].defaultItems,
          price: 64.90,
          deliveryDay: 'Quarta-feira',
          deliveryPeriod: 'Tarde (14h às 18h)',
          address: {
            street: 'Avenida Paulista',
            number: '1000',
            complement: 'Apto 152',
            neighborhood: 'Bela Vista',
            city: 'São Paulo',
            zipCode: '01310100'
          },
          paymentType: 'pix',
          status: 'delivered'
        }
      ];

      setSubscriptions([seedSub]);
      setOrders(seedOrders);

      safeLocalStorage.setItem('frux_subscriptions', JSON.stringify([seedSub]));
      safeLocalStorage.setItem('frux_orders', JSON.stringify(seedOrders));
    }
  }, []);

  // Trigger push notification after a tiny delay when app boots up
  useEffect(() => {
    const timer = setTimeout(() => {
      triggerPushNotification(
        "Escolha da semana Frux! 🥑",
        "Alice, toque aqui para definir os itens que quer receber em seu box esta semana.",
        "🧺"
      );
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Save changes helper
  const persistState = (newSubs: Subscription[], newOrders: Order[]) => {
    setSubscriptions(newSubs);
    setOrders(newOrders);
    safeLocalStorage.setItem('frux_subscriptions', JSON.stringify(newSubs));
    safeLocalStorage.setItem('frux_orders', JSON.stringify(newOrders));
  };

  // --- ACTIONS HANDLERS ---

  // Catalog Actions
  const handleSelectPreset = (preset: BoxPreset, customize: boolean) => {
    if (customize) {
      setSelectedPresetForCustomizer(preset);
      setIsCustomizerSubscription(true);
      setCurrentView('customizer');
    } else {
      setCheckoutPreset(preset);
      setCheckoutCustomItems(undefined);
      setCheckoutIsSubscription(true);
      setCurrentView('checkout');
    }
  };

  const handleCustomFromScratch = () => {
    setSelectedPresetForCustomizer(undefined);
    setIsCustomizerSubscription(true);
    setCurrentView('customizer');
  };

  // Customizer Actions
  const handleSaveCustomizedBox = (customItems: BoxItem[]) => {
    setCheckoutPreset(selectedPresetForCustomizer);
    setCheckoutCustomItems(customItems);
    setCheckoutIsSubscription(isCustomizerSubscription);
    setCurrentView('checkout');
  };

  // Checkout Success Completion Handler
  const handleCheckoutComplete = (newSubscription: Subscription | null, newOrder: Order | null) => {
    const updatedSubs = [...subscriptions];
    const updatedOrders = [newOrder!, ...orders]; // Prepends newest order

    if (newSubscription) {
      // Set defaults for composition selection
      newSubscription.keepSameComposition = false;
      newSubscription.hasChosenThisWeek = true;
      updatedSubs.push(newSubscription);
      triggerNotification(`Sua assinatura do ${newSubscription.boxPresetId === 'custom' ? 'Box Customizado' : 'Box Preset'} foi ativada!`, 'success');
    } else if (newOrder) {
      triggerNotification(`Seu pedido avulso foi registrado com sucesso!`, 'success');
    }

    persistState(updatedSubs, updatedOrders);
    setCurrentView('dashboard');
  };

  // Dashboard Subscriptions Management Actions
  const handlePauseSubscription = (id: string) => {
    const updated = subscriptions.map(sub => {
      if (sub.id === id) {
        return { ...sub, status: 'paused' as const };
      }
      return sub;
    });
    persistState(updated, orders);
    triggerNotification('Assinatura pausada com sucesso. As próximas entregas estão suspensas.', 'warning');
  };

  const handleResumeSubscription = (id: string) => {
    const updated = subscriptions.map(sub => {
      if (sub.id === id) {
        return { ...sub, status: 'active' as const };
      }
      return sub;
    });
    persistState(updated, orders);
    triggerNotification('Sua assinatura foi reativada com sucesso! Suas caixas semanais voltaram.', 'success');
  };

  const handleChangeDeliverySettings = (id: string, day: DeliveryDay, period: DeliveryPeriod) => {
    const updated = subscriptions.map(sub => {
      if (sub.id === id) {
        return { ...sub, deliveryDay: day, deliveryPeriod: period };
      }
      return sub;
    });
    persistState(updated, orders);
    triggerNotification(`Agendamento de entrega alterado para todas as ${day}s no período da ${period.split(' ')[0]}.`, 'success');
  };

  const handleEditSubscriptionItems = (subscription: Subscription) => {
    const preset = BOX_PRESETS.find(p => p.id === subscription.boxPresetId);
    setSelectedPresetForCustomizer(preset);
    setIsCustomizerSubscription(true);
    setCurrentView('customizer');
    triggerNotification('Altere os itens da sua próxima entrega semanal!', 'info');
  };

  const handleCancelSubscription = (id: string) => {
    const updated = subscriptions.filter(sub => sub.id !== id);
    persistState(updated, orders);
    triggerNotification('Sua assinatura foi cancelada. Sentiremos sua falta!', 'info');
  };

  const handleRepeatOrder = (order: Order) => {
    // Allows repeating any order!
    setCheckoutPreset(undefined);
    setCheckoutCustomItems(order.items);
    setCheckoutIsSubscription(false);
    setCurrentView('checkout');
    triggerNotification('Seus itens foram carregados para checkout rápido!', 'success');
  };

  // 2. Weekly Choice Subscription Toggles
  const handleToggleKeepSameComposition = (id: string, value: boolean) => {
    const updated = subscriptions.map(sub => {
      if (sub.id === id) {
        return { ...sub, keepSameComposition: value };
      }
      return sub;
    });
    persistState(updated, orders);
    triggerNotification(
      value 
        ? 'Sua assinatura foi configurada para manter sempre a mesma composição de itens.' 
        : 'Você receberá avisos semanais para escolher sua composição de produtos!',
      'info'
    );
  };

  const handleToggleHasChosenThisWeek = (id: string, value: boolean) => {
    const updated = subscriptions.map(sub => {
      if (sub.id === id) {
        return { ...sub, hasChosenThisWeek: value };
      }
      return sub;
    });
    persistState(updated, orders);
    if (value) {
      triggerNotification('Obrigado! Sua escolha semanal foi registrada com sucesso.', 'success');
    }
  };

  // 3. Merging dynamic ingredients to the active subscription
  const handleAddItemsToSubscription = (itemsToAdd: BoxItem[]) => {
    const activeSub = subscriptions.find(s => s.status === 'active');
    if (!activeSub) {
      triggerNotification('Você precisa ter uma assinatura ativa para personalizar seu box semanal!', 'warning');
      return;
    }

    let currentItems: BoxItem[] = [];
    if (activeSub.customItems && activeSub.customItems.length > 0) {
      currentItems = [...activeSub.customItems];
    } else {
      const preset = BOX_PRESETS.find(p => p.id === activeSub.boxPresetId);
      if (preset) {
        currentItems = [...preset.defaultItems];
      }
    }

    const merged = [...currentItems];
    itemsToAdd.forEach(itemToAdd => {
      const existingIndex = merged.findIndex(i => i.product.id === itemToAdd.product.id);
      if (existingIndex > -1) {
        merged[existingIndex] = {
          ...merged[existingIndex],
          quantity: merged[existingIndex].quantity + itemToAdd.quantity
        };
      } else {
        merged.push(itemToAdd);
      }
    });

    const newPrice = merged.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    const updatedSubs = subscriptions.map(sub => {
      if (sub.id === activeSub.id) {
        return {
          ...sub,
          boxPresetId: 'custom',
          customItems: merged,
          price: Number(newPrice.toFixed(2)),
          hasChosenThisWeek: true // Automatically marked as selected
        };
      }
      return sub;
    });

    persistState(updatedSubs, orders);
    triggerNotification('Seu Box Semanal foi atualizado com os novos produtos!', 'success');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased font-sans flex flex-col">
      {/* --- BRAND HEADER --- */}
      <header className="bg-white border-b border-slate-100 shrink-0 sticky top-0 z-40">
        <div className="px-5 py-4 flex items-center justify-between">
          <div 
            onClick={() => setCurrentView('catalog')}
            className="cursor-pointer"
          >
            <Logo size="xs" showSubtitle={false} showFooter={false} isDark={false} />
          </div>

          {/* Profile badge */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700 hidden xs:inline">{userName.split(' ')[0]}</span>
            <button
              onClick={() => setCurrentView('profile')}
              className="w-8 h-8 rounded-full bg-green-100 text-green-900 border border-green-200 flex items-center justify-center font-bold text-xs shadow-inner select-none cursor-pointer"
            >
              AP
            </button>
          </div>
        </div>
      </header>

      {/* --- MAIN APP VIEWS PANELS --- */}
      <div className="flex-1 overflow-y-auto bg-white p-4 sm:p-6 pb-28">
        
        {currentView === 'catalog' && (
          <Catalog
            onSelectPreset={handleSelectPreset}
            onCustomFromScratch={handleCustomFromScratch}
            onViewDashboard={() => setCurrentView('dashboard')}
            onViewNutrition={() => setCurrentView('nutrition')}
          />
        )}

        {currentView === 'customizer' && (
          <BoxCustomizer
            preset={selectedPresetForCustomizer}
            isSubscription={isCustomizerSubscription}
            onCancel={() => setCurrentView('catalog')}
            onSave={handleSaveCustomizedBox}
          />
        )}

        {currentView === 'dashboard' && (
          <Dashboard
            subscriptions={subscriptions}
            orders={orders}
            onPauseSubscription={handlePauseSubscription}
            onResumeSubscription={handleResumeSubscription}
            onChangeDeliverySettings={handleChangeDeliverySettings}
            onEditSubscriptionItems={handleEditSubscriptionItems}
            onCancelSubscription={handleCancelSubscription}
            onRepeatOrder={handleRepeatOrder}
            onAddItemsToSubscription={handleAddItemsToSubscription}
            onToggleKeepSameComposition={handleToggleKeepSameComposition}
            onToggleHasChosenThisWeek={handleToggleHasChosenThisWeek}
            onViewNutrition={() => setCurrentView('nutrition')}
          />
        )}

        {currentView === 'recipes' && (
          <RecipesSection
            subscriptions={subscriptions}
            orders={orders}
            onAddItemsToSubscription={handleAddItemsToSubscription}
            onNavigateToCustomizer={() => {
              setSelectedPresetForCustomizer(undefined);
              setIsCustomizerSubscription(true);
              setCurrentView('customizer');
            }}
          />
        )}
        
        {/* Profile Section (Needs implementation) */}
        {currentView === 'profile' && (
          <Profile />
        )}
        
        {currentView === 'nutrition' && (
          <NutritionReport
            subscription={subscriptions.find(s => s.status === 'active') || subscriptions[0]}
            onBack={() => setCurrentView('dashboard')}
            onAddItemsToSubscription={handleAddItemsToSubscription}
          />
        )}

        {currentView === 'supplier' && (
          <SupplierPortal />
        )}
        {currentView === 'checkout' && (
          <Checkout
            preset={checkoutPreset}
            customItems={checkoutCustomItems}
            initialIsSubscription={checkoutIsSubscription}
            onClose={() => setCurrentView('catalog')}
            onComplete={handleCheckoutComplete}
          />
        )}
      </div>

      {/* --- BOTTOM NAVIGATION BAR --- */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-4 pt-3 pb-6 sm:pb-3 flex justify-around items-center z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <button onClick={() => setCurrentView('catalog')} className={`flex flex-col items-center gap-1 py-1 px-3.5 ${currentView === 'catalog' ? 'text-green-700' : 'text-slate-500'} hover:scale-105 active:scale-95 transition-transform`}> <ShoppingBag className="w-5 h-5" /> <span className="text-[10px] font-bold">Home</span></button>
        <button onClick={() => setCurrentView('recipes')} className={`flex flex-col items-center gap-1 py-1 px-3.5 ${currentView === 'recipes' ? 'text-green-700' : 'text-slate-500'} hover:scale-105 active:scale-95 transition-transform`}> <BookOpen className="w-5 h-5" /> <span className="text-[10px] font-bold">Receitas</span></button>
        <button onClick={() => { setCurrentView('customizer'); setSelectedPresetForCustomizer(undefined); setIsCustomizerSubscription(true); }} className={`flex flex-col items-center gap-1 py-1 px-3.5 ${currentView === 'customizer' ? 'text-green-700' : 'text-slate-500'} hover:scale-105 active:scale-95 transition-transform`}> <Settings className="w-5 h-5" /> <span className="text-[10px] font-bold">Box</span></button>
        <button onClick={() => setCurrentView('nutrition')} className={`flex flex-col items-center gap-1 py-1 px-3.5 ${currentView === 'nutrition' ? 'text-green-700' : 'text-slate-500'} hover:scale-105 active:scale-95 transition-transform`}> <Heart className="w-5 h-5" /> <span className="text-[10px] font-bold">Saúde</span></button>
        <button onClick={() => setCurrentView('dashboard')} className={`flex flex-col items-center gap-1 py-1 px-3.5 ${currentView === 'dashboard' ? 'text-green-700' : 'text-slate-500'} hover:scale-105 active:scale-95 transition-transform`}> <LayoutDashboard className="w-5 h-5" /> <span className="text-[10px] font-bold">Painel</span></button>
      </nav>
    </div>
  );
}
