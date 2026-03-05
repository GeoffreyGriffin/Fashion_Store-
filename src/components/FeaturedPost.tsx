import React from 'react';

interface FeaturedPostProps {
  title: string;
  category: string;
  image: string;
}

const FeaturedPost: React.FC<FeaturedPostProps> = ({ title, category, image }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="mt-4">
        <span className="text-sm text-neutral-500 dark:text-neutral-400">{category}</span>
        <h3 className="text-xl mt-2 dark:text-white">{title}</h3>
      </div>
    </div>
  );
};

export default FeaturedPost;