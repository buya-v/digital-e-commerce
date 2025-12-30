import { create } from 'zustand';
import { CartState, UserState, Product } from '../lib/types';

// Mock Data
export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Neon City Asset Pack',
    description: 'High-fidelity 3D models for cyberpunk environments. Includes OBJ, FBX formats and 4K textures.',
    price: 49.99,
    type: 'model',
    thumbnail: 'https://images.unsplash.com/photo-1615840287214-7ff58ee04896?auto=format&fit=crop&q=80&w=800',
    tags: ['Verified', 'Hot'],
    fileSize: '450 MB',
    format: '.FBX, .OBJ',
    version: '2.1.0'
  },
  {
    id: '2',
    title: 'Synthetix VST Plugin',
    description: 'Analog synthesizer emulation for modern DAWs. Features 200+ presets and zero-latency processing.',
    price: 89.00,
    type: 'software',
    thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800',
    tags: ['New', 'Software'],
    fileSize: '120 MB',
    format: '.VST3, .AU',
    version: '1.0.4'
  },
  {
    id: '3',
    title: 'Full-Stack React Guide',
    description: 'Comprehensive ebook covering advanced patterns, performance optimization, and server components.',
    price: 29.99,
    type: 'ebook',
    thumbnail: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800',
    tags: ['Education'],
    fileSize: '15 MB',
    format: '.PDF, .EPUB',
    version: '2024 Ed.'
  },
  {
    id: '4',
    title: 'Lo-Fi Beats Collection',
    description: 'Royalty-free audio tracks for streaming and content creation. 50 loops and 10 full tracks.',
    price: 19.50,
    type: 'audio',
    thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=800',
    tags: ['Royalty Free'],
    fileSize: '320 MB',
    format: '.WAV, .MP3',
    version: 'Vol. 1'
  }
];

export const useCartStore = create<CartState>((set) => ({
  items: [],
  isOpen: false,
  addItem: (product) => set((state) => {
    const exists = state.items.find(i => i.id === product.id);
    if (exists) return state;
    return { items: [...state.items, { ...product, quantity: 1 }], isOpen: true };
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(i => i.id !== id)
  })),
  clearCart: () => set({ items: [] }),
  setIsOpen: (isOpen) => set({ isOpen }),
}));

export const useUserStore = create<UserState>((set) => ({
  purchases: [],
  addPurchase: (purchase) => set((state) => ({
    purchases: [purchase, ...state.purchases]
  })),
}));