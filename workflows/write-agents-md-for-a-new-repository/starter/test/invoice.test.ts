import { describe, expect, it } from "vitest";
import { subtotal, tax, total, type Invoice } from "../src/domain/invoice.js";
import { formatCents, toCents } from "../src/domain/money.js";

const invoice: Invoice = {
  id: "inv-1",
  customer: "Acme",
  items: [
    { description: "Seats", quantity: 3, unitPrice: toCents("19.99") },
    { description: "Setup", quantity: 1, unitPrice: toCents("50") },
  ],
  taxRateBps: 1800,
};

describe("invoice", () => {
  it("adds line items in cents", () => {
    expect(subtotal(invoice)).toBe(10997);
  });

  it("rounds tax to the nearest cent", () => {
    expect(tax(invoice)).toBe(1979);
  });

  it("formats the total", () => {
    expect(formatCents(total(invoice))).toBe("$129.76");
  });
});
