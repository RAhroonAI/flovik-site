import "./globals.css";

export const metadata = {
  title: "Flovik — Experiments in AI and medicine",
  description: "I'm Richard Ahroon, an internist and hospitalist in Karlstad, Sweden. I build small AI tools for clinical problems and write about what works and what doesn't.",
  keywords: ["Flovik", "Richard Ahroon", "AI in medicine", "clinical AI", "Swedish healthtech", "Karlstad", "builder MD"],
  authors: [{ name: "Richard Ahroon", url: "https://flovik.se" }],
  openGraph: {
    title: "Flovik — Experiments in AI and medicine",
    description: "A physician's public laboratory for AI in medicine. Small, shipped tools. Honest writeups.",
    url: "https://flovik.se",
    siteName: "Flovik",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}