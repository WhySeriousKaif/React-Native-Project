import { ImageSourcePropType } from "react-native";

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: ImageSourcePropType | string;
};

export const products: Product[] = [
  {
    id: "101",
    categoryId: "1",
    name: "Spiral Notebook",
    price: 65,
    quantity: "200 pages",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80",
  },
  {
    id: "102",
    categoryId: "1",
    name: "Gel Pens",
    price: 45,
    quantity: "Pack of 5",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80",
  },
  {
    id: "103",
    categoryId: "2",
    name: "Laptop Stand",
    price: 499,
    quantity: "1 piece",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
  },
  {
    id: "104",
    categoryId: "2",
    name: "Scientific Calculator",
    price: 650,
    quantity: "1 piece",
    image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400&q=80",
  },
  {
    id: "105",
    categoryId: "3",
    name: "Chocolate Cookies",
    price: 40,
    quantity: "100 g",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80",
  },
  {
    id: "106",
    categoryId: "3",
    name: "Roasted Peanuts",
    price: 35,
    quantity: "150 g",
    image: "https://images.unsplash.com/photo-1514733670139-4d87a1941d55?w=400&q=80",
  },
  {
    id: "107",
    categoryId: "4",
    name: "Steel Water Bottle",
    price: 299,
    quantity: "750 ml",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80",
  },
  {
    id: "108",
    categoryId: "4",
    name: "Sports Bottle",
    price: 199,
    quantity: "1 litre",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&q=80",
  },
  {
    id: "109",
    categoryId: "5",
    name: "Study Lamp",
    price: 399,
    quantity: "1 piece",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
  },
  {
    id: "110",
    categoryId: "5",
    name: "Desk Organizer",
    price: 249,
    quantity: "1 piece",
    image: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?w=400&q=80",
  },
];
