export type Category = 'fruta' | 'legume' | 'verdura' | 'tempero' | 'sopa' | 'suco' | 'salada';

export interface Product {
  id: string;
  name: string;
  category: Category;
  unit: string; // e.g., "kg", "bandeja", "unidade", "maço"
  price: number; // Unit price in R$ (for single purchase / calculations)
  image?: string; // Symbol or short emoji/representation if needed
  description?: string;
  nutrients?: string[]; // e.g., ["Vitamina C", "Fibras", "Ferro", "Potássio", "Vitamina A"]
}

export interface BoxItem {
  product: Product;
  quantity: number;
}

export interface BoxPreset {
  id: string;
  name: string;
  tagline: string;
  description: string;
  priceSingle: number;
  priceSubscription: number;
  itemsCount: number;
  itemsDescription: string;
  defaultItems: BoxItem[];
  color: string; // Tailwind color classes for cards
  image: string; // Emoji representing the box size/vibe
}

export type DeliveryDay = 'Segunda-feira' | 'Quarta-feira' | 'Sábado';
export type DeliveryPeriod = 'Manhã (08h às 12h)' | 'Tarde (14h às 18h)';

export interface Address {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  zipCode: string;
}

export interface PaymentCard {
  number: string;
  holderName: string;
  expiry: string;
  cvv: string;
}

export type PaymentType = 'credit_card' | 'pix';

export interface Subscription {
  id: string;
  createdAt: string;
  boxPresetId: string; // 'custom' or actual preset ID
  customItems?: BoxItem[]; // If custom box, lists configured items
  status: 'active' | 'paused' | 'cancelled';
  price: number;
  deliveryDay: DeliveryDay;
  deliveryPeriod: DeliveryPeriod;
  frequency: 'weekly' | 'biweekly';
  address: Address;
  paymentType: PaymentType;
  cardLastFour?: string;
  nextDeliveryDate: string;
  keepSameComposition?: boolean; // Se mantém sempre a mesma composição sem perguntar semanalmente
  hasChosenThisWeek?: boolean; // Se o usuário já escolheu a composição desta semana
}

export interface Recipe {
  id: string;
  name: string;
  category: 'salada' | 'sopa' | 'suco' | 'acompanhamento';
  prepTime: string;
  difficulty: 'Fácil' | 'Médio';
  imageEmoji: string;
  benefits: string;
  nutrients: string[]; // e.g. ["Vitamina C", "Fibras"]
  ingredients: {
    productId: string;
    quantity: number;
    customNote?: string;
  }[];
  instructions: string[];
}

export interface Order {
  id: string;
  createdAt: string;
  type: 'single' | 'subscription_delivery';
  subscriptionId?: string; // Links to subscription if generated from it
  boxName: string;
  items: BoxItem[];
  price: number;
  deliveryDay: DeliveryDay;
  deliveryPeriod: DeliveryPeriod;
  address: Address;
  paymentType: PaymentType;
  status: 'processing' | 'assembling' | 'shipping' | 'delivered';
}
