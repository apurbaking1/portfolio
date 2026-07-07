"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUp } from "lucide-react";
import {
  XIcon,
  TelegramIcon,
  DiscordIcon,
  LinkedInIcon,
  GitHubIcon,
} from "@/components/icons/SocialIcons";
import { personalInfo, socialLinks } from "@/lib/data";

const iconMap = {
  twitter: XIcon,
  telegram: TelegramIcon,
  discord: DiscordIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
} as const;

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-black/50">
      <div className="section-padding mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl font-bold">
              <span className="gradient-text">{personalInfo.name}</span>
            </h3>
            <p className="mt-2 max-w-sm text-sm text-zinc-500">
              Building vibrant Web3 communities through strategy, moderation, and
              authentic engagement.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon as keyof typeof iconMap];
              const href =
                link.icon === "discord"
                  ? `https://discord.com/users/${link.handle}`
                  : link.href;

              return (
                <motion.a
                  key={link.name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:text-cyan"
                  aria-label={link.name}
                  data-cursor-hover
                >
                  <Icon size={18} />
                </motion.a>
              );
            })}
            <motion.a
              href={`mailto:${personalInfo.email}`}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:text-purple"
              aria-label="Email"
              data-cursor-hover
            >
              <Mail size={18} />
            </motion.a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-sm text-zinc-600">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights
            reserved.
          </p>
          <p className="text-sm text-zinc-600">
            Crafted with Next.js, Tailwind & Framer Motion
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-xl text-zinc-400 hover:text-white"
            aria-label="Scroll to top"
            data-cursor-hover
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}