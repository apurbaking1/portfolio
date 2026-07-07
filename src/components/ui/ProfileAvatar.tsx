"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function ProfileAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      className="relative mx-auto w-fit"
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="glass absolute -inset-4 rounded-full opacity-60 blur-sm" />
        <div className="glass absolute -inset-2 rounded-full" />

        <div className="relative rounded-full bg-gradient-to-br from-purple-500 via-cyan-400 to-purple-600 p-[3px] shadow-[0_0_60px_rgba(168,85,247,0.35),0_0_100px_rgba(34,211,238,0.15)]">
          <div className="rounded-full bg-black p-1">
            <div className="relative h-44 w-44 overflow-hidden rounded-full sm:h-52 sm:w-52 lg:h-64 lg:w-64">
              <Image
                src="/images/profile.jpg"
                alt="Apurba — Web3 Community Manager"
                fill
                priority
                sizes="(max-width: 640px) 176px, (max-width: 1024px) 208px, 256px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -inset-6 rounded-full border border-dashed border-purple-500/20"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -inset-10 rounded-full border border-cyan-500/10"
        />
      </motion.div>
    </motion.div>
  );
}