"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, X, LayoutDashboard } from 'lucide-react'; // Using Lucide for a cleaner look

interface SidebarProps {
  isMobile: boolean;
  changePages: () => void;
  isSidebarVisible: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, changePages, isSidebarVisible }) => {
  const pathname = usePathname();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  const navItems = [
    { name: 'About Me', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Experience', path: '/experience' },
    { name: 'Blogs', path: '/blogs' },
  ];

  return (
    <aside
      className={`
        fixed top-0 left-0 h-full bg-zinc-950 text-zinc-400 w-72 
        border-r border-zinc-800/50 z-40
        flex flex-col transition-transform duration-300 ease-in-out
        ${isMobile && !isSidebarVisible ? '-translate-x-full' : 'translate-x-0'}
        md:translate-x-0
      `}
    >
      {/* Header / Brand */}
      <div className="p-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <LayoutDashboard size={18} />
          </div>
          <h1 className="text-sm font-semibold tracking-widest uppercase text-zinc-100">
            Rikza<span className="text-blue-500">.</span>
          </h1>
        </div>

        {isMobile && (
          <button onClick={changePages} className="text-zinc-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            const isHovered = hoveredPath === item.path;

            return (
              <li key={item.name} className="relative">
                <Link
                  href={item.path}
                  onMouseEnter={() => setHoveredPath(item.path)}
                  onMouseLeave={() => setHoveredPath(null)}
                  onClick={isMobile ? changePages : undefined}
                  className={`
                    relative flex items-center justify-between px-4 py-3 rounded-xl
                    text-sm font-medium transition-all duration-200
                    ${isActive ? 'bg-zinc-900 text-white' : 'hover:bg-zinc-900/50 hover:text-zinc-200'}
                  `}
                >
                  <span className="relative z-10">{item.name}</span>

                  {/* Arrow Animation */}
                  <AnimatePresence>
                    {(isActive || isHovered) && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronRight size={16} className={isActive ? "text-blue-500" : "text-zinc-600"} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Active Pill Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute left-0 w-1 h-5 bg-blue-500 rounded-r-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer / Status */}
      <div className="p-6 border-t border-zinc-900">
        <div className="flex items-center gap-3 px-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs text-zinc-500 font-medium">Available for Work</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;