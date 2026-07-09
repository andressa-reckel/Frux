import React, { useState, useMemo } from 'react';
import { BoxPreset, BoxItem, Address, DeliveryDay, DeliveryPeriod, PaymentType, PaymentCard, Subscription, Order } from '../types';
import { Calendar, Truck, CreditCard, ShieldCheck, CheckCircle2, QrCode, Sparkles, X, ChevronRight, HelpCircle, MapPin } from 'lucide-react';

interface SubscriptionModalProps {
  preset?: BoxPreset; // undefined if custom box from scratch
  customItems?: BoxItem[]; // populated if edited or custom
  onClose: () => void;
  onComplete: (subscription: Subscription | null, order: Order | null) => void;
  initialIsSubscription?: boolean;
}

export const Checkout: React.FC<SubscriptionModalProps> = ({
  preset,
  customItems,
  onClose,
  onComplete,
  initialIsSubscription = true
}) => {
  // 1. Plan Type
  const [isSubscription, setIsSubscription] = useState<boolean>(initialIsSubscription);

  // 2. Scheduling State
  const [deliveryDay, setDeliveryDay] = useState<DeliveryDay>('Quarta-feira');
  const [deliveryPeriod, setDeliveryPeriod] = useState<DeliveryPeriod>('Manhã (08h às 12h)');
  const [frequency, setFrequency] = useState<'weekly' | 'biweekly'>('weekly');

  // 3. Address State
  const [address, setAddress] = useState<Address>({
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: 'São Paulo',
    zipCode: ''
  });

  // 4. Payment State
  const [paymentType, setPaymentType] = useState<PaymentType>('credit_card');
  const [card, setCard] = useState<PaymentCard>({
    number: '',
    holderName: '',
    expiry: '',
    cvv: ''
  });

  // Flow State
  const [step, setStep] = useState<number>(1); // 1: Delivery Details, 2: Payment, 3: Success
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [showPixQr, setShowPixQr] = useState<boolean>(false);

  // Address Helper Auto-fill
  const handleZipCodeBlur = () => {
    if (address.zipCode.replace(/\D/g, '').length === 8) {
      // Simulate quick ZIP code lookup for Sao Paulo
      setAddress(prev => ({
        ...prev,
        street: 'Avenida Paulista',
        neighborhood: 'Bela Vista',
        city: 'São Paulo'
      }));
    }
  };

  // Format Card Number
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    setCard(prev => ({ ...prev, number: formatted }));
  };

  // Format Expiry (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setCard(prev => ({ ...prev, expiry: value }));
  };

  // Get current Box title and list of items
  const boxDetails = useMemo(() => {
    if (preset) {
      return {
        name: preset.name,
        priceSingle: preset.priceSingle,
        priceSubscription: preset.priceSubscription,
        items: customItems || preset.defaultItems
      };
    } else {
      // Custom from scratch
      const itemsSum = (customItems || []).reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
      return {
        name: 'Seu Box Customizado',
        priceSingle: itemsSum,
        priceSubscription: itemsSum * 0.9, // 10% off
        items: customItems || []
      };
    }
  }, [preset, customItems]);

  // Calculate pricing
  const totalBoxPrice = isSubscription ? boxDetails.priceSubscription : boxDetails.priceSingle;
  const deliveryFee = isSubscription ? 0 : 9.90; // Free delivery for subscriptions!
  const finalPrice = totalBoxPrice + deliveryFee;

  const isAddressSupported = address.zipCode === '' || address.zipCode.startsWith('0');

  // Form validations
  const isDeliveryValid = address.street && address.number && address.neighborhood && address.zipCode && isAddressSupported;
  const isPaymentValid = paymentType === 'pix' || (card.number.replace(/\s/g, '').length === 16 && card.holderName && card.expiry.length === 5 && card.cvv.length >= 3);

  // Finalize order/subscription
  const handleSubmit = () => {
    setIsProcessing(true);

    // Simulate standard server latency
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3); // Success Screen
    }, 1500);
  };

  const handleFinishSuccess = () => {
    // Generate simulated Next Delivery Date (e.g. next Wednesday, Saturday, etc)
    const today = new Date();
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + 5); // Simple estimate
    const formattedNextDate = nextDate.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });

    if (isSubscription) {
      // Generate active subscription object
      const newSub: Subscription = {
        id: `sub-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        boxPresetId: preset ? preset.id : 'custom',
        customItems: customItems || undefined,
        status: 'active',
        price: finalPrice,
        deliveryDay,
        deliveryPeriod,
        frequency,
        address,
        paymentType,
        cardLastFour: paymentType === 'credit_card' ? card.number.slice(-4) : undefined,
        nextDeliveryDate: formattedNextDate,
        keepSameComposition: false,
        hasChosenThisWeek: true
      };
      
      // Also generate initial order for history
      const initialOrder: Order = {
        id: `ord-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        type: 'subscription_delivery',
        subscriptionId: newSub.id,
        boxName: boxDetails.name,
        items: boxDetails.items,
        price: finalPrice,
        deliveryDay,
        deliveryPeriod,
        address,
        paymentType,
        status: 'processing'
      };

      onComplete(newSub, initialOrder);
    } else {
      // Create single order only
      const singleOrder: Order = {
        id: `ord-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        type: 'single',
        boxName: boxDetails.name,
        items: boxDetails.items,
        price: finalPrice,
        deliveryDay,
        deliveryPeriod,
        address,
        paymentType,
        status: 'processing'
      };

      onComplete(null, singleOrder);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto pb-20 pt-4">
      <div 
        id="checkout-view"
        className="bg-slate-50 rounded-3xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-green-300 bg-green-950/80 border border-slate-200 px-2.5 py-1 rounded-full">
              {isSubscription ? 'Assinatura Recorrente' : 'Compra Única'}
            </span>
            <h3 className="text-lg font-display font-bold text-slate-900 mt-2">
              {step === 1 ? 'Agendar e Configurar Entrega' : step === 2 ? 'Forma de Pagamento' : 'Sucesso! 🎉'}
            </h3>
          </div>
          {step < 3 && (
            <button 
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Modal content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Form Section */}
              <div className="md:col-span-7 space-y-5">
                {/* Mode Switcher */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-wider">Escolha o Tipo de Pedido</label>
                    <div className="grid grid-cols-2 gap-2.5 bg-white p-1 rounded-xl border border-slate-200">
                      <button
                        type="button"
                        onClick={() => setIsSubscription(true)}
                        className={`py-2 px-3 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-1 cursor-pointer ${
                          isSubscription
                            ? 'bg-[#84CC16] text-white shadow-sm'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Assinatura <span className="text-[9px] bg-slate-50 text-[#84CC16] px-1.5 py-0.5 rounded-sm font-extrabold">-10%</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsSubscription(false)}
                        className={`py-2 px-3 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-1 cursor-pointer ${
                          !isSubscription
                            ? 'bg-slate-700 text-white shadow-sm'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Compra Única
                      </button>
                    </div>
                  </div>

                  {isSubscription && (
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-500 uppercase tracking-wider">Frequência</label>
                      <div className="grid grid-cols-2 gap-2.5 bg-white p-1 rounded-xl border border-slate-200">
                        <button
                          type="button"
                          onClick={() => setFrequency('weekly')}
                          className={`py-2 px-3 rounded-lg text-xs font-black transition-all cursor-pointer ${
                            frequency === 'weekly'
                              ? 'bg-[#84CC16] text-white'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          Semanal
                        </button>
                        <button
                          type="button"
                          onClick={() => setFrequency('biweekly')}
                          className={`py-2 px-3 rounded-lg text-xs font-black transition-all cursor-pointer ${
                            frequency === 'biweekly'
                              ? 'bg-[#84CC16] text-white'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          Quinzenal
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Scheduling */}
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-[#84CC16]">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-wider">Agendamento Semanal (Apenas Delivery)</span>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Dia de entrega preferido</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Segunda-feira', 'Quarta-feira', 'Sábado'] as DeliveryDay[]).map((day) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setDeliveryDay(day)}
                          className={`py-2 px-1.5 text-xs font-bold border rounded-xl transition-all cursor-pointer ${
                            deliveryDay === day
                              ? 'border-[#84CC16] bg-green-950/80 text-[#84CC16] font-extrabold'
                              : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                          }`}
                        >
                          {day.split('-')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Período de entrega</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Manhã (08h às 12h)', 'Tarde (14h às 18h)'] as DeliveryPeriod[]).map((period) => (
                        <button
                          key={period}
                          type="button"
                          onClick={() => setDeliveryPeriod(period)}
                          className={`py-2 px-1 text-xs font-bold border rounded-xl transition-all cursor-pointer ${
                            deliveryPeriod === period
                              ? 'border-[#84CC16] bg-green-950/80 text-[#84CC16] font-extrabold'
                              : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                          }`}
                        >
                          {period}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-1.5 text-[#84CC16]">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-wider">Endereço para Entrega</span>
                  </div>

                  <div className="grid grid-cols-12 gap-2.5">
                    <div className="col-span-4">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">CEP (Ex: 01310100)</label>
                      <input
                        type="text"
                        placeholder="00000-000"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#84CC16] focus:bg-slate-50 text-slate-900 font-bold"
                        value={address.zipCode}
                        onChange={(e) => setAddress({ ...address, zipCode: e.target.value.replace(/\D/g, '') })}
                        onBlur={handleZipCodeBlur}
                      />
                    </div>
                    <div className="col-span-8">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Rua / Logradouro</label>
                      <input
                        type="text"
                        placeholder="Rua das Laranjeiras"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#84CC16] focus:bg-slate-50 text-slate-900 font-bold"
                        value={address.street}
                        onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      />
                    </div>
                    <div className="col-span-3">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Número</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#84CC16] focus:bg-slate-50 text-slate-900 font-bold"
                        value={address.number}
                        onChange={(e) => setAddress({ ...address, number: e.target.value })}
                      />
                    </div>
                    <div className="col-span-4">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Complemento</label>
                      <input
                        type="text"
                        placeholder="Apto 45"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#84CC16] focus:bg-slate-50 text-slate-900 font-semibold"
                        value={address.complement}
                        onChange={(e) => setAddress({ ...address, complement: e.target.value })}
                      />
                    </div>
                    <div className="col-span-5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Bairro</label>
                      <input
                        type="text"
                        placeholder="Jardins"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#84CC16] focus:bg-slate-50 text-slate-900 font-bold"
                        value={address.neighborhood}
                        onChange={(e) => setAddress({ ...address, neighborhood: e.target.value })}
                      />
                    </div>
                  </div>
                  
                  {/* Delivery notice */}
                  {!isAddressSupported ? (
                    <div className="p-3 bg-red-950/40 rounded-xl text-[10px] text-red-300 flex items-center gap-2 border border-red-900/40">
                      <X className="w-4 h-4 text-red-500 shrink-0" />
                      <span><strong>Fora da área de cobertura:</strong> No momento atendemos apenas a cidade de São Paulo (CEP iniciado em 0). Por favor, informe um endereço válido.</span>
                    </div>
                  ) : (
                    <div className="p-3 bg-white rounded-xl text-[10px] text-slate-700 flex items-center gap-2 border border-slate-200">
                      <Truck className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
                      <span><strong>Atenção:</strong> Atendemos apenas via delivery em São Paulo capital com frete higienizado.</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Sidebar Summary */}
              <div className="md:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-black text-xs text-slate-700 mb-3 uppercase tracking-wider">Resumo da Cesta</h4>
                  
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-4 shadow-2xs">
                    <p className="font-bold text-sm text-[#84CC16]">{boxDetails.name}</p>
                    <p className="text-xs text-slate-700 mt-1">{boxDetails.items.reduce((acc, i) => acc + i.quantity, 0)} itens frescos selecionados</p>
                    
                    {/* Collapsed items previews */}
                    <div className="mt-3 border-t border-slate-200 pt-2.5 max-h-32 overflow-y-auto space-y-1.5 text-[11px] text-slate-800">
                      {boxDetails.items.map((item) => (
                        <div key={item.product.id} className="flex justify-between">
                          <span>{item.quantity}x {item.product.name}</span>
                          <span className="font-mono text-slate-500">R$ {(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="space-y-2 text-xs text-slate-700 border-t border-slate-200 pt-3">
                    <div className="flex justify-between">
                      <span>Valor do Box</span>
                      <span className="font-mono text-slate-900">R$ {totalBoxPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxa de Entrega</span>
                      <span className="font-mono text-slate-900">
                        {deliveryFee === 0 ? (
                          <span className="text-[#84CC16] font-bold">GRÁTIS (Assinante)</span>
                        ) : (
                          `R$ ${deliveryFee.toFixed(2)}`
                        )}
                      </span>
                    </div>
                    {isSubscription && (
                      <div className="p-2.5 bg-green-950/60 text-green-300 rounded-lg text-[10px] font-bold border border-slate-200">
                        🎁 <strong>Desconto de Assinatura:</strong> Você está economizando 10% em todas as entregas!
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-xs font-bold text-slate-700">Total</span>
                    <div className="text-right">
                      <p className="text-xl font-display font-extrabold text-[#84CC16] font-mono">
                        R$ {finalPrice.toFixed(2)}
                      </p>
                      <p className="text-[9px] text-slate-500 mt-0.5">
                        {isSubscription ? 'Cobrado semanalmente' : 'Pago apenas uma vez'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!isDeliveryValid}
                    onClick={() => setStep(2)}
                    className={`w-full py-2.5 rounded-xl font-black text-xs flex items-center justify-center gap-1 shadow-md transition-all cursor-pointer ${
                      isDeliveryValid
                        ? 'bg-[#84CC16] hover:bg-lime-500 text-white'
                        : 'bg-green-950/40 text-slate-500 border border-green-900/10 cursor-not-allowed shadow-none'
                    }`}
                  >
                    Avançar para Pagamento <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Form Section */}
              <div className="md:col-span-7 space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-[#84CC16]">
                    <CreditCard className="w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-wider">Como deseja pagar?</span>
                  </div>

                  {/* Toggle payment options */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentType('credit_card')}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        paymentType === 'credit_card'
                          ? 'border-[#84CC16] bg-green-950/50'
                          : 'border-slate-200 bg-white hover:border-slate-200'
                      }`}
                    >
                      <p className="font-bold text-xs text-slate-900">Cartão de Crédito</p>
                      <p className="text-[10px] text-slate-500 mt-1">Cobrança automática semanal segura</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentType('pix')}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        paymentType === 'pix'
                          ? 'border-[#84CC16] bg-green-950/50'
                          : 'border-slate-200 bg-white hover:border-slate-200'
                      }`}
                    >
                      <p className="font-bold text-xs text-slate-900">Pix Recorrente / QR</p>
                      <p className="text-[10px] text-slate-500 mt-1">Lembrete e QR automático toda semana</p>
                    </button>
                  </div>
                </div>

                {paymentType === 'credit_card' ? (
                  /* Credit Card Fields */
                  <div className="space-y-3 bg-white p-5 rounded-2xl border border-slate-200">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Número do Cartão</label>
                      <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#84CC16] text-slate-900 font-mono tracking-widest font-bold"
                        value={card.number}
                        onChange={handleCardNumberChange}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Nome Impresso no Cartão</label>
                      <input
                        type="text"
                        placeholder="NOME COMPLETO"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#84CC16] text-slate-900 font-semibold uppercase"
                        value={card.holderName}
                        onChange={(e) => setCard({ ...card, holderName: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Validade</label>
                        <input
                          type="text"
                          placeholder="MM/AA"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#84CC16] text-slate-900 font-semibold text-center"
                          value={card.expiry}
                          onChange={handleExpiryChange}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">CVC / CVV</label>
                        <input
                          type="password"
                          placeholder="123"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#84CC16] text-slate-900 font-bold text-center"
                          value={card.cvv}
                          onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Pix setup description */
                  <div className="bg-green-950/40 border border-slate-200 rounded-2xl p-4.5 text-xs space-y-3 text-slate-800">
                    <p className="font-bold flex items-center gap-1.5 text-[#84CC16]">
                      <QrCode className="w-4.5 h-4.5" />
                      Como funciona o Pix Automático Frux?
                    </p>
                    <ul className="list-disc list-inside space-y-1.5 text-slate-700 text-[11px] leading-relaxed">
                      <li>Na primeira entrega, você faz o pagamento escaneando o QR Code.</li>
                      <li>Para entregas subsequentes (semanais), enviamos um link direto para o seu WhatsApp e e-mail com o Pix copia e cola com desconto de 10% já aplicado!</li>
                      <li>A entrega só é despachada após o pagamento, garantindo controle total.</li>
                    </ul>
                  </div>
                )}

                {/* Safety Seal */}
                <div className="flex items-center gap-2 text-[10px] text-slate-500 border-t border-slate-200 pt-3">
                  <ShieldCheck className="w-4 h-4 text-[#84CC16] shrink-0" />
                  <span>Seus dados de pagamento estão protegidos por criptografia SSL ponta a ponta. Frux Ltda.</span>
                </div>
              </div>

              {/* Sidebar Summary */}
              <div className="md:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold text-xs text-slate-700 mb-3 uppercase tracking-wider">Agendamento Confirmado</h4>
                  
                  {/* Delivery Day and period badge */}
                  <div className="bg-green-950/80 text-[#84CC16] p-3 rounded-xl border border-slate-200 text-xs font-semibold mb-4 space-y-1">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>{deliveryDay}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Truck className="w-4 h-4 shrink-0" />
                      <span>{deliveryPeriod}</span>
                    </p>
                  </div>

                  {/* Quick address preview */}
                  <div className="text-[11px] text-slate-700 leading-relaxed border-t border-slate-200 pt-3">
                    <p className="font-bold text-slate-500 uppercase tracking-wide mb-1 text-[9px]">Local de Entrega:</p>
                    <p>{address.street}, {address.number} {address.complement && `• ${address.complement}`}</p>
                    <p>{address.neighborhood} • CEP {address.zipCode.replace(/^(\d{5})(\d{3})/, '$1-$2')}</p>
                    <p>{address.city} - SP</p>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-xs font-bold text-slate-700">Total Geral</span>
                    <div className="text-right">
                      <p className="text-xl font-display font-extrabold text-[#84CC16] font-mono">
                        R$ {finalPrice.toFixed(2)}
                      </p>
                      <p className="text-[9px] text-slate-500 mt-0.5">
                        {isSubscription ? 'Cobrança semanal' : 'Pagamento único'}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-2 bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-100 transition-all cursor-pointer"
                    >
                      Voltar
                    </button>
                    <button
                      type="button"
                      disabled={!isPaymentValid || isProcessing}
                      onClick={handleSubmit}
                      className={`flex-2 py-2.5 rounded-xl font-black text-xs flex items-center justify-center gap-1 shadow-md transition-all cursor-pointer ${
                        isPaymentValid && !isProcessing
                          ? 'bg-[#84CC16] hover:bg-lime-500 text-white'
                          : 'bg-green-950/40 text-slate-500 border border-green-900/10 cursor-not-allowed shadow-none'
                      }`}
                    >
                      {isProcessing ? 'Processando...' : isSubscription ? 'Confirmar Assinatura' : 'Finalizar Pedido'}
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

          {step === 3 && (
            <div className="py-8 text-center max-w-md mx-auto space-y-5">
              <div className="w-16 h-16 bg-green-950/80 border border-slate-200 text-[#84CC16] rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-2xl font-display font-black text-[#84CC16]">
                  {isSubscription ? 'Assinatura Ativada!' : 'Pedido Confirmado!'}
                </h4>
                <p className="text-sm text-slate-800">
                  {isSubscription 
                    ? `Parabéns! Sua assinatura foi criada com sucesso. Seu box de feira fresquinho será entregue toda ${deliveryDay.split('-')[0]} no período da ${deliveryPeriod.split(' ')[0].toLowerCase()}.`
                    : `Seu pedido avulso foi registrado com sucesso. Agendado para entregar nesta ${deliveryDay.split('-')[0]} (${deliveryPeriod.split(' ')[0].toLowerCase()}).`
                  }
                </p>
              </div>

              {paymentType === 'pix' && (
                <div className="bg-white border border-slate-200 p-4 rounded-2xl space-y-3">
                  <p className="text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5">
                    <QrCode className="w-4.5 h-4.5 text-[#84CC16]" />
                    Escaneie para pagar a 1ª Entrega
                  </p>
                  
                  {/* Mock QR Code */}
                  <div className="w-36 h-36 bg-white border-none rounded-xl mx-auto flex items-center justify-center p-2 relative shadow-md">
                    <svg className="w-full h-full text-slate-800" viewBox="0 0 100 100">
                      {/* Generates a nice looking randomized QR pattern */}
                      <path d="M5 5h20v20H5zm5 5h10v10H10zm30-5h20v20H40zm5 5h10v10H45zm25-5h20v20H70zm5 5h10v10H75zM5 40h20v20H5zm5 5h10v10H10zm60 0h20v20H70zm5 5h10v10H75zM5 70h20v20H5zm5 5h10v10H10zm30 0h20v20H40zm5 5h10v10H45zm30-30h10v10H75zm-15 5h10v10H60zm-15 0h10v10H45zm15 15h10v10H60z" fill="currentColor" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white p-1 rounded-md border border-slate-100 shadow-sm">
                        <span className="text-xs">🟢</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-[11px] font-mono text-slate-800 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 select-all inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap">
                      00020126580014br.gov.bcb.pix0136fruxhortifruti12536849562
                    </p>
                    <span className="block text-[9px] text-slate-500 mt-1">Clique para copiar o Pix copia e cola</span>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleFinishSuccess}
                  className="w-full py-2.5 bg-[#84CC16] hover:bg-lime-500 text-white rounded-xl text-xs font-black shadow-md transition-all cursor-pointer"
                >
                  Ir para o meu Painel de Assinante
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
