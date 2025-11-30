import type { Product } from "./types"

const PRODUCTS_KEY = "store_products"

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description: "High-quality noise-cancelling headphones with 30-hour battery life",
    price: 129.99,
    originalPrice: 199.99,
    discount: 35,
    image: "/wireless-headphones.jpg",
    category: "Electronics",
    inStock: true,
    rating: 4.5,
    reviews: 328,
  },
  {
    id: "2",
    name: "Organic Cotton T-Shirt",
    description: "Comfortable, breathable 100% organic cotton t-shirt",
    price: 34.99,
    originalPrice: 49.99,
    discount: 30,
    image: "/cotton-tshirt.jpg",
    category: "Clothing",
    inStock: true,
    rating: 4.2,
    reviews: 156,
  },
  {
    id: "3",
    name: "Stainless Steel Water Bottle",
    description: "Keep drinks hot or cold for 24 hours with double-wall insulation",
    price: 44.99,
    image: "/clear-water-bottle.png",
    category: "Accessories",
    inStock: true,
    rating: 4.7,
    reviews: 412,
  },
  {
    id: "4",
    name: "Yoga Mat Premium",
    description: "Non-slip, eco-friendly yoga mat for all fitness levels",
    price: 59.99,
    originalPrice: 79.99,
    discount: 25,
    image: "/yoga-mat.jpg",
    category: "Fitness",
    inStock: true,
    rating: 4.6,
    reviews: 287,
  },
  {
    id: "5",
    name: "Smart Watch Ultra",
    description: "Advanced fitness tracking, heart rate monitor, 7-day battery",
    price: 299.99,
    originalPrice: 399.99,
    discount: 25,
    image: "/smart-watch.jpg",
    category: "Electronics",
    inStock: true,
    rating: 4.4,
    reviews: 534,
  },
  {
    id: "6",
    name: "Leather Messenger Bag",
    description: "Durable leather bag perfect for work and travel",
    price: 199.99,
    image: "/leather-bag.jpg",
    category: "Accessories",
    inStock: true,
    rating: 4.8,
    reviews: 221,
  },
  {
    id: "7",
    name: "Running Shoes Pro",
    description: "Lightweight, responsive running shoes for professionals",
    price: 139.99,
    originalPrice: 179.99,
    discount: 22,
    image: "/running-shoes.jpg",
    category: "Fitness",
    inStock: false,
    rating: 4.5,
    reviews: 445,
  },
  {
    id: "8",
    name: "AI-Powered Smart Speaker",
    description: "Voice-controlled speaker with premium sound quality",
    price: 249.99,
    originalPrice: 349.99,
    discount: 28,
    image: "/smart-speaker.jpg",
    category: "Electronics",
    inStock: true,
    isUpcoming: true,
    releaseDate: "December 15, 2025",
    rating: 4.3,
    reviews: 189,
  },
]

export const getProducts = (): Product[] => {
  if (typeof window === "undefined") return INITIAL_PRODUCTS
  const stored = localStorage.getItem(PRODUCTS_KEY)
  return stored ? JSON.parse(stored) : INITIAL_PRODUCTS
}

export const initializeProducts = () => {
  if (typeof window === "undefined") return
  const existing = localStorage.getItem(PRODUCTS_KEY)
  if (!existing) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS))
  }
}

export const addProduct = (product: Omit<Product, "id">): Product => {
  const products = getProducts()
  const newProduct: Product = { ...product, id: Date.now().toString() }
  products.push(newProduct)
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  return newProduct
}

export const updateProduct = (id: string, updates: Partial<Product>) => {
  const products = getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updates }
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  }
}

export const getProductById = (id: string): Product | undefined => {
  return getProducts().find((p) => p.id === id)
}

export const getProductsByCategory = (category: string): Product[] => {
  return getProducts().filter((p) => p.category === category)
}

export const getUpcomingProducts = (): Product[] => {
  return getProducts().filter((p) => p.isUpcoming)
}
