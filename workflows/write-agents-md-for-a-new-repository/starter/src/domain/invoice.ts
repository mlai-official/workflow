import type { Cents } from "./money.js";

export interface LineItem {
  description: string;
  quantity: number;
  unitPrice: Cents;
}

export interface Invoice {
  id: string;
  customer: string;
  items: LineItem[];
  taxRateBps: number; // basis points: 1800 = 18%
}

export function subtotal(invoice: Invoice): Cents {
  return invoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}

export function tax(invoice: Invoice): Cents {
  return Math.round((subtotal(invoice) * invoice.taxRateBps) / 10_000);
}

export function total(invoice: Invoice): Cents {
  return subtotal(invoice) + tax(invoice);
}
