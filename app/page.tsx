'use client'

import { useState } from 'react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <main className="min-h-screen bg-white">
      {/* Premium Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold">👗</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Create a luxury fashion b</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-gray-900 font-medium">Home</a>
              <a href="#collections" className="text-gray-700 hover:text-gray-900 font-medium">Collections</a>
              <a href="#featured" className="text-gray-700 hover:text-gray-900 font-medium">Featured</a>
              <a href="#about" className="text-gray-700 hover:text-gray-900 font-medium">About</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900 font-medium">Contact</a>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="text-pink-600 hover:opacity-75">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="text-pink-600 hover:opacity-75">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              <button className="text-pink-600 hover:opacity-75 relative">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-pink-600 rounded-full flex items-center justify-center text-xs text-white">0</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Split Layout */}
      <section className="relative min-h-screen bg-gradient-to-br from-pink-600 via-purple-600 to-indigo-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative grid grid-cols-1 lg:grid-cols-2 min-h-screen">
          {/* Left Content */}
          <div className="flex items-center px-4 sm:px-6 lg:px-12 py-20">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Luxury Fashion at Create a luxury fashion b
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                Discover our exclusive collection of premium fashion and accessories, curated for the discerning style enthusiast.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg">
                  Shop Collection
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-200">
                  View Lookbook
                </button>
              </div>
            </div>
          </div>
          {/* Right Image Placeholder */}
          <div className="hidden lg:flex items-center justify-center p-12">
            <div className="w-full h-96 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <div className="text-center text-white/80">
                <div className="w-24 h-24 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-4xl">👗</span>
                </div>
                <p className="text-lg">Featured Collection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section id="collections" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Collections
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Carefully curated fashion pieces for every occasion
            </p>
          </div>
          
          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            
              <div key={0} className="group cursor-pointer">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                    <div className="w-20 h-20 bg-pink-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-3xl">✨</span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-pink-600 transition-colors">
                      Designer Collections
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      Exclusive designer pieces and limited edition items from renowned fashion houses worldwide.
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-pink-600">
                        $105
                      </div>
                      <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity text-sm font-medium">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            
              <div key={1} className="group cursor-pointer">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                    <div className="w-20 h-20 bg-pink-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-3xl">💎</span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-pink-600 transition-colors">
                      Luxury Accessories
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      Premium handbags, jewelry, and accessories to complement your sophisticated style.
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-pink-600">
                        $174
                      </div>
                      <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity text-sm font-medium">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            
              <div key={2} className="group cursor-pointer">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                    <div className="w-20 h-20 bg-pink-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-3xl">👥</span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-pink-600 transition-colors">
                      Personal Styling
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      One-on-one styling consultations to create the perfect wardrobe for your lifestyle.
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-pink-600">
                        $166
                      </div>
                      <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity text-sm font-medium">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-pink-600 via-purple-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Stay in Style</h2>
          <p className="text-xl text-white/90 mb-8">Get exclusive access to new collections and special offers</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-lg border-0 text-gray-900 placeholder-gray-500"
            />
            <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Visit Our Boutique
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience luxury fashion with personalized styling services
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">📍</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Visit Our Boutique</h3>
                  <p className="text-gray-600">123 Fashion Avenue<br />New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">📞</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Call Us</h3>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">📧</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                  <p className="text-gray-600">hello@create a luxury fashion b.com</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6">Get in Touch</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pink-500 focus:outline-none" />
                  <input type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pink-500 focus:outline-none" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pink-500 focus:outline-none" />
                <textarea placeholder="Your Message" rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pink-500 focus:outline-none"></textarea>
                <button className="bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity w-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}