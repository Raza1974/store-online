"use client"

import { useState, useEffect } from "react"
import { getProductById } from "@/lib/products"
import { useCart } from "@/contexts/cart-context"
import { Star, Truck, Shield, RotateCcw, ShoppingCart } from "lucide-react"
import Link from "next/link"

export default function ProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    const prod = getProductById(params.id)
    setProduct(prod)
  }, [params.id])

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto">
        <Link href="/shop" className="text-primary hover:underline mb-8 inline-block">
          ← Back to Shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative bg-muted rounded-lg overflow-hidden aspect-square">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
            {product.discount && (
              <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-4 py-2 rounded-lg font-bold text-lg">
                -{product.discount}%
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      }
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>
            )}

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-foreground">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-2xl text-muted-foreground line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground mb-8">{product.description}</p>

            {/* Stock Status */}
            <div className="mb-6">
              {product.isUpcoming ? (
                <div className="text-primary font-semibold">Coming Soon: {product.releaseDate}</div>
              ) : (
                <div className={product.inStock ? "text-green-500 font-semibold" : "text-destructive font-semibold"}>
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </div>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            {!product.isUpcoming && product.inStock && (
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-foreground hover:bg-muted"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 border-l border-r border-border">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-foreground hover:bg-muted"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition ${
                    added ? "bg-green-500 text-white" : "bg-primary text-primary-foreground hover:opacity-90"
                  }`}
                >
                  <ShoppingCart size={20} />
                  {added ? "Added to Cart!" : "Add to Cart"}
                </button>
              </div>
            )}

            {/* Features */}
            <div className="border-t border-border pt-8 space-y-4">
              <div className="flex items-center gap-3">
                <Truck className="text-primary" size={24} />
                <div>
                  <h4 className="font-semibold text-foreground">Free Shipping</h4>
                  <p className="text-sm text-muted-foreground">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="text-primary" size={24} />
                <div>
                  <h4 className="font-semibold text-foreground">Secure Purchase</h4>
                  <p className="text-sm text-muted-foreground">100% protected transactions</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="text-primary" size={24} />
                <div>
                  <h4 className="font-semibold text-foreground">Easy Returns</h4>
                  <p className="text-sm text-muted-foreground">30-day return guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
