"use client";

import { motion } from "framer-motion";
import { Users, Shield, TrendingUp, Handshake } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const highlights = [
  {
    icon: Users,
    title: "Community Operations",
    description:
      "Day-to-day moderation, support, and engagement across Discord and Telegram",
  },
  {
    icon: Shield,
    title: "Trust & Safety",
    description:
      "Scam prevention, ticket support, and maintaining a safe community environment",
  },
  {
    icon: TrendingUp,
    title: "Growth & Engagement",
    description:
      "Ambassador programs, onboarding flows, and strategies that drive active participation",
  },
  {
    icon: Handshake,
    title: "Founder-Friendly",
    description:
      "Clear communication and reliable execution — I work closely with teams to deliver results",
  },
];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-purple-600/5 blur-[120px]" />
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="About Me" subtitle="Who I Am" />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard glow="purple" className="relative overflow-hidden">
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl" />
              <div className="relative space-y-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600/20 to-cyan-500/20 ring-1 ring-purple-500/20">
                    <span className="font-display text-2xl font-bold gradient-text">
                      A
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {personalInfo.name}
                    </h3>
                    <p className="text-sm text-zinc-500">Web3 Community Professional</p>
                  </div>
                </div>
                <p className="text-base leading-[1.8] text-zinc-300">
                  {personalInfo.about}
                </p>
              </div>
            </GlassCard>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item, i) => (
              <GlassCard key={item.title} delay={i * 0.1} glow="cyan">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 transition-colors group-hover:bg-cyan-500/15">
                  <item.icon className="h-5 w-5 text-cyan" />
                </div>
                <h3 className="mb-2 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  {item.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}