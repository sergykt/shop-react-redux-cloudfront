import { Product } from "~/models/Product";

export type CartItem = {
  product: Product;
  count: number;
};

export enum CartStatuses {
  OPEN = "OPEN",
  ORDERED = "ORDERED",
}

export type Cart = {
  id: string;
  user_id: string;
  status: CartStatuses;
  items: CartItem[];
  updated_at: string;
  created_at: string;
};
