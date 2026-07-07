import type { Metadata } from "next";
import { PrintButton } from "@/components/resume/PrintButton";
import {
  personalInfo,
  experience,
  skills,
  achievements,
  socialLinks,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume — Apurba",
  description: "Resume of Apurba — Web3 Community Manager & Ambassador Lead",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-black px-8 py-12 text-white print:bg-white print:text-black">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 border-b border-white/10 pb-6 print:border-black/20">
          <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
          <p className="mt-2 text-lg text-zinc-400 print:text-zinc-600">
            {personalInfo.headline}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-zinc-500 print:text-zinc-600">
            <span>{personalInfo.email}</span>
            {socialLinks.map((link) => (
              <span key={link.name}>
                {link.name}:{" "}
                {"handle" in link ? link.handle : link.href}
              </span>
            ))}
          </div>
        </header>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-purple-400 print:text-purple-700">
            About
          </h2>
          <p className="leading-relaxed text-zinc-300 print:text-zinc-700">
            {personalInfo.about}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-purple-400 print:text-purple-700">
            Experience
          </h2>
          {experience.map((job) => (
            <div key={job.company} className="mb-6">
              <h3 className="text-lg font-semibold">{job.company}</h3>
              <p className="text-sm text-cyan print:text-cyan-700">
                {job.positions.join(" · ")} — {job.period}
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-zinc-400 print:text-zinc-600">
                {job.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-purple-400 print:text-purple-700">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className="rounded-full border border-white/10 px-3 py-1 text-sm print:border-black/20"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-purple-400 print:text-purple-700">
            Achievements
          </h2>
          <ul className="list-inside list-disc space-y-1 text-zinc-400 print:text-zinc-600">
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <PrintButton />
      </div>
    </div>
  );
}