export interface Ingredient {
  name: string;
  arabicName: string;
  category: "Halal" | "Haram" | "Doubtful";
  reason: string;
  icon?: string;
}

export interface Product {
  id: string;
  barcode?: string;
  productName: string;
  productArabicName?: string;
  category: string;
  status: "HALAL" | "HARAM" | "DOUBTFUL";
  message: string;
  trustScore: number;
  isVegetarian?: boolean | null;
  isVerifiedSource?: boolean;
  imageUrl?: string;
  ingredients: Ingredient[];
}

export type TabType = "home" | "history" | "saved" | "profile";

export interface User {
  fullName: string;
  email: string;
}
