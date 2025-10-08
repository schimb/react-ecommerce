export type Product = {
  id: string;
  name: string;
  price: number;
  photos: [string, ...string[]];
  description?: string;
};

