import { loadStripe } from '@stripe/stripe-js'

export const getStripe = () => {
  const stripePublishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  
  if (!stripePublishableKey) {
    console.warn('Stripe publishable key is not set')
    return null
  }
  
  return loadStripe(stripePublishableKey)
}

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}
