"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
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

interface SocialLinksProps {
  size?: "sm" | "md";
}

export function SocialLinks({ size = "md" }: SocialLinksProps) {
  const iconSize = size === "sm" ? 16 : 18;
  const buttonSize = size === "sm" ? "h-10 w-10" : "h-11 w-11";

  return (
    <div className="flex items-center justify-center gap-3">
      {socialLinks.map((link, i) => {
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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + i * 0.08 }}
            whileHover={{ scale: 1.12, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className={`glass glass-hover group flex ${buttonSize} items-center justify-center rounded-xl text-zinc-400 transition-colors hover:text-cyan`}
            aria-label={link.name}
            data-cursor-hover
          >
            <Icon
              size={iconSize}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </motion.a>
        );
      })}
      <motion.a
        href={`mailto:${personalInfo.email}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
        whileHover={{ scale: 1.12, y: -3 }}
        whileTap={{ scale: 0.95 }}
        className={`glass glass-hover group flex ${buttonSize} items-center justify-center rounded-xl text-zinc-400 transition-colors hover:text-purple`}
        aria-label="Email"
        data-cursor-hover
      >
        <Mail
          size={iconSize}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </motion.a>
    </div>
  );
}