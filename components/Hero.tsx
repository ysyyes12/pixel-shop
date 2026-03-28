'use client'

import { Sparkles, Code, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-coral/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-mint/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto text-center">
        {/* Pixel art badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white pixel-border-sm rounded-full mb-8">
          <Sparkles className="w-4 h-4 text-coral" />
          <span className="text-sm font-medium text-soft-gray">New Products Available</span>
        </div>

        {/* Main heading */}
        <h1 className="font-pixel text-4xl sm:text-5xl lg:text-6xl text-soft-gray mb-6 leading-tight">
          Digital Products
          <br />
          <span className="text-coral">for Developers</span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-soft-gray/80 mb-10">
          Beautifully crafted templates, components, and tools to help you build 
          amazing products faster. Pixel-perfect design meets modern development.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#products" className="pixel-btn text-lg">
            Browse Products
          </a>
          <a href="#features" className="px-6 py-3 text-soft-gray font-medium hover:text-coral transition-colors">
            Learn More →
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="pixel-card">
            <div className="font-pixel text-2xl text-coral mb-1">500+</div>
            <div className="text-sm text-soft-gray/70">Products Sold</div>
          </div>
          <div className="pixel-card">
            <div className="font-pixel text-2xl text-mint mb-1">50+</div>
            <div className="text-sm text-soft-gray/70">Happy Customers</div>
          </div>
          <div className="pixel-card">
            <div className="font-pixel text-2xl text-peach mb-1">4.9</div>
            <div className="text-sm text-soft-gray/70">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  )
}
