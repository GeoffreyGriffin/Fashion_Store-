import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <a href="/" className="text-2xl font-light dark:text-white">THE GRIFFINS</a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/trends" className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white transition">Trends</a>
            <a href="/style-guide" className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white transition">Style Guide</a>
            <a href="/inspiration" className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white transition">Inspiration</a>
            <a href="/about" className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white transition">About</a>
            <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition">
              <Search className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
            </button>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 dark:text-white" />
            ) : (
              <Menu className="h-6 w-6 dark:text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-4">
              <a href="/trends" className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white transition">Trends</a>
              <a href="/style-guide" className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white transition">Style Guide</a>
              <a href="/inspiration" className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white transition">Inspiration</a>
              <a href="/about" className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white transition">About</a>
              <div className="flex items-center">
                <ThemeToggle />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;