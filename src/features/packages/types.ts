export type Category = { _id: string; name: string; description: string; image: string };

export type Package = {
  _id: string;
  name: string;
  description: string;
  images: string[];
  pricePerPerson: number;
  minGuests: number;
  category?: Category;
  menuItems: { name: string; description: string; category: string; image?: string }[];
};