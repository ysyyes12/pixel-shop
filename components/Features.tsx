'use client'

import { Zap, Shield, Heart, Code, Download, Clock } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Instant Delivery',
    description: 'Get immediate access to your purchases. No waiting, start building right away.',
    color: 'coral',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Powered by Stripe. Your payment information is always safe and encrypted.',
    color: 'mint',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every product is carefully crafted with attention to detail and quality.',
    color: 'peach',
  },
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Well-structured, documented code that follows best practices and modern standards.',
    color: 'coral',
  },
  {
    icon: Download,
    title: 'Lifetime Updates',
    description: 'Purchase once, get free updates forever. Stay current with the latest tech.',
    color: 'mint',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Got questions? We are here to help you succeed with your projects.',
    color: 'peach',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-pixel text-3xl sm:text-4xl text-soft-gray mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-soft-gray/70 max-w-2xl mx-auto">
            We are committed to providing the best digital products for developers
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            const colorClasses = {
              coral: 'bg-coral/10 text-coral',
              mint: 'bg-mint/10 text-mint',
              peach: 'bg-peach/10 text-peach',
            }[feature.color]

            return (
              <div key={idx} className="pixel-card text-center">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-lg ${colorClasses} mb-4`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-pixel text-lg text-soft-gray mb-2">
                  {feature.title}
                </h3>
                <p className="text-soft-gray/70 text-sm">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
