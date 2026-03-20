import React from "react";
import Image from "next/image";
import Link from "next/link"; // Import Link
import { ArrowRight } from "lucide-react";
import { Project } from "../_types/project";

const ProjectGridCard: React.FC<{ project: Project; isSmall?: boolean }> = ({ project, isSmall }) => {
  return (
    <div className="group flex flex-col bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500">
      {/* Clickable Image */}
      <Link href={`/projects/${project.id}`} className={`relative w-full ${isSmall ? 'h-48' : 'h-64'} overflow-hidden block`}>
        <Image
          src={project.image || "/placeholder-project.jpg"}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent" />
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <Link href={`/projects/${project.id}`}>
          <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
            {project.title}
          </h3>
        </Link>
        
        <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.slice(0, 3).map((tech, i) => (
            <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-gray-400 border border-gray-200 px-2 py-1 rounded">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-[10px] font-bold text-gray-300 py-1">+ {project.technologies.length - 3}</span>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          {/* Linked Button */}
          <Link 
            href={`/projects/${project.id}`}
            className="text-blue-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2 group/btn"
          >
            View Project 
            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectGridCard;