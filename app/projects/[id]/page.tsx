"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowLeft, Github, ExternalLink, Youtube } from 'lucide-react';
import projectsData from '../../_data/projectsData'; // Adjust path as needed
import { Project } from '../../_types/project';

const ProjectDetail = () => {
  const { id } = useParams();
  const router = useRouter();
  
  const project = (projectsData as Project[]).find(p => String(p.id) === id);

  if (!project) return <div className="p-20 text-center text-gray-500 font-medium">Project not found.</div>;

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto p-8 md:p-20 min-h-screen bg-white"
    >
      {/* Back Button */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-400 hover:text-blue-500 transition-colors mb-12 font-bold text-sm uppercase tracking-widest"
      >
        <ArrowLeft size={16} /> Back to Projects
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: Visuals */}
        <div className="space-y-6">
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
            <Image 
              src={project.image || "/placeholder.jpg"} 
              alt={project.title} 
              fill 
              className="object-cover"
            />
          </div>
          
          {/* Action Links */}
          <div className="flex flex-wrap gap-4">
            {project.repoLink && (
              <a href={project.repoLink} target="_blank" className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white p-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg">
                <Github size={18} /> Repository
              </a>
            )}
            {project.demoLink && (
              <a href={project.demoLink} target="_blank" className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
                <Youtube size={18} /> Live Demo
              </a>
            )}
          </div>
        </div>

        {/* Right: Technical Information */}
        <div className="space-y-10">
          <header>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{project.title}</h1>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <span key={tech} className="text-[10px] font-bold uppercase tracking-widest text-blue-500 bg-blue-50 px-3 py-1 rounded-lg">
                  {tech}
                </span>
              ))}
            </div>
          </header>

          <section>
            <h2 className="text-gray-800 font-bold text-xl mb-4">Overview</h2>
            <p className="text-gray-500 leading-relaxed text-lg">
              {project.description}
            </p>
          </section>

          {/* This is where the info we "removed" from the card goes! */}
          <section>
            <h2 className="text-gray-800 font-bold text-xl mb-4">Key Features & Technical Implementation</h2>
            <ul className="space-y-4">
              {project.highlights.map((highlight, i) => (
                <li key={i} className="flex gap-4 items-start text-gray-500">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                  <span className="leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </motion.main>
  );
};

export default ProjectDetail;