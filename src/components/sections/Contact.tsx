"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import {
  XIcon,
  TelegramIcon,
  DiscordIcon,
  LinkedInIcon,
  GitHubIcon,
} from "@/components/icons/SocialIcons";
import { personalInfo, socialLinks } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

const iconMap = {
  twitter: XIcon,
  telegram: TelegramIcon,
  discord: DiscordIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
} as const;

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to send");

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-purple-600/10 blur-[100px]" />
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Get In Touch" subtitle="Contact" />

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <GlassCard glow="cyan" className="h-full">
              <h3 className="mb-6 font-display text-xl font-semibold text-white">
                Let&apos;s Connect
              </h3>
              <p className="mb-8 text-sm leading-relaxed text-zinc-400">
                Whether you&apos;re building the next big Web3 project or
                looking for a community expert — I&apos;d love to hear from you.
              </p>

              <a
                href={`mailto:${personalInfo.email}`}
                className="mb-6 flex items-center gap-3 text-zinc-300 transition-colors hover:text-cyan"
                data-cursor-hover
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10">
                  <Mail size={18} className="text-purple-400" />
                </div>
                {personalInfo.email}
              </a>

              <div className="space-y-3">
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.icon as keyof typeof iconMap];
                  const displayValue =
                    link.icon === "discord"
                      ? link.handle
                      : link.href.replace(/https?:\/\/(www\.)?/, "");

                  return (
                    <a
                      key={link.name}
                      href={
                        link.icon === "discord" ? "#" : link.href
                      }
                      target={link.icon !== "discord" ? "_blank" : undefined}
                      rel={
                        link.icon !== "discord"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-center gap-3 text-sm text-zinc-400 transition-colors hover:text-white"
                      data-cursor-hover
                    >
                      <Icon size={16} className="text-cyan" />
                      <span className="text-zinc-500">{link.name}:</span>
                      {displayValue}
                    </a>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-3">
            <GlassCard glow="purple">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-zinc-400"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-600 transition-colors focus:border-purple-500/50 focus:outline-none"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-zinc-400"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-600 transition-colors focus:border-purple-500/50 focus:outline-none"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-600 transition-colors focus:border-purple-500/50 focus:outline-none"
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </Button>

                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-sm text-green-400"
                  >
                    <CheckCircle size={16} />
                    Message sent successfully! I&apos;ll get back to you soon.
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-sm text-red-400"
                  >
                    <AlertCircle size={16} />
                    Something went wrong. Please try again or email me directly.
                  </motion.div>
                )}
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}