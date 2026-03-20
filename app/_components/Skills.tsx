"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import Image from 'next/image';
import {  FaReact, FaPython, FaJava, FaAws, FaBrain, FaTerminal, FaDatabase, FaGithub } from 'react-icons/fa';
import {
  SiNextdotjs, SiNestjs, SiDjango, SiSpringboot, SiPostgresql,
  SiFirebase, SiMysql, SiFlask, SiJavascript, SiDocker,
  SiGo, SiGooglecloud, SiVuedotjs, SiMongodb, SiRabbitmq, 
  SiHuggingface, SiTailwindcss, SiHtml5,
} from 'react-icons/si';

// --- Custom Components ---
const QdrantIcon = ({ size = 22, inverted = false }: { size?: number; inverted?: boolean }) => (
  <div style={{ width: size, height: size }} className={`relative transition-all duration-300 ${inverted ? 'brightness-0 invert' : 'opacity-70 group-hover:opacity-100'}`}>
    <Image src="/qdrant.svg" alt="Qdrant" fill className="object-contain" />
  </div>
);

const SkillItem = ({ name, icon, description, highlight = false }: { name: string, icon: React.ReactNode, description: string, highlight?: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Styling logic for the "Inversion" effect in a light theme
  const baseStyles = highlight 
    ? 'bg-blue-500 border-transparent text-white shadow-md' // Solid Blue for Core Pillar
    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'; // Standard Light Card

  const hoverStyles = highlight
    ? 'hover:bg-white hover:border-blue-500 hover:text-blue-500' // Inverts to white bg / blue text
    : 'hover:border-gray-400 hover:text-gray-800';

  return (
    <div 
      className={`relative group flex items-center justify-between p-4 rounded-xl border transition-all duration-500 ease-out cursor-default ${baseStyles} ${hoverStyles}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-4">
        <div className={`transition-all duration-500 ${highlight && !isHovered ? 'text-white' : 'text-inherit'} group-hover:scale-110`}>
          {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement, { }) : icon}
        </div>
        <span className="text-[13px] font-bold tracking-tight uppercase">
          {name}
        </span>
      </div>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="absolute left-0 top-full mt-4 w-full min-w-[280px] p-5 text-[12px] leading-relaxed text-white bg-gray-800 shadow-xl rounded-2xl z-50 pointer-events-none"
          >
            <div className="flex items-center gap-2 mb-2">
               <div className="w-0.5 h-3 bg-blue-500 rounded-full" />
               <span className="text-blue-400 font-bold uppercase tracking-widest text-[10px]">Context</span>
            </div>
            {description}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SkillsPage = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.section 
      className="container mx-auto p-8 md:p-16 min-h-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <header className="mb-16 md:text-left text-center">
        <motion.h1 
          className="text-3xl md:text-5xl font-bold text-gray-800 mb-4"
          variants={itemVariants}
        >
          Technical Stacks and Skills
        </motion.h1>
        <motion.div className="h-1 w-20 bg-blue-500 mx-auto md:mx-0" variants={itemVariants} />
      </header>

      {/* --- BREADTH (LANGUAGES) --- */}
      <motion.div variants={itemVariants} className="mb-12">
        <div className="flex items-center gap-6 mb-8">
           <h2 className="text-blue-500 font-bold text-sm md:text-base uppercase tracking-widest whitespace-nowrap">Foundational Breadth</h2>
           <div className="h-[1px] flex-1 bg-gray-200" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {[
            { name: "Go", icon: <SiGo />, desc: "Primary for high-performance backend microservices and concurrency." },
            { name: "Python", icon: <FaPython />, desc: "Used for AI research, model fine-tuning, and backend prototyping." },
            { name: "Java", icon: <FaJava />, desc: "Enterprise Spring Boot environments and design patterns." },
            { name: "JavaScript", icon: <SiJavascript />, desc: "Building full-stack web ecosystem applications." },
            { name: "SQL", icon: <FaDatabase />, desc: "Relational schema design and performance optimization." },
            { name: "Bash", icon: <FaTerminal />, desc: "Infrastructure automation and CI/CD pipelines." },
            { name: "HTML/CSS", icon: <SiHtml5 />, desc: "Modern semantic web and layout engines." },
          ].map((lang) => (
            <SkillItem key={lang.name} name={lang.name} icon={lang.icon} description={lang.desc} />
          ))}
        </div>
      </motion.div>

      {/* --- PILLARS (THE T-SHAPE) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* PILLAR 1: INTERFACE */}
        <motion.div className="space-y-4" variants={itemVariants}>
          <h3 className="text-gray-800 text-lg font-bold">Frontend Ecosystem</h3>
          <div className="flex flex-col gap-3">
            <SkillItem name="Next.js" icon={<SiNextdotjs />} description='SEO-optimized React framework for "Sekelas".' />
            <SkillItem name="React" icon={<FaReact />} description="Standard for building reactive user interfaces." />
            <SkillItem name="Vue.js" icon={<SiVuedotjs />} description='Used in the "Smart Photo Storage" frontend.' />
            <SkillItem name="Tailwind" icon={<SiTailwindcss />} description="Utility-first styling for consistent design systems." />
            <SkillItem name="Flask" icon={<SiFlask />} description="Lightweight framework for class-based projects." />
          </div>
        </motion.div>

        {/* PILLAR 2: THE STEM (CORE SYSTEMS & DATA) */}
        <motion.div className="space-y-4" variants={itemVariants}>
          <h3 className="text-gray-800 text-lg font-bold tracking-wide">Backend System & Infrastructure</h3>
          <div className="flex flex-col gap-3 relative">
            <SkillItem name="PostgreSQL" icon={<SiPostgresql />} description="Primary RDBMS for high-integrity production data."  />
            <SkillItem name="Nest.js" icon={<SiNestjs />} description='Backend architecture for "LaundryEase".'  />
            <SkillItem name="Go (Gin)" icon={<SiGo />} description="Developing high-throughput concurrent APIs."  />
            <SkillItem name="Docker" icon={<SiDocker />} description="Containerization for scalable environment parity."  />
            <SkillItem name="AWS" icon={<FaAws />} description="Architecture utilizing EC2, S3, and Lambda."  />
            <SkillItem name="Spring Boot" icon={<SiSpringboot />} description='Architecture for "Sekelas" Application.'  />
            <SkillItem name="GCP" icon={<SiGooglecloud />} description="Certified Associate Cloud Engineer."  />
            <SkillItem name="MongoDB" icon={<SiMongodb />} description='NoSQL metadata for "Smart Photo Storage".'  />
            <SkillItem name="Firebase" icon={<SiFirebase />} description='Real-time state and auth for "Rempahpedia".'  />
            <SkillItem name="RabbitMQ" icon={<SiRabbitmq />} description="Messaging for async embedding pipelines."  />
            <SkillItem name="GitHub Actions" icon={<FaGithub />} description="Automated CI/CD pipelines and unit testing."  />
            <SkillItem name="Django" icon={<SiDjango />} description='Python backend framework for "RSUMMI".'  />
          </div>
        </motion.div>

        {/* PILLAR 3: INTELLIGENCE */}
        <motion.div className="space-y-4" variants={itemVariants}>
          <h3 className="text-gray-800 text-lg font-bold">AI & Intelligence</h3>
          <div className="flex flex-col gap-3">
            <SkillItem name="Hugging Face" icon={<SiHuggingface />} description="Model deployment and transformer integration." />
            <SkillItem name="ViT" icon={<FaBrain />} description="Vision Transformers for advanced image recognition." />
            <SkillItem name="Fine-Tuning" icon={<FaBrain />} description="Adapting large models for specific tasks." />
            <SkillItem name="Qdrant" icon={<QdrantIcon />} description='Vector storage for embedding retrieval.' />
            <SkillItem name="MySQL" icon={<SiMysql />} description="Relational data for legacy projects." />
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
};

export default SkillsPage;