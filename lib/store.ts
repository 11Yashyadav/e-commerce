import { Product, Discount, Order } from "./types";

// In-memory storage (resets on server restart - replace with DB for production)
declare global {
  var __customProducts: Product[];
  var __discounts: Discount[];
  var __orders: Order[];
}

if (!global.__customProducts) global.__customProducts = [];
if (!global.__discounts) global.__discounts = [];
if (!global.__orders) global.__orders = [];

export const store = {
  get products(): Product[] { return global.__customProducts; },
  addProduct(p: Product) { global.__customProducts.push(p); },

  get discounts(): Discount[] { return global.__discounts; },
  addDiscount(d: Discount) { global.__discounts.push(d); },
  removeDiscount(id: string) {
    global.__discounts = global.__discounts.filter(d => d.id !== id);
  },

  get orders(): Order[] { return global.__orders; },
  addOrder(o: Order) { global.__orders.push(o); }
};
