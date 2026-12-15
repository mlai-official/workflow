import { describe, expect, it } from "vitest";
import { addLine, orderTotal, type Order } from "./src/orders";

const empty: Order = { id: "o-1", lines: [], createdAt: "2026-12-01" };

describe("orders", () => {
  it("adds a line and totals it", () => {
    const order = addLine(empty, { sku: "pen", quantity: 2, unitPrice: 150 });
    expect(orderTotal(order)).toBe(300);
  });

  it("rejects a zero quantity", () => {
    expect(() => addLine(empty, { sku: "pen", quantity: 0, unitPrice: 150 })).toThrow();
  });
});
