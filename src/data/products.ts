import type { Product } from "../types/product";

export const mockProducts: Product[] = [
  {
    id: "t-shirt-001",
    name: "T-Shirt WOW",
    price: 30,
    photos: [
      "https://images.unsplash.com/photo-1713881842156-3d9ef36418cc?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "/images/t-shirt-001-2.jpg",
      "/images/t-shirt-001-3.jpg",
    ],
    description: "WOW! That's a great T!",
  },
  {
    id: "t-shirt-002",
    name: "T-Shirt BANG",
    price: 49.99,
    photos: [
      "https://images.unsplash.com/photo-1713881649391-a1c8ddaf83cd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
      "/images/t-shirt-002-2.jpg",
      "/images/t-shirt-002-3.jpg",
    ],
    description: "BANG! You'll look great in this tee",
  },
  {
    id: "t-shirt-003",
    name: "T-Shirt PUFF",
    price: 25.99,
    photos: [
      "https://images.unsplash.com/photo-1713881587420-113c1c43e28a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
      "/images/t-shirt-003-2.jpg",
    ],
    description: "PUFF! There goes any critizism about your look!",
  },
  {
    id: "t-shirt-004",
    name: "T-Shirt SPLASH",
    price: 39.99,
    photos: [
      "https://images.unsplash.com/photo-1693443688057-85f57b872a3c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
    ],
    description: "That's the way to make a SPLASH!",
  },
  {
    id: "shoes-001",
    name: "Shoe Show",
    price: 59.99,
    photos: [
      "https://images.unsplash.com/photo-1584735174914-6b1272458e3e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
      "/images/shoes-001-2.jpg",
      "/images/shoes-001-3.jpg",
    ],
  },
  {
    id: "shoes-002",
    name: "Shoe Shine",
    price: 59.99,
    photos: [
      "https://images.unsplash.com/photo-1706550632197-fd5981d6f099?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
      "/images/shoes-002-2.jpg",
    ],
  },
];
