export const CATEGORIES = [
  { name: "Maquillaje", icon: "https://picsum.photos/seed/makeup/200/200" },
  { name: "Cuidado de la Piel", icon: "https://picsum.photos/seed/skincare/200/200" },
  { name: "Brochas y Esponjas", icon: "https://picsum.photos/seed/brushes/200/200" },
  { name: "Accesorios", icon: "https://picsum.photos/seed/accessories/200/200" },
  { name: "Perfumes", icon: "https://picsum.photos/seed/perfume/200/200" },
  { name: "Capilar", icon: "https://picsum.photos/seed/hair/200/200" }
];

import { Product, Order } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Tote Bag Intensamente Dy2082",
    price: 12000,
    oldPrice: 25000,
    image: "https://picsum.photos/seed/tote/400/400",
    badge: "¡OFERTA!",
    category: "Accesorios"
  },
  {
    id: 2,
    name: "Kit Piedritas Crystal Ref CR20",
    price: 5000,
    oldPrice: 10000,
    image: "https://picsum.photos/seed/stones/400/400",
    badge: "¡OFERTA!",
    category: "Maquillaje"
  },
  {
    id: 3,
    name: "Brocha Individual Gota Mini P200",
    price: 3000,
    oldPrice: 6000,
    image: "https://picsum.photos/seed/brush1/400/400",
    badge: "¡OFERTA!",
    category: "Brochas y Esponjas"
  },
  {
    id: 4,
    name: "Brocha Individual Ojos Interior P204",
    price: 3000,
    oldPrice: 6000,
    image: "https://picsum.photos/seed/brush2/400/400",
    badge: "¡OFERTA!",
    category: "Brochas y Esponjas"
  },
  {
    id: 5,
    name: "Labial Matte Larga Duración",
    price: 15000,
    oldPrice: 20000,
    image: "https://picsum.photos/seed/lipstick/400/400",
    badge: "NUEVO",
    category: "Maquillaje"
  },
  {
    id: 6,
    name: "Serum Vitamina C Iluminador",
    price: 45000,
    oldPrice: 55000,
    image: "https://picsum.photos/seed/serum/400/400",
    badge: "TOP",
    category: "Cuidado de la Piel"
  },
  {
    id: 7,
    name: "Perfume Floral Elegance 50ml",
    price: 85000,
    oldPrice: 110000,
    image: "https://picsum.photos/seed/perfume2/400/400",
    badge: "PREMIUM",
    category: "Perfumes"
  },
  {
    id: 8,
    name: "Mascarilla Capilar Reparación Total",
    price: 28000,
    oldPrice: 35000,
    image: "https://picsum.photos/seed/hairmask/400/400",
    badge: "OFERTA",
    category: "Capilar"
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "ORD-9283",
    date: "15 Abr 2024",
    status: "Entregado",
    total: 32000,
    items: [
      { ...PRODUCTS[0], quantity: 1, price: 12000 },
      { ...PRODUCTS[1], quantity: 4, price: 5000 }
    ]
  },
  {
    id: "ORD-8172",
    date: "10 Abr 2024",
    status: "Entregado",
    total: 15000,
    items: [
      { ...PRODUCTS[4], quantity: 1, price: 15000 }
    ]
  },
  {
    id: "ORD-7654",
    date: "05 Abr 2024",
    status: "Cancelado",
    total: 45000,
    items: [
      { ...PRODUCTS[5], quantity: 1, price: 45000 }
    ]
  }
];

export const ALL_BRANDS = [
  { name: "Ruby Rose", logo: "https://picsum.photos/seed/br1/200/100", category: "Maquillaje" },
  { name: "Angels", logo: "https://picsum.photos/seed/br2/200/100", category: "Maquillaje/Skin" },
  { name: "Atenea", logo: "https://picsum.photos/seed/br3/200/100", category: "Brochas/Maquillaje" },
  { name: "Ame", logo: "https://picsum.photos/seed/br4/200/100", category: "Maquillaje" },
  { name: "Ushas", logo: "https://picsum.photos/seed/br5/200/100", category: "Maquillaje" },
  { name: "Bioaqua", logo: "https://picsum.photos/seed/br6/200/100", category: "Cuidado Piel" },
  { name: "Goc", logo: "https://picsum.photos/seed/br7/200/100", category: "Maquillaje" },
  { name: "L.A. Girl", logo: "https://picsum.photos/seed/br8/200/100", category: "Maquillaje" },
  { name: "Montoc", logo: "https://picsum.photos/seed/br9/200/100", category: "Maquillaje" },
  { name: "Kleancolor", logo: "https://picsum.photos/seed/br10/200/100", category: "Maquillaje" },
  { name: "Samy", logo: "https://picsum.photos/seed/br11/200/100", category: "Maquillaje" },
  { name: "Beauty Glazed", logo: "https://picsum.photos/seed/br12/200/100", category: "Maquillaje" },
  { name: "The Ordinary", logo: "https://picsum.photos/seed/br13/200/100", category: "Cuidado Piel" },
  { name: "Cosrx", logo: "https://picsum.photos/seed/br14/200/100", category: "Cuidado Piel" },
  { name: "CeraVe", logo: "https://picsum.photos/seed/br15/200/100", category: "Cuidado Piel" },
  { name: "Neutrogena", logo: "https://picsum.photos/seed/br16/200/100", category: "Cuidado Piel" },
  { name: "D'Luchi", logo: "https://picsum.photos/seed/br17/200/100", category: "Cuidado Capilar" },
  { name: "Kaba", logo: "https://picsum.photos/seed/br18/200/100", category: "Cuidado Capilar" },
  { name: "Fridda Dorsch", logo: "https://picsum.photos/seed/br19/200/100", category: "Cuidado Capilar" },
  { name: "Dolce Bella", logo: "https://picsum.photos/seed/br20/200/100", category: "Maquillaje" }
];
