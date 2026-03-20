"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Project } from '../_types/project';
import projectsData from '../_data/projectsData';
import FlagshipCard from './FlagshipCard';
import ProjectGridCard from './ProjectGridCard';


const Projects: React.FC = () => {
  const allProjects = projectsData as Project[];

  const flagshipProject = allProjects.find((p) => p.isFlagship);
  const highlightedProjects = allProjects.filter((p) => p.category === 'highlighted' && !p.isFlagship);
  const otherProjects = allProjects.filter((p) => p.category === 'other' && !p.isFlagship);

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
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {/* Header - Consistent with About/Skills */}
      <header className="mb-16">
        <motion.h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4" variants={itemVariants}>
          Projects
        </motion.h1>
        <motion.div className="h-1 w-20 bg-blue-500" variants={itemVariants} />
      </header>

      {/* FLAGSHIP SECTION */}
      <motion.div className="mb-24" variants={itemVariants}>
        <div className="flex items-center gap-6 mb-10">
          <h2 className="text-blue-500 font-bold text-sm uppercase tracking-widest whitespace-nowrap">Highlighted Project</h2>
          <div className="h-[1px] flex-1 bg-gray-100" />
        </div>
        {flagshipProject ? (
          <FlagshipCard project={flagshipProject} />
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-gray-100 bg-gray-50/50 p-20 text-center">
            <p className="text-gray-400 font-medium">🚀 A new flagship project is under development.</p>
          </div>
        )}
      </motion.div>

      {/* HIGHLIGHTED PROJECTS - 2 COLUMN GRID */}
      {/* {highlightedProjects.length > 0 && (
        <div className="mb-24">
          <div className="flex items-center gap-6 mb-10">
            <h2 className="text-gray-800 font-bold text-xl">Other Projects</h2>
            <div className="h-[1px] flex-1 bg-gray-100" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {highlightedProjects.map((project) => (
              <motion.div key={project.id} variants={itemVariants}>
                <ProjectGridCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      )} */}

      {/* OTHER PROJECTS - 3 COLUMN GRID */}
      {otherProjects.length > 0 && (
        <div>
          <div className="flex items-center gap-6 mb-10">
            <h2 className="text-gray-800 font-bold text-xl">More Projects</h2>
            <div className="h-[1px] flex-1 bg-gray-100" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlightedProjects.map((project) => (
              <motion.div key={project.id} variants={itemVariants}>
                <ProjectGridCard project={project} isSmall />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.section>
  );
};

export default Projects;