import React from 'react';
import { Sparkles, TrendingUp, Camera, Search } from 'lucide-react';
import Navbar from './components/Navbar';
import FeaturedPost from './components/FeaturedPost';
import TrendingSection from './components/TrendingSection';
import InspoGrid from './components/InspoGrid';

function App() {
  const trendingPosts = [
    {
      title: "Minimalist Wardrobe Essentials",
      category: "Style Guide",
      image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Sustainable Fashion Brands",
      category: "Eco-Fashion",
      image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Street Style Lookbook",
      category: "Trends",
      image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=800",
    }
  ];

  const inspoImages = [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 transition-colors">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-[70vh] bg-neutral-900">
        <img 
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1200" 
          alt="Hero"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-7xl font-light text-white mb-6">THE GRIFFINS</h1>
            <p className="text-xl text-neutral-200 mb-8">Curated Fashion • Daily Inspiration • Trending Styles</p>
            <div className="flex items-center justify-center space-x-6">
              <button className="px-8 py-3 bg-white text-neutral-900 dark:bg-neutral-800 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 transition">
                Explore Collections
              </button>
              <button className="px-8 py-3 border border-white text-white hover:bg-white/10 transition">
                Daily Inspo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-light dark:text-white">Featured Stories</h2>
          <div className="flex items-center space-x-2 text-neutral-500 dark:text-neutral-400">
            <Sparkles className="h-5 w-5" />
            <span>Curated picks</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {trendingPosts.slice(0, 2).map((post, index) => (
            <FeaturedPost key={index} {...post} />
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <TrendingSection posts={trendingPosts} />

      {/* Inspiration Grid */}
      <InspoGrid images={inspoImages} />

      {/* Newsletter */}
      <section className="bg-neutral-900 dark:bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-light mb-6">Join Our Community</h2>
          <p className="text-neutral-400 mb-8 max-w-2xl mx-auto">
            Get weekly updates on the latest trends, style guides, and exclusive content.
          </p>
          <div className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 bg-neutral-800 dark:bg-neutral-900 border-none focus:ring-2 focus:ring-neutral-700"
            />
            <button className="px-6 py-3 bg-white text-neutral-900 dark:bg-neutral-800 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-100 dark:bg-neutral-800 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-medium mb-4 dark:text-white">About</h3>
              <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
                <li>Our Story</li>
                <li>Team</li>
                <li>Careers</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4 dark:text-white">Categories</h3>
              <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
                <li>Style Guide</li>
                <li>Trends</li>
                <li>Collections</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4 dark:text-white">Support</h3>
              <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
                <li>FAQ</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4 dark:text-white">Follow Us</h3>
              <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
                <li>Instagram</li>
                <li>Pinterest</li>
                <li>Twitter</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-700 text-center text-neutral-600 dark:text-neutral-400">
            © 2024 THE GRIFFINS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;