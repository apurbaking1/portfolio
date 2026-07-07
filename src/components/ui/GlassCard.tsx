"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "purple" | "cyan" | "none";
  delay?: number;
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = "none",
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -6, scale: 1.015 } : undefined}
      className={cn(
        "group glass rounded-2xl p-6 transition-all duration-500 ease-out",
        hover && "glass-hover",
        glow === "purple" && "glow-purple",
        glow === "cyan" && "glow-cyan",
        className
      )}
    >
      {children}
    </motion.div>
  );
}