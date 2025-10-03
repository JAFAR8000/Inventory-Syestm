export interface Item {
  category: string;
  createdAt: string;
  id: string;
  purchasePrice: number;
  sellingPrice: number;
  productName: string;
  stockQuntity: number;
  minQuantity: number;
  userId: string;
  paymentMethod: {
    method: string;
  };
}
