export type MenuCategory =
  | "Sandwiches"
  | "Small Plates"
  | "Drinks"
  | "Desserts";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  image: string;
  tags: string[];
  featured: boolean;
  /** Optional — wire to CMS availability later */
  available?: boolean;
};

export const menuCategories: MenuCategory[] = [
  "Sandwiches",
  "Small Plates",
  "Drinks",
  "Desserts",
];

export const menuItems: MenuItem[] = [
  {
    id: "smoked-pastrami",
    name: "House Pastrami on Rye",
    description:
      "Slow-smoked pastrami, rye, brown mustard, half-sour crunch. The one you came for.",
    price: "18",
    category: "Sandwiches",
    image: "/images/pastrami.jpg",
    tags: ["signature", "smoked"],
    featured: true,
  },
  {
    id: "super-burger",
    name: "Supermensch Burger",
    description:
      "Two patties, American cheese, special sauce, pickles, griddled onion on a potato bun.",
    price: "17",
    category: "Sandwiches",
    image: "/images/burger.jpg",
    tags: ["beef"],
    featured: true,
  },
  {
    id: "crispy-fries",
    name: "Schmaltz Fries",
    description:
      "Crispy, salty, ridiculous. Side of ranch or spicy ketchup.",
    price: "7",
    category: "Small Plates",
    image: "/images/fries.jpg",
    tags: ["vegetarian"],
    featured: true,
  },
  {
    id: "latke-bites",
    name: "Latke Bites",
    description:
      "Crispy potato, apple-horseradish, chive. Shareable (if you must).",
    price: "12",
    category: "Small Plates",
    image: "/images/gallery-2.jpg",
    tags: ["vegetarian"],
    featured: false,
  },
  {
    id: "chopped-liver",
    name: "Chopped Liver Toast",
    description:
      "Schmaltz-fried onions, pickled cherry pepper, seeded rye toast.",
    price: "14",
    category: "Small Plates",
    image: "/images/gallery-1.jpg",
    tags: ["classic"],
    featured: false,
  },
  {
    id: "negroni-ish",
    name: "Navy Pier Negroni",
    description:
      "Gin, bitter citrus, amaro — bright, bitter, very SF.",
    price: "15",
    category: "Drinks",
    image: "/images/cocktail.jpg",
    tags: ["cocktail", "signature"],
    featured: true,
  },
  {
    id: "cel-ray",
    name: "Cel-Ray & Soda",
    description: "The deli classic, ice-cold.",
    price: "4",
    category: "Drinks",
    image: "/images/gallery-3.jpg",
    tags: ["NA", "classic"],
    featured: false,
  },
  {
    id: "rugelach",
    name: "Chocolate Rugelach",
    description: "Buttery, flaky, not too sweet. Coffee’s best friend.",
    price: "6",
    category: "Desserts",
    image: "/images/gallery-1.jpg",
    tags: ["vegetarian"],
    featured: false,
  },
  {
    id: "black-white",
    name: "Black & White Cookie",
    description: "Big, soft, nostalgic. Split it or don’t.",
    price: "5",
    category: "Desserts",
    image: "/images/gallery-2.jpg",
    tags: ["vegetarian", "classic"],
    featured: false,
  },
];

export function getFeaturedItems(): MenuItem[] {
  return menuItems.filter((item) => item.featured);
}

export function getItemsByCategory(category: MenuCategory): MenuItem[] {
  return menuItems.filter((item) => item.category === category);
}
