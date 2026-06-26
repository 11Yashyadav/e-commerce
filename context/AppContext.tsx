"use client";
import React, { createContext, useContext, useReducer, useEffect, useState } from "react";
import { CartItem, Product, Discount, User } from "@/lib/types";

// ─── Cart Context ───────────────────────────────────────────────
interface CartState {
  items: CartItem[];
  discounts: Discount[];
}

type CartAction =
  | { type: "ADD"; product: Product; discounts: Discount[] }
  | { type: "REMOVE"; id: number }
  | { type: "UPDATE_QTY"; id: number; qty: number }
  | { type: "CLEAR" }
  | { type: "SET_DISCOUNTS"; discounts: Discount[] };

function getDiscount(product: Product, discounts: Discount[]): number {
  let best = 0;
  for (const d of discounts) {
    if (d.type === "all") best = Math.max(best, d.percentage);
    if (d.type === "category" && d.target === product.category) best = Math.max(best, d.percentage);
    if (d.type === "product" && d.target === String(product.id)) best = Math.max(best, d.percentage);
  }
  return best;
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find(i => i.product.id === action.product.id);
      const discount = getDiscount(action.product, action.discounts);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.product.id === action.product.id
              ? { ...i, quantity: i.quantity + 1, discountApplied: discount }
              : i
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { product: action.product, quantity: 1, discountApplied: discount }]
      };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter(i => i.product.id !== action.id) };
    case "UPDATE_QTY":
      if (action.qty <= 0) return { ...state, items: state.items.filter(i => i.product.id !== action.id) };
      return {
        ...state,
        items: state.items.map(i => i.product.id === action.id ? { ...i, quantity: action.qty } : i)
      };
    case "CLEAR":
      return { ...state, items: [] };
    case "SET_DISCOUNTS":
      return {
        ...state,
        discounts: action.discounts,
        items: state.items.map(i => ({
          ...i,
          discountApplied: getDiscount(i.product, action.discounts)
        }))
      };
    default:
      return state;
  }
}

interface CartContextType {
  items: CartItem[];
  discounts: Discount[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  totalDiscount: number;
  finalTotal: number;
  refreshDiscounts: () => Promise<void>;
}

const CartContext = createContext<CartContextType | null>(null);

// ─── Auth Context ───────────────────────────────────────────────
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// ─── Provider ───────────────────────────────────────────────────
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cartState, dispatch] = useReducer(cartReducer, { items: [], discounts: [] });
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("store_user");
    if (saved) setUser(JSON.parse(saved));
    refreshDiscounts();
  }, []);

  async function refreshDiscounts() {
    try {
      const res = await fetch("/api/discounts");
      const data = await res.json();
      dispatch({ type: "SET_DISCOUNTS", discounts: data.discounts || [] });
    } catch {}
  }

  async function login(email: string, password: string): Promise<boolean> {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) return false;
    const data = await res.json();
    setUser(data.user);
    localStorage.setItem("store_user", JSON.stringify(data.user));
    return true;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("store_user");
  }

  function addToCart(product: Product) {
    dispatch({ type: "ADD", product, discounts: cartState.discounts });
  }

  const subtotal = cartState.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const totalDiscount = cartState.items.reduce((sum, i) => {
    const disc = i.discountApplied || 0;
    return sum + (i.product.price * i.quantity * disc) / 100;
  }, 0);
  const finalTotal = subtotal - totalDiscount;

  return (
    <AuthContext.Provider value={{
      user, login, logout,
      isAdmin: user?.role === "admin"
    }}>
      <CartContext.Provider value={{
        items: cartState.items,
        discounts: cartState.discounts,
        addToCart,
        removeFromCart: (id) => dispatch({ type: "REMOVE", id }),
        updateQuantity: (id, qty) => dispatch({ type: "UPDATE_QTY", id, qty }),
        clearCart: () => dispatch({ type: "CLEAR" }),
        totalItems: cartState.items.reduce((s, i) => s + i.quantity, 0),
        subtotal, totalDiscount, finalTotal,
        refreshDiscounts
      }}>
        {children}
      </CartContext.Provider>
    </AuthContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside AppProvider");
  return ctx;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AppProvider");
  return ctx;
};
