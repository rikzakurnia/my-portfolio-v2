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
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <motion.section
      className="p-8 max-w-6xl mx-auto" // Added max-width for better readability on large screens
      variants={containerVariants}
      initial="hidden"
      whileInView="visible" // "whileInView" is often better for timelines than "animate"
      viewport={{ once: true, amount: 0.2 }} // Triggers when 20% of the section is visible
    >
      <motion.h1
        className="text-3xl font-bold mb-8 text-center md:text-left text-slate-900"
        variants={itemVariants}
      >
        Experience
      </motion.h1>

      {/* WORK EXPERIENCE */}
      <motion.h2
        className="text-2xl font-semibold mb-6 mt-4 text-slate-800"
        variants={itemVariants}
      >
        Work Experience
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

      {/* PROGRAMS & TRAINING */}
      <motion.h2
        className="text-2xl font-semibold mb-6 mt-12 text-slate-800"
        variants={itemVariants}
      >
        Programs & Training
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
    </motion.section>
  );
};

export default Experience;