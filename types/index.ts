export type ProductCategory = "lab" | "stationery" | "sports";

export type Product = {
  id: string;
  name: string;
  priceKes: number;
  category: ProductCategory;
  imageUrl: string;
  shortDescription: string;
  description: string;
  inStock?: boolean;
};

export type CartLine = {
  productId: string;
  quantity: number;
};

export type OrderLine = {
  productId: string;
  name: string;
  priceKes: number;
  quantity: number;
};

export type Order = {
  id: string;
  createdAtIso: string;
  customerName: string;
  customerPhone: string;
  lines: OrderLine[];
  totalKes: number;
};

