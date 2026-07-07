import { personalInfo, socialLinks } from "@/lib/data";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    jobTitle: "Web3 Community Manager",
    description: personalInfo.about,
    email: personalInfo.email,
    url: "https://apurba.dev",
    sameAs: socialLinks
      .filter((link) => link.href !== "#")
      .map((link) => link.href),
    knowsAbout: [
      "Web3",
      "Community Management",
      "Blockchain",
      "Discord Moderation",
      "Ambassador Programs",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}