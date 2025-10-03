import { Item } from "./Item";

export interface TransactionType {
  profite: number;
  timestamp: number | string;
  totalPrice: number;
  items: Item[];
}
