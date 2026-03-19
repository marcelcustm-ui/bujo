export interface Product {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  spicyLevel: number;
  image: string;
  isAvailable: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes: string;
}

export const categories: Category[] = [
  { id: "all", name: "Semua", icon: "🍽️", count: 0 },
  { id: "cat-1", name: "Lauk Utama", icon: "🍗", count: 9 },
  { id: "cat-2", name: "Sambal", icon: "🌶️", count: 4 },
  { id: "cat-3", name: "Lalapan", icon: "🥬", count: 3 },
  { id: "cat-4", name: "Minuman", icon: "🥤", count: 5 },
  { id: "cat-5", name: "Tambahan", icon: "🍚", count: 3 },
];

export const products: Product[] = [
  // Lauk Utama
  { id: "p-1", name: "Ayam Goreng", categoryId: "cat-1", price: 12000, spicyLevel: 0, image: "🍗", isAvailable: true },
  { id: "p-2", name: "Ayam Penyet", categoryId: "cat-1", price: 14000, spicyLevel: 3, image: "🍗", isAvailable: true },
  { id: "p-3", name: "Ayam Bakar", categoryId: "cat-1", price: 15000, spicyLevel: 2, image: "🍗", isAvailable: true },
  { id: "p-4", name: "Lele Goreng", categoryId: "cat-1", price: 10000, spicyLevel: 0, image: "🐟", isAvailable: true },
  { id: "p-5", name: "Lele Penyet", categoryId: "cat-1", price: 12000, spicyLevel: 3, image: "🐟", isAvailable: true },
  { id: "p-6", name: "Bebek Goreng", categoryId: "cat-1", price: 18000, spicyLevel: 0, image: "🦆", isAvailable: true },
  { id: "p-7", name: "Bebek Penyet", categoryId: "cat-1", price: 20000, spicyLevel: 4, image: "🦆", isAvailable: false },
  { id: "p-8", name: "Ikan Nila Goreng", categoryId: "cat-1", price: 15000, spicyLevel: 0, image: "🐟", isAvailable: true },
  { id: "p-9", name: "Tempe Penyet", categoryId: "cat-1", price: 8000, spicyLevel: 2, image: "🫘", isAvailable: true },

  // Sambal
  { id: "p-10", name: "Sambal Terasi", categoryId: "cat-2", price: 2000, spicyLevel: 4, image: "🌶️", isAvailable: true },
  { id: "p-11", name: "Sambal Bawang", categoryId: "cat-2", price: 2000, spicyLevel: 3, image: "🧄", isAvailable: true },
  { id: "p-12", name: "Sambal Matah", categoryId: "cat-2", price: 3000, spicyLevel: 3, image: "🌿", isAvailable: true },
  { id: "p-13", name: "Sambal Bajak", categoryId: "cat-2", price: 2000, spicyLevel: 5, image: "🔥", isAvailable: true },

  // Lalapan
  { id: "p-14", name: "Lalapan Komplit", categoryId: "cat-3", price: 3000, spicyLevel: 0, image: "🥬", isAvailable: true },
  { id: "p-15", name: "Timun Segar", categoryId: "cat-3", price: 2000, spicyLevel: 0, image: "🥒", isAvailable: true },
  { id: "p-16", name: "Kemangi", categoryId: "cat-3", price: 1000, spicyLevel: 0, image: "🌿", isAvailable: true },

  // Minuman
  { id: "p-17", name: "Es Teh Manis", categoryId: "cat-4", price: 5000, spicyLevel: 0, image: "🧊", isAvailable: true },
  { id: "p-18", name: "Es Jeruk", categoryId: "cat-4", price: 6000, spicyLevel: 0, image: "🍊", isAvailable: true },
  { id: "p-19", name: "Teh Hangat", categoryId: "cat-4", price: 3000, spicyLevel: 0, image: "🍵", isAvailable: true },
  { id: "p-20", name: "Es Campur", categoryId: "cat-4", price: 8000, spicyLevel: 0, image: "🍧", isAvailable: true },
  { id: "p-21", name: "Jus Alpukat", categoryId: "cat-4", price: 10000, spicyLevel: 0, image: "🥑", isAvailable: true },

  // Tambahan
  { id: "p-22", name: "Nasi Putih", categoryId: "cat-5", price: 4000, spicyLevel: 0, image: "🍚", isAvailable: true },
  { id: "p-23", name: "Nasi Uduk", categoryId: "cat-5", price: 5000, spicyLevel: 0, image: "🍚", isAvailable: true },
  { id: "p-24", name: "Tahu Goreng (3pcs)", categoryId: "cat-5", price: 5000, spicyLevel: 0, image: "🫘", isAvailable: true },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
