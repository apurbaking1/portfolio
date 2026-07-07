"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute right-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[100px]" />
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Experience" subtitle="My Journey" />

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-purple-500/50 via-cyan-500/50 to-transparent md:left-1/2 md:-translate-x-px" />

          {experience.map((job, i) => {
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={cn(
                  "group relative mb-12 flex items-start gap-8",
                  "md:mb-16",
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                <div
                  className={cn(
                    "hidden flex-1 md:block",
                    isLeft ? "text-right" : "text-left"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase",
                      job.color === "purple"
                        ? "bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20"
                        : "bg-cyan-500/10 text-cyan ring-1 ring-cyan-500/20"
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {job.period}
                  </span>
                </div>

                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full glass transition-all duration-300 group-hover:glow-purple md:absolute md:left-1/2 md:-translate-x-1/2">
                  <Briefcase
                    size={20}
                    className={
                      job.color === "purple" ? "text-purple-400" : "text-cyan"
                    }
                  />
                </div>

                <div className="glass glass-hover flex-1 rounded-2xl p-6 transition-all duration-500 group-hover:glow-purple">
                  <span
                    className={cn(
                      "mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase md:hidden",
                      job.color === "purple"
                        ? "bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20"
                        : "bg-cyan-500/10 text-cyan ring-1 ring-cyan-500/20"
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {job.period}
                  </span>

                  <h3 className="font-display text-xl font-bold text-white">
                    {job.company}
                  </h3>

                  <ul className="mt-3 space-y-1.5">
                    {job.positions.map((pos) => (
                      <li
                        key={pos}
                        className={cn(
                          "flex items-center gap-2 text-sm font-medium",
                          job.color === "purple"
                            ? "text-purple-300"
                            : "text-cyan"
                        )}
                      >
                        <span className="text-zinc-600">•</span>
                        {pos}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 space-y-2 border-t border-white/5 pt-4">
                    {job.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2 text-sm leading-relaxed text-zinc-400 transition-colors group-hover:text-zinc-300"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple-500/50" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="hidden flex-1 md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}