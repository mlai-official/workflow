import { createServer } from "node:http";
import { formatCents } from "../domain/money.js";
import { total, type Invoice } from "../domain/invoice.js";

const invoices = new Map<string, Invoice>();

export const server = createServer((req, res) => {
  const match = req.url?.match(/^\/invoices\/([\w-]+)\/total$/);
  const invoice = match ? invoices.get(match[1]) : undefined;
  if (!invoice) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ id: invoice.id, total: formatCents(total(invoice)) }));
});

export function addInvoice(invoice: Invoice): void {
  invoices.set(invoice.id, invoice);
}

if (process.argv[1]?.endsWith("server.js")) {
  server.listen(Number(process.env.PORT ?? 3000));
}
