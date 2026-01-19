export interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  brands?: {
    name: string;
  };
}

export interface OrderItem {
  id: string;
  quantity: number;
  products?: {
    name: string;
  };
}

export interface Order {
  id: string;
  customer_name: string;
  city: string;
  total: number;
  status: string;
  order_items: OrderItem[];
  created_at: string;
}

export interface Votes {
  longevity: Record<string, number>;
  sillage: Record<string, number>;
  gender: Record<string, number>;
  value: Record<string, number>;
}
