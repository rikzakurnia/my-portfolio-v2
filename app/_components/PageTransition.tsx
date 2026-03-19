"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";

const routeOrder = ["/", "/about", "/projects", "/skills", "/blogs", "/experience"];

const pageVariants = {
  initial: (direction: string) => ({
    opacity: 0,
    y: direction === "next" ? "100%" : "-100%",
  }),
  in: { opacity: 1, y: 0 },
  out: (direction: string) => ({
    opacity: 0,
    y: direction === "next" ? "-100%" : "100%",
  }),
};

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Keep track of the "current" path in state to compare it with the incoming pathname
  const [prevPath, setPrevPath] = useState(pathname);
  const [direction, setDirection] = useState("next");

  // Logic: If the pathname changed since the last render, calculate direction immediately
  if (pathname !== prevPath) {
    const currentIndex = routeOrder.indexOf(pathname === "/" ? "/about" : pathname);
    const prevIndex = routeOrder.indexOf(prevPath === "/" ? "/about" : prevPath);

    const newDirection = currentIndex > prevIndex ? "next" : "prev";
    
    // This state update during render is safe as long as it's wrapped in a conditional
    setDirection(newDirection);
    setPrevPath(pathname);
  }

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={pathname}
        custom={direction}
        variants={pageVariants}
        initial="initial"
        animate="in"
        exit="out"
        transition={{ type: "tween", ease: "easeOut", duration: 0.2 }}
        className="absolute top-0 left-0 w-full h-full overflow-y-auto p-4"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}