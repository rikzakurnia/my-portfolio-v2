"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import blogData from '../_data/blogData';
import BlogCard from './BlogCard';
import FeaturedBlogCard from './FeaturedBlogCard';


export interface Blog {
  id: string | number;
  imgSrc: string;
  title: string;
  description: string;
  link: string;
  isHighlighted: boolean;
  date?: string; // Optional: Adds professionalism
}

const Blogs: React.FC = () => {
  const highlightedArticles = (blogData as Blog[]).filter((blog) => blog.isHighlighted);
  const regularArticles = (blogData as Blog[]).filter((blog) => !blog.isHighlighted);

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      className="container mx-auto p-8 md:p-16 min-h-screen bg-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header - Matching your Skills/About page */}
      <header className="mb-16">
        <motion.h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4" variants={itemVariants}>
          Technical Blogs & Articles
        </motion.h1>
        <motion.div className="h-1 w-20 bg-blue-500" variants={itemVariants} />
      </header>

      {/* FEATURED / HIGHLIGHTED SECTION */}
      {highlightedArticles.length > 0 && (
        <div className="mb-20">
          <motion.h2 className="text-blue-500 font-bold text-sm uppercase tracking-widest mb-8" variants={itemVariants}>
            Featured Spotlight
          </motion.h2>
          <div className="space-y-10">
            {highlightedArticles.map((blog) => (
              <motion.div key={blog.id} variants={itemVariants}>
                <FeaturedBlogCard {...blog} />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* REGULAR GRID SECTION */}
      {regularArticles.length > 0 && (
        <motion.div variants={containerVariants}>
          <div className="flex items-center gap-6 mb-10">
            <h2 className="text-gray-800 font-bold text-xl">Recent Articles</h2>
            <div className="h-[1px] flex-1 bg-gray-100" />
          </div>

          {/* Grid Layout to fill the container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((blog) => (
              <motion.div key={blog.id} variants={itemVariants}>
                <BlogCard {...blog} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.section>
  );
};

export default Blogs;