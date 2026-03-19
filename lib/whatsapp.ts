import type { OrderLine } from "@/types";
import { formatKes } from "@/lib/format";

export function buildWhatsAppOrderMessage(input: {
  customerName: string;
  customerPhone: string;
  lines: OrderLine[];
  totalKes: number;
}) {
  const header = `Hello Buri Medical Supplies,\nI would like to place an order:\n`;
  const items = input.lines
    .map((l) => `${l.name} x${l.quantity} – ${formatKes(l.priceKes * l.quantity)}`)
    .join("\n");

  return `${header}\n${items}\n\nTotal: ${formatKes(input.totalKes)}\n\nCustomer Name: ${input.customerName}\nPhone: ${input.customerPhone}`;
}

