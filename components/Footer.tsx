'use client'

import { Heart, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-soft-gray text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-pixel text-xl mb-4">Pixel Shop</h3>
            <p className="text-white/70 mb-4 max-w-md">
              Beautifully crafted digital products for modern developers. 
              Build amazing products with our pixel-perfect templates and components.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded flex items-center justify-center hover:bg-coral transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded flex items-center justify-center hover:bg-coral transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded flex items-center justify-center hover:bg-coral transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-pixel text-sm mb-4">Products</h4>
            <ul className="space-y-2 text-white/70">
              <li><a href="#" className="hover:text-coral transition-colors">UI Kits</a></li>
              <li><a href="#" className="hover:text-coral transition-colors">Templates</a></li>
              <li><a href="#" className="hover:text-coral transition-colors">Icons</a></li>
              <li><a href="#" className="hover:text-coral transition-colors">All Products</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-pixel text-sm mb-4">Support</h4>
            <ul className="space-y-2 text-white/70">
              <li><a href="#" className="hover:text-coral transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-coral transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-coral transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-coral transition-colors">License</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © 2026 Pixel Shop. All rights reserved.
          </p>
          <p className="text-white/50 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-coral fill-coral" /> for developers
          </p>
        </div>
      </div>
    </footer>
  )
}
