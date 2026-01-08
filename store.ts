
import { create } from 'zustand';
import { Product, CartItem, Order, FilterState, Category, Review } from './types';
import { MOCK_PRODUCTS as initialProducts } from './constants';

interface AppState {
  page: string;
  selectedProduct: Product | null;
  cart: CartItem[];
  orders: Order[];
  products: Product[];
  user: { name: string; email: string; phone?: string; address?: string } | null;
  isLoggedIn: boolean;
  activeOrder: Order | null;
  filters: FilterState;
  voiceEnabled: boolean;
  isSpeaking: boolean;
  isPaused: boolean;
  
  setPage: (page: string) => void;
  setSelectedProduct: (product: Product | null) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  checkout: () => void;
  setProducts: (products: Product[]) => void;
  setActiveOrder: (order: Order | null) => void;
  setSearchTerm: (term: string) => void;
  updateFilters: (updates: Partial<FilterState>) => void;
  addReview: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;
  toggleVoice: () => void;
  setIsSpeaking: (speaking: boolean) => void;
  setIsPaused: (paused: boolean) => void;
  login: (name: string, email: string) => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  page: 'home',
  selectedProduct: null,
  cart: [],
  orders: [],
  products: initialProducts,
  user: { name: 'Valued Artisan', email: 'artisan@kojo.com', phone: '+2349159694035', address: '51, Eyinogun street Oshodi lagos' },
  isLoggedIn: true,
  activeOrder: null,
  filters: {
    category: 'All',
    maxPrice: 20000,
    color: 'All',
    material: 'All',
    searchTerm: ''
  },
  voiceEnabled: false,
  isSpeaking: false,
  isPaused: false,

  setPage: (page) => set({ page }),
  setSelectedProduct: (product) => set({ selectedProduct: product, page: product ? 'details' : 'home' }),
  addToCart: (product) => set((state) => {
    const existing = state.cart.find((i) => i.id === product.id);
    if (existing) {
      return {
        cart: state.cart.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      };
    }
    return { cart: [...state.cart, { ...product, quantity: 1 }] };
  }),
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter((i) => i.id !== productId)
  })),
  updateCartQuantity: (productId, quantity) => set((state) => ({
    cart: state.cart.map((i) => i.id === productId ? { ...i, quantity: Math.max(1, quantity) } : i)
  })),
  checkout: () => set((state) => {
    const total = state.cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      items: [...state.cart],
      total,
      status: 'Pending',
      date: new Date().toLocaleDateString(),
    };
    return {
      orders: [newOrder, ...state.orders],
      activeOrder: newOrder,
      cart: [],
      page: 'tracking'
    };
  }),
  setProducts: (products) => set({ products }),
  setActiveOrder: (order) => set({ activeOrder: order }),
  setSearchTerm: (searchTerm) => set((state) => ({ 
    filters: { ...state.filters, searchTerm } 
  })),
  updateFilters: (updates) => set((state) => ({
    filters: { ...state.filters, ...updates }
  })),
  addReview: (productId, reviewData) => set((state) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    return {
      products: state.products.map(p => 
        p.id === productId ? { ...p, reviews: [newReview, ...p.reviews] } : p
      ),
      selectedProduct: state.selectedProduct?.id === productId 
        ? { ...state.selectedProduct, reviews: [newReview, ...state.selectedProduct.reviews] } 
        : state.selectedProduct
    };
  }),
  toggleVoice: () => set((state) => ({ voiceEnabled: !state.voiceEnabled, isPaused: false })),
  setIsSpeaking: (isSpeaking) => set({ isSpeaking }),
  setIsPaused: (isPaused) => set({ isPaused }),
  login: (name, email) => set({ 
    user: { name, email, phone: '+2349159694035', address: '51, Eyinogun street Oshodi lagos' }, 
    isLoggedIn: true, 
    page: 'home' 
  }),
  logout: () => set({ user: null, isLoggedIn: false, page: 'home', cart: [] }),
}));
