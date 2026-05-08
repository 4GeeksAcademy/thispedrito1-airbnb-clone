export interface Property {
  id: string;
  title: string;
  price: number;
  rating: number;
  location: string;
  images: string[];
  host: {
    name: string;
    avatar: string;
    yearsHosting: number;
  };
  amenities: string[];
  category: string;
}