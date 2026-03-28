'use client'

import { useState } from 'react'
import { ArrowLeft, CreditCard, Lock } from 'lucide-react'
import Link from 'next/link'

export default function Checkout() {
  const [isLoading, setIsLoading] = useState(false)

  const handleCheckout = async () => {
    setIsLoading(true)
    // Stripe integration will be added here
    alert('Stripe checkout will be integrated here!')
    setIsLoading(false)
  }

  return (
    <main className="min-h-screen bg-cream py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Back button */}
        <Link href="/" className="inline-flex items-center gap-2 text-soft-gray hover:text-coral mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>

        {/* Checkout card */}
        <div className="pixel-card">
          <div className="text-center mb-8">
            <h1 className="font-pixel text-2xl text-soft-gray mb-2">Checkout</h1>
            <p className="text-soft-gray/70">Complete your purchase securely</p>
          </div>

          {/* Order summary */}
          <div className="bg-cream/50 rounded-lg p-6 mb-8">
            <h2 className="font-pixel text-sm text-soft-gray mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-soft-gray">
                <span>Pixel UI Kit</span>
                <span className="font-medium">$49.00</span>
              </div>
              <div className="flex justify-between text-soft-gray">
                <span>Dev Portfolio Template</span>
                <span className="font-medium">$29.00</span>
              </div>
              <div className="border-t-2 border-dashed border-soft-gray/20 pt-3">
                <div className="flex justify-between font-pixel text-lg">
                  <span>Total</span>
                  <span className="text-coral">$78.00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment button */}
          <button
            onClick={handleCheckout}
            disabled={isLoading}
            className="w-full pixel-btn flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              'Processing...'
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Pay with Stripe
              </>
            )}
          </button>

          {/* Security note */}
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-soft-gray/50">
            <Lock className="w-4 h-4" />
            Secure payment powered by Stripe
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-8 text-center">
          <p className="text-sm text-soft-gray/50">
            Questions?{' '}
            <a href="#" className="text-coral hover:underline">
              Contact support
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}
