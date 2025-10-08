import type { Product } from "../types/product";

export const mockProducts: Product[] = [
  {
    id: "t-shirt-001",
    name: "t-shirt-WOW",
    price: 29.99,
    photos: [
      "/images/t-shirt-001-1.jpg",
      "/images/t-shirt-001-2.jpg",
      "/images/t-shirt-001-3.jpg",
    ],
    description: "WOW! That's a great T!",
  },
  {
    id: "t-shirt-002",
    name: "t-shirt-BANG",
    price: 49.99,
    photos: [
      "/images/t-shirt-002-1.jpg",
      "/images/t-shirt-002-2.jpg",
      "/images/t-shirt-002-3.jpg",
    ],
    description: "BANG! You'll look great in this tee",
  },
  {
    id: "t-shirt-003",
    name: "t-shirt-PUFF",
    price: 25.99,
    photos: ["/images/t-shirt-003-1.jpg", "/images/t-shirt-003-2.jpg"],
    description: "PUFF! There goes any critizism about your look!",
  },
  {
    id: "t-shirt-004",
    name: "t-shirt-SPLASH",
    price: 39.99,
    photos: ["/images/t-shirt-004.jpg"],
    description: "That's the way to make a SPLASH!",
  },
  {
    id: "shoes-001",
    name: "shoe-show",
    price: 59.99,
    photos: [
      "/images/shoes-001-1.jpg",
      "/images/shoes-001-2.jpg",
      "/images/shoes-001-3.jpg",
    ],
  },
  {
    id: "shoes-002",
    name: "shoe-shine",
    price: 59.99,
    photos: ["/images/shoes-002-1.jpg", "/images/shoes-002-2.jpg"],
  },
];
