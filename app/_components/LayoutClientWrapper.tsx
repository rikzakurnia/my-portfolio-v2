"use client";

import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import PageTransition from "./PageTransition";

export default function LayoutClientWrapper({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);
  const [isSidebarVisible, setSidebarVisible] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.matchMedia("(max-width: 767px)").matches);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setSidebarVisible(!isSidebarVisible);

  return (
    <div className="flex min-h-screen">
      <Sidebar 
        isMobile={isMobile} 
        changePages={toggleSidebar} 
        isSidebarVisible={isSidebarVisible} 
      />
      
      <main className="flex-grow bg-white overflow-hidden md:ml-70 xl:ml-70 relative">
        <PageTransition>
          {children}
        </PageTransition>
      </main>

      {isMobile && (
        <button
          className="fixed bottom-4 right-4 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg z-50 font-bold"
          onClick={toggleSidebar}
        >
          {isSidebarVisible ? 'Hide' : 'Menu'}
        </button>
      )}
    </div>
  );
}