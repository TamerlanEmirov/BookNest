export interface Book {
  id: string;
  name: string;
  author: string;
  price: number;
  category?: string; // optional
  image: string;
  description: string;
  rating?: number;
  reviews?: number;
}
