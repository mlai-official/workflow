export interface OrderLine {
  sku: string;
  quantity: number;
  unitPrice: number; // cents
}

export interface Order {
  id: string;
  lines: OrderLine[];
  createdAt: string; // ISO date
}

export function addLine(order: Order, line: OrderLine): Order {
  if (!Number.isInteger(line.quantity) || line.quantity <= 0) {
    throw new Error("quantity must be a positive whole number");
  }
  return { ...order, lines: [...order.lines, line] };
}

export function orderTotal(order: Order): number {
  return order.lines.reduce((sum, l) => sum + l.quantity * l.unitPrice, 0);
}
