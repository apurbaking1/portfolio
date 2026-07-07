"use client";

import { motion } from "framer-motion";
import {
  Users,
  MessageCircle,
  Send,
  Award,
  TrendingUp,
  Search,
  Megaphone,
  PenLine,
  Sparkles,
  Code,
  Layers,
  Palette,
} from "lucide-react";
import { XIcon, GitHubIcon } from "@/components/icons/SocialIcons";
import { skills } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const iconMap = {
  users: Users,
  "message-circle": MessageCircle,
  send: Send,
  award: Award,
  "trending-up": TrendingUp,
  search: Search,
  megaphone: Megaphone,
  "pen-line": PenLine,
  twitter: XIcon,
  sparkles: Sparkles,
  code: Code,
  layers: Layers,
  palette: Palette,
  github: GitHubIcon,
} as const;

export function Skills() {
  const web3Skills = skills.filter((s) => s.category === "web3");
  const techSkills = skills.filter((s) => s.category === "tech");

  return (
    <section id="skills" className="section-padding relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Skills & Expertise" subtitle="What I Do" />

        <div className="mb-12">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-6 font-display text-lg font-semibold text-purple-400"
          >
            Web3 & Community
          </motion.h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {web3Skills.map((skill, i) => {
              const Icon = iconMap[skill.icon as keyof typeof iconMap];
              return (
                <GlassCard key={skill.name} delay={i * 0.05} glow="purple">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                      <Icon size={20} />
                    </div>
                    <span className="font-medium text-zinc-200">
                      {skill.name}
                    </span>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>

        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-6 font-display text-lg font-semibold text-cyan"
          >
            Tech & Tools
          </motion.h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techSkills.map((skill, i) => {
              const Icon = iconMap[skill.icon as keyof typeof iconMap];
              return (
                <GlassCard key={skill.name} delay={i * 0.05} glow="cyan">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan">
                      <Icon size={20} />
                    </div>
                    <span className="font-medium text-zinc-200">
                      {skill.name}
                    </span>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}