export type MenuItem = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  category: "drinks" | "food" | "pastry";
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "latte",
    name: "Latte",
    description: "Espresso with steamed milk",
    priceCents: 450,
    category: "drinks",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Espresso, foam, dusting of cocoa",
    priceCents: 450,
    category: "drinks",
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    description: "Slow-steeped, smooth & bold",
    priceCents: 500,
    category: "drinks",
  },
  {
    id: "matcha",
    name: "Matcha Latte",
    description: "Ceremonial grade matcha & oat milk",
    priceCents: 550,
    category: "drinks",
  },
  {
    id: "croissant",
    name: "Butter Croissant",
    description: "Flaky, baked fresh daily",
    priceCents: 350,
    category: "pastry",
  },
  {
    id: "avocado-toast",
    name: "Avocado Toast",
    description: "Sourdough, lemon, chili flakes",
    priceCents: 850,
    category: "food",
  },
  {
    id: "breakfast-sandwich",
    name: "Breakfast Sandwich",
    description: "Egg, cheddar, arugula",
    priceCents: 750,
    category: "food",
  },
];

export const CATEGORY_LABEL: Record<MenuItem["category"], string> = {
  drinks: "Drinks",
  food: "Food",
  pastry: "Pastry",
};

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}
