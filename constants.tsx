
import React from 'react';
import { Category, Product, Rider, RiderStatus, GalleryItem } from './types';

export const LOGO_IMG = 'https://i.ibb.co/3ykG4S3J/kojo-luxecraft-logo.jpg';

export const COLORS = {
  purple: '#7D0A99',
  pink: '#FFF0F5',
  black: '#1a1a1a',
  gray: '#f5f5f5'
};

/* Added missing Icon components for Header.tsx */
export const IconSearch = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

export const IconCart = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

export const IconUser = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const DEFAULT_LOCATION = { lat: 6.5484, lng: 3.3404, address: '51, Eyinogun street Oshodi lagos' };

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Thomzy Signature Puffer',
    price: 6500,
    oldPrice: 8500,
    category: Category.PUFFER,
    description: 'Bespoke machine-sewn luxury puffer bag featuring custom quilted patterns and premium nylon finish. A masterpiece of Oshodi craftsmanship.',
    images: ['https://i.ibb.co/d0j892yS/thomzy-puffer.jpg'],
    colors: ['Deep Purple', 'Midnight Black'],
    stock: 5,
    material: 'Premium Quilted Nylon',
    durability: 'High-Grade Industrial Stitching',
    sewerLocation: DEFAULT_LOCATION,
    reviews: []
  },
  {
    id: 'p2',
    name: 'Oshodi Heritage Backpack',
    price: 9500,
    category: Category.BACKPACK,
    description: 'Heavy-duty canvas construction with reinforced double-seam machine stitching for the modern urban professional.',
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800'],
    colors: ['Earth Brown', 'Slate Gray'],
    stock: 10,
    material: 'Reinforced Canvas & Leather',
    durability: 'Extreme Load Resistance',
    sewerLocation: DEFAULT_LOCATION,
    reviews: []
  },
  {
    id: 'p3',
    name: 'Quilted Elegance Clutch',
    price: 4200,
    category: Category.HANDBAG,
    description: 'Petite yet powerful. Our signature quilted machine finish gives this bag a textured depth that screams luxury.',
    images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800'],
    colors: ['Cream', 'Royal Purple'],
    stock: 8,
    material: 'Synthetic Leather',
    durability: 'Scratch Resistant Finish',
    sewerLocation: DEFAULT_LOCATION,
    reviews: []
  }
];

export const MOCK_RIDERS: Rider[] = [
  { id: 'r1', name: 'Musa Abubakar', lat: 6.52, lng: 3.37, status: RiderStatus.AVAILABLE }
];

/* Added missing MOCK_GALLERY for GalleryPage.tsx */
export const MOCK_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800',
    title: 'The Sewing Floor',
    type: 'process',
    description: 'Precision machine stitching on our latest puffer collection.'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800',
    title: 'Luxury Handbag',
    type: 'finished',
    description: 'Final inspection of the Quilted Elegance line.'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    title: 'Urban Style',
    type: 'lifestyle',
    description: 'The Heritage Backpack in its natural city environment.'
  }
];
