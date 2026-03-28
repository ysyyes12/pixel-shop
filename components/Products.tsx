'use client'

import { useState } from 'react'
import { ShoppingCart, Check, Star } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Pixel UI Kit',
    description: 'A comprehensive UI kit with 100+ pixel-perfect components for React.',
    price: 49,
    originalPrice: 79,
    image: '🎨',
    features: ['100+ Components', 'React + TypeScript', 'Figma File Included', 'Lifetime Updates'],
    popular: true,
  },
  {
    id: 2,
    name: 'Dev Portfolio Template',
    description: 'Beautiful portfolio template designed specifically for developers.',
    price: 29,
    originalPrice: 49,
    image: '💼',
    features: ['Next.js 14', 'MDX Blog Support', 'Dark Mode', 'SEO Optimized'],
    popular: false,
  },
  {
    id: 3,
    name: 'SaaS Starter Kit',
    description: 'Everything you need to launch your SaaS product in days, not months.',
    price: 99,
    originalPrice: 149,
    image: '🚀',
    features: ['Auth + Database', 'Stripe Integration', 'Email Templates', 'Admin Dashboard'],
    popular: true,
  },
  {
    id: 4,
    name: 'Icon Pack Pro',
    description: '500+ hand-crafted pixel icons for your next project.',
    price: 19,
    originalPrice: 29,
    image: '🎯',
    features: ['500+ Icons', 'SVG + PNG', 'Multiple Sizes', 'Commercial License'],
    popular: false,
  },
]

export default function Products() {
  const [cart, setCart] = useState<number[]>([])

  const addToCart = (productId: number) => {
    setCart([...cart, productId])
  }

  return (
    <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-pixel text-3xl sm:text-4xl text-soft-gray mb-4">
            Our Products
          </h2>
          <p className="text-lg text-soft-gray/70 max-w-2xl mx-auto">
            Carefully crafted digital products to help you build better software
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className={`pixel-card relative ${product.popular ? 'ring-2 ring-coral' : ''}`}
            >
              {/* Popular badge */}
              {product.popular && (
                <div className="absolute -top-3 left-6">
                  <span className="px-3 py-1 bg-coral text-white text-xs font-bold rounded-full">
                    POPULAR
                  </span>
                </div>
              )}

              <div className="flex flex-col h-full">
                {/* Product image/icon */}
                <div className="text-6xl mb-4">{product.image}</div>

                {/* Product info */}
                <h3 className="font-pixel text-xl text-soft-gray mb-2">
                  {product.name}
                </h3>
                <p className="text-soft-gray/70 mb-4 flex-grow">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-soft-gray">
                      <Check className="w-4 h-4 text-mint" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-dashed border-soft-gray/20">
                  <div className="flex items-baseline gap-2">
                    <span className="font-pixel text-2xl text-coral">
                      ${product.price}
                    </span>
                    <span className="text-sm text-soft-gray/50 line-through">
                      ${product.originalPrice}
                    </span>
                  </div>
                  <button
                    onClick={() => addToCart(product.id)}
                    className="pixel-btn flex items-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {cart.includes(product.id) ? 'Added!' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cart summary */}
        {cart.length > 0 && (
          <div className="mt-12 pixel-card bg-mint/10">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-pixel text-soft-gray">
                  {cart.length} item(s) in cart
                </span>
              </div>
              <a
                href="/checkout"
                className="pixel-btn"
              >
                Checkout Now →
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
