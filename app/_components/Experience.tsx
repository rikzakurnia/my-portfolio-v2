"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import ExperienceCard from './ExperienceCard';
import { workExperiences, programExperiences } from '../_data/experienceData';

interface ExperienceType {
  id: number;
  companyLogo: string;
  jobTitle: string;
  company: string;
  duration: string;
  description: string;
}

const Experience: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.5,
        ease: "easeOut",
        staggerChildren: 0.15 
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <motion.section
      className="container mx-auto p-8 md:p-16 min-h-screen bg-white"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {/* Header Section - Consistent with Skills/About */}
      <header className="mb-16 md:text-left text-center">
        <motion.h1 
          className="text-3xl md:text-5xl font-bold text-gray-800 mb-4"
          variants={itemVariants}
        >
          Experience
        </motion.h1>
        <motion.div className="h-1 w-20 bg-blue-500 mx-auto md:mx-0" variants={itemVariants} />
      </header>

      {/* WORK EXPERIENCE */}
      <div className="mb-20">
        <motion.h2
          className="text-gray-700 font-bold text-sm md:text-base uppercase tracking-widest mb-10 flex items-center gap-6"
          variants={itemVariants}
        >
          Professional Career <div className="h-[1px] flex-1 bg-gray-100 hidden md:block" />
        </motion.h2>

        <div className="flex flex-col">
          {(workExperiences as ExperienceType[]).map((exp, index) => (
            <motion.div key={exp.id} variants={itemVariants}>
              <ExperienceCard
                experience={exp}
                isLast={index === workExperiences.length - 1}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* PROGRAMS & TRAINING */}
      <div className="mt-12">
        <motion.h2
          className="text-gray-700 font-bold text-sm md:text-base uppercase tracking-widest mb-10 flex items-center gap-6"
          variants={itemVariants}
        >
          Programs & Training <div className="h-[1px] flex-1 bg-gray-100 hidden md:block" />
        </motion.h2>

        <div className="flex flex-col">
          {(programExperiences as ExperienceType[]).map((exp, index) => (
            <motion.div key={exp.id} variants={itemVariants}>
              <ExperienceCard
                experience={exp}
                isLast={index === programExperiences.length - 1}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;