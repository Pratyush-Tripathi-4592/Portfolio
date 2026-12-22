import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pratyush Tripathi — Software Engineer & AI Systems Builder",
    template: "%s | Pratyush Tripathi",
  },
  description:
    "Software Engineer building intelligent systems and products at the intersection of AI, iOS engineering, and scalable backend architecture. Founder of Calwise (#2 App Store) and creator of CodeSentinel AI.",
  keywords: [
    "Pratyush Tripathi",
    "Software Engineer",
    "AI Systems",
    "Agentic AI",
    "iOS Developer",
    "Calwise",
    "CodeSentinel AI",
    "TruePass",
    "LangGraph",
    "CrewAI",
    "Swift",
    "FastAPI",
  ],
  authors: [{ name: "Pratyush Tripathi", url: "https://github.com/Pratyush-Tripathi-4592" }],
  creator: "Pratyush Tripathi",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Pratyush Tripathi — Software Engineer & AI Systems Builder",
    description:
      "Engineering ideas into intelligent products. Explore case studies in Agentic AI, iOS product engineering, and scalable backend systems.",
    siteName: "Pratyush Tripathi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratyush Tripathi — Software Engineer & AI Systems Builder",
    description:
      "Engineering ideas into intelligent products. Explore Calwise, CodeSentinel AI, and TruePass.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'light' || stored === 'dark' ? stored : (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col blueprint-grid">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
