import React from "react";
import Image from "next/image";
import { Project } from "../_types/project";
import Link from "next/link";

export const FlagshipCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="group relative w-full h-[450px] rounded-3xl overflow-hidden bg-gray-900 shadow-2xl">
      <Image
        src={project.image || ""}
        alt={project.title}
        fill
        className="object-cover opacity-50 transition-transform duration-1000 group-hover:scale-105 group-hover:opacity-40"
      />
      
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/60 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-16">
        <div className="max-w-2xl">
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            {project.title}
          </h3>
          <p className="text-gray-300 text-md leading-relaxed mb-8 line-clamp-3">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-3 mb-10">
            {project.technologies.map((tech, i) => (
              <span key={i} className="bg-white/10 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1.5 rounded-lg border border-white/20">
                {tech}
              </span>
            ))}
          </div>

          <Link 
            href={`/projects/${project.id}`}
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FlagshipCard;