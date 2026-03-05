import React from 'react';
import { Calendar, User, MessageSquare } from 'lucide-react';

interface BlogPostProps {
  title: string;
  date: string;
  author: string;
  content: string;
  image: string;
}

const BlogPost: React.FC<BlogPostProps> = ({ title, date, author, content, image }) => {
  return (
    <article className="bg-gray-800 rounded-lg overflow-hidden shadow-lg border-4 border-cyan-700 hover:shadow-2xl transition-shadow duration-300 shadow-cyan-900/50">
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
      />
      <div className="p-6">
        <h2 className="text-3xl font-bold mb-4 text-cyan-400">{title}</h2>
        <div className="flex items-center space-x-4 mb-4 text-purple-300">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{date}</span>
          </div>
          <div className="flex items-center">
            <User className="h-4 w-4 mr-2" />
            <span>{author}</span>
          </div>
        </div>
        <p className="text-gray-300 mb-4">{content}</p>
        <div className="flex items-center justify-between">
          <button className="bg-gradient-to-r from-purple-700 to-cyan-700 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-cyan-600 transition-all duration-300 flex items-center">
            <MessageSquare className="h-4 w-4 mr-2" />
            Read More
          </button>
          <div className="flex space-x-2">
            {['💫', '🌟', '🔥'].map((emoji, index) => (
              <span key={index} className="text-2xl cursor-pointer hover:transform hover:scale-125 transition-transform">
                {emoji}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;