import React from 'react';
import { TrendingUp } from 'lucide-react';

interface TrendingPost {
  title: string;
  category: string;
  image: string;
}

interface TrendingSectionProps {
  posts: TrendingPost[];
}

const TrendingSection: React.FC<TrendingSectionProps> = ({ posts }) => {
  return (
    <section className="bg-neutral-100 dark:bg-neutral-800 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-light dark:text-white">Trending Now</h2>
          <div className="flex items-center space-x-2 text-neutral-500 dark:text-neutral-400">
            <TrendingUp className="h-5 w-5" />
            <span>Popular this week</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="mt-4">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">{post.category}</span>
                <h3 className="text-lg mt-2 dark:text-white">{post.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;