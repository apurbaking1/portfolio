"use client";

import { motion } from "framer-motion";
import { Trophy, Shield, Users, Star, Award } from "lucide-react";
import { achievements } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const achievementIcons = [Trophy, Shield, Award, Users, Star];

export function Achievements() {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading title="Achievements" subtitle="Highlights" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, i) => {
            const Icon = achievementIcons[i] ?? Star;
            const isFeatured = i < 2;

            return (
              <GlassCard
                key={achievement}
                delay={i * 0.08}
                glow={i % 2 === 0 ? "purple" : "cyan"}
                className={isFeatured ? "sm:col-span-1" : ""}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/20 to-cyan-500/20 ring-1 ring-white/5 transition-all duration-300 group-hover:ring-purple-500/20">
                    <Icon
                      className={`h-5 w-5 ${i === 0 ? "text-yellow-400" : "text-cyan"}`}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium leading-snug text-white">
                      {achievement}
                    </p>
                    <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.15 }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400"
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}