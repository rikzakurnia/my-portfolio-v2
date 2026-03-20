import React from 'react';
import Image from 'next/image';


interface BlogCardProps {
  imgSrc: string;
  title: string;
  description: string;
  link: string;
}

export const FeaturedBlogCard: React.FC<BlogCardProps> = ({ imgSrc, title, description, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block relative w-full overflow-hidden rounded-3xl bg-gray-900 h-[400px]"
    >
      <Image
        src={imgSrc}
        alt={title}
        fill
        className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-40"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />

      <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full md:w-2/3">
     
        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight leading-tight">
          {title}
        </h3>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 line-clamp-2">
          {description}
        </p>
        <span className="text-white font-bold text-sm border-b-2 border-blue-500 pb-1">
          Explore Article →
        </span>
      </div>
    </a>
  );
};

export default FeaturedBlogCard;