"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Project } from '../_types/project';
import projectsData from '../_data/projectsData';
import ProjectCard from './ProjectCard';

const Projects: React.FC = () => {
  // Casting projectsData as Project[] ensures type safety for filtering
  const allProjects = projectsData as Project[];

  // Filter project data
  const flagshipProject = allProjects.find((p) => p.isFlagship);
  const highlightedProjects = allProjects.filter(
    (p) => p.category === 'highlighted' && !p.isFlagship
  );
  const otherProjects = allProjects.filter(
    (p) => p.category === 'other' && !p.isFlagship
  );

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      className="p-8 min-h-screen"
      initial="hidden"
      whileInView="visible" // Better for portfolios so animations play as user scrolls
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      {/* FLAGSHIP PROJECT */}
      <motion.div className="mb-20 max-w-6xl mx-auto" variants={itemVariants}>
        <h2 className="mb-6 text-3xl font-bold text-slate-700 pb-2 border-b-2 border-green-500 inline-block">
          Flagship Project
        </h2>

        <div className="mt-2">
          {flagshipProject ? (
            <ProjectCard project={flagshipProject} />
          ) : (
            <div className="rounded-lg border-2 border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-slate-500">
                🚀 A new exciting project is under construction. Coming soon!
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* HIGHLIGHTED PROJECTS */}
      {highlightedProjects.length > 0 && (
        <motion.div className="mb-20 max-w-6xl mx-auto" variants={containerVariants}>
          <motion.h2
            className="mb-8 text-3xl font-bold text-slate-700"
            variants={itemVariants}
          >
            Highlighted Projects
          </motion.h2>

          <div className="flex flex-col gap-12">
            {highlightedProjects.map((project) => (
              <motion.div key={project.id} variants={itemVariants}>
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* OTHER PROJECTS */}
      {otherProjects.length > 0 && (
        <motion.div className="max-w-6xl mx-auto" variants={containerVariants}>
          <motion.h2
            className="mb-8 text-3xl font-bold text-slate-700"
            variants={itemVariants}
          >
            Other Projects
          </motion.h2>

          <div className="flex flex-col gap-10">
            {otherProjects.map((project) => (
              <motion.div key={project.id} variants={itemVariants}>
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.section>
  );
};

export default Projects;