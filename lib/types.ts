export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: { rate: number; count: number };
  isCustom?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  discountApplied?: number; // percentage
}

export interface Discount {
  id: string;
  type: "all" | "category" | "product";
  target: string; // "all", category name, or product id
  percentage: number;
  label: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: "cod" | "card";
  status: "pending" | "confirmed" | "shipped" | "delivered";
  createdAt: string;
  cardDetails?: { last4: string; brand: string };
}
