import type { Metadata } from "next";
import { ProductsClient } from "./ProductsClient";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Laboratory equipment, school stationery, and playfield & sports supplies. Browse our catalog and order via WhatsApp.",
};

export default function ProductsPage() {
  return <ProductsClient />;
}
