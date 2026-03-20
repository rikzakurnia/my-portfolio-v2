import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react'; // For that professional touch

interface BlogCardProps {
  imgSrc: string;
  title: string;
  description: string;
  link: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ imgSrc, title, description, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col h-full bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={imgSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-gray-800 leading-tight group-hover:text-blue-600 transition-colors">
            {title}
          </h3>
          <ArrowUpRight size={18} className="text-gray-300 group-hover:text-blue-500 transition-colors shrink-0 ml-2" />
        </div>

        <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
          {description}
        </p>

        <div className="mt-auto pt-4 border-t border-gray-50">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500">
            Read Full Article
          </span>
        </div>
      </div>
    </a>
  );
};

export default BlogCard;