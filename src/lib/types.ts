export type ProductType = 'software' | 'model' | 'ebook' | 'audio';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  type: ProductType;
  thumbnail: string;
  tags: string[];
  fileSize: string;
  format: string;
  version: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface License {
  key: string;
  productId: string;
  createdAt: string;
  expiresAt: string;
}

export interface Purchase {
  id: string;
  date: string;
  items: Product[];
  total: number;
  licenses: License[];
  downloadToken: string;
}

export interface UserState {
  purchases: Purchase[];
  addPurchase: (purchase: Purchase) => void;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  setIsOpen: (isOpen: boolean) => void;
}