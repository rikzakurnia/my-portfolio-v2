"use client";

import { motion, Variants } from 'framer-motion';
import blogData from '../_data/blogData';
import BlogCard from './BlogCard';

// src/types/blog.ts
export interface Blog {
  id: string | number;
  imgSrc: string;
  title: string;
  description: string;
  link: string;
  isHighlighted: boolean;
}

const Blogs: React.FC = () => {
  // Type-safe filtering
  const highlightedArticles = (blogData as Blog[]).filter((blog) => blog.isHighlighted);
  const regularArticles = (blogData as Blog[]).filter((blog) => !blog.isHighlighted);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      className="bg-slate-50 py-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HIGHLIGHTED ARTICLE SECTION */}
        {highlightedArticles.length > 0 && (
          <motion.div className="mb-20" variants={containerVariants}>
            <motion.h2
              className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-green-500 pl-4"
              variants={itemVariants}
            >
              Highlighted Article
            </motion.h2>

            <div className="flex flex-col gap-12">
              {highlightedArticles.map((blog) => (
                <motion.div key={blog.id} variants={itemVariants}>
                  <BlogCard {...blog} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* REGULAR ARTICLES SECTION */}
        {regularArticles.length > 0 && (
          <motion.div variants={containerVariants}>
            <motion.h2
              className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-green-400 pl-4"
              variants={itemVariants}
            >
              Other Articles
            </motion.h2>

            <div className="flex flex-col gap-10">
              {regularArticles.map((blog) => (
                <motion.div key={blog.id} variants={itemVariants}>
                  <BlogCard {...blog} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
};

export default Blogs;