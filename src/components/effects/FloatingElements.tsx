"use client";

import { motion } from "framer-motion";
import { Hexagon, Triangle, Circle, Square } from "lucide-react";

const elements = [
  { Icon: Hexagon, x: "10%", y: "20%", size: 24, delay: 0, duration: 8 },
  { Icon: Triangle, x: "85%", y: "15%", size: 20, delay: 1, duration: 10 },
  { Icon: Circle, x: "75%", y: "70%", size: 16, delay: 2, duration: 7 },
  { Icon: Square, x: "15%", y: "75%", size: 18, delay: 0.5, duration: 9 },
  { Icon: Hexagon, x: "90%", y: "45%", size: 14, delay: 1.5, duration: 11 },
  { Icon: Circle, x: "5%", y: "50%", size: 12, delay: 3, duration: 6 },
];

export function FloatingElements() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {elements.map(({ Icon, x, y, size, delay, duration }, i) => (
        <motion.div
          key={i}
          className="absolute text-purple-500/10"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon size={size} strokeWidth={1} />
        </motion.div>
      ))}
    </div>
  );
}