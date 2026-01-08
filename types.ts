
export enum Category {
  BACKPACK = 'Backpacks',
  HANDBAG = 'Handbags',
  TRAVEL = 'Travel Bags',
  SCHOOL = 'School Bags',
  CUSTOM = 'Custom Bags',
  PUFFER = 'Puffer Bags',
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: Category;
  description: string;
  images: string[];
  colors: string[];
  stock: number;
  material: string;
  durability: string;
  sewerLocation: { lat: number; lng: number; address: string };
  reviews: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}

export enum RiderStatus {
  AVAILABLE = 'Available',
  ON_THE_WAY_TO_PICKUP = 'On the way to pickup',
  PICKED_UP = 'Picked up',
  DELIVERING = 'Delivering',
  COMPLETED = 'Completed',
}

export interface Rider {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: RiderStatus;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  date: string;
  rider?: Rider;
}

export interface FilterState {
  category: Category | 'All';
  maxPrice: number;
  color: string | 'All';
  material: string | 'All';
  searchTerm: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  type: 'process' | 'lifestyle' | 'finished';
  description: string;
}