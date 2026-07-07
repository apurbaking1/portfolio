"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Sparkles } from "lucide-react";
import { personalInfo, typingRoles } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { TypingEffect } from "@/components/ui/TypingEffect";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { SocialLinks } from "@/components/ui/SocialLinks";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.6 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-16"
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="hero-orb hero-orb-purple" />
      <div className="hero-orb hero-orb-cyan" />
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, rgba(168,85,247,0.08) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, rgba(34,211,238,0.08) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, rgba(168,85,247,0.08) 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16"
      >
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-sm font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to Web3 Opportunities
            </span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mb-3 text-sm font-medium tracking-[0.25em] text-zinc-500 uppercase"
          >
            Welcome to my portfolio
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            <span className="text-white">Hi, I&apos;m </span>
            <span className="gradient-text">{personalInfo.name}</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="mt-4 font-display text-xl font-semibold text-zinc-300 sm:text-2xl"
          >
            <TypingEffect
              words={[...typingRoles]}
              className="gradient-text"
            />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:mx-0"
          >
            {personalInfo.heroIntro}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <Button href="#contact" size="lg" className="group min-w-[180px]">
              <Mail
                size={18}
                className="transition-transform group-hover:scale-110"
              />
              Contact Me
            </Button>
            <Button
              href="/resume"
              variant="secondary"
              size="lg"
              className="group min-w-[180px]"
            >
              <Download
                size={18}
                className="transition-transform group-hover:translate-y-0.5"
              />
              Download Resume
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-8">
            <SocialLinks />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-10 hidden items-center gap-2 text-sm text-zinc-600 lg:flex"
          >
            <Sparkles size={14} className="text-purple-400" />
            <span>Currently at RAX Finance & BitRobot Network</span>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="order-1 flex justify-center lg:order-2"
        >
          <ProfileAvatar />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-zinc-500 transition-colors hover:text-cyan"
          data-cursor-hover
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  );
}