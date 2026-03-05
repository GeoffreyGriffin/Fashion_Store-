import React from 'react';
import { Camera } from 'lucide-react';

interface InspoGridProps {
  images: string[];
}

const InspoGrid: React.FC<InspoGridProps> = ({ images }) => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-light dark:text-white">Daily Inspiration</h2>
          <div className="flex items-center space-x-2 text-neutral-500 dark:text-neutral-400">
            <Camera className="h-5 w-5" />
            <span>Fresh looks</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div key={index} className="group relative cursor-pointer overflow-hidden">
              <img
                src={image}
                alt={`Inspiration ${index + 1}`}
                className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InspoGrid;