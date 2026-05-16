export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  badge: string;
  category: string;
}

export interface Category {
  name: string;
  icon: string;
}

export interface OrderItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'Entregado' | 'En camino' | 'Procesando' | 'Cancelado';
  items: OrderItem[];
  total: number;
}
