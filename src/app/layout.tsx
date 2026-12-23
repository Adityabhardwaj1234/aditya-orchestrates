import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "ADITYA — ORCHESTRATES · Engineering Autonomy",
    template: "%s · ADITYA — ORCHESTRATES",
  },
  description:
    "Personal digital presence of Aditya Bhardwaj — AI Systems Builder exploring agentic engineering, multi-agent orchestration, MCP infrastructure, and AI-native software.",
  keywords: [
    "Aditya Bhardwaj",
    "ADITYA ORCHESTRATES",
    "Engineering Autonomy",
    "AI Systems Builder",
    "Agentic Engineering",
    "Multi-Agent Orchestration",
    "Google ADK",
    "MCP",
    "AgentX",
    "SkillBridge",
  ],
  authors: [{ name: "Aditya Bhardwaj", url: SITE.socials.github.url }],
  creator: "Aditya Bhardwaj",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.brand,
    title: "ADITYA — ORCHESTRATES · Engineering Autonomy",
    description:
      "AI Systems Builder · Agentic Engineering · Multi-Agent Orchestration · AI-Native Software.",
    images: [
      {
        url: "/images/agentx.jpg",
        width: 1408,
        height: 768,
        alt: "ADITYA — ORCHESTRATES monochrome architectural sculpture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ADITYA — ORCHESTRATES · Engineering Autonomy",
    description:
      "Exploring and building intelligent systems where AI agents, software engineering, and orchestration converge.",
    images: ["/images/agentx.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-void text-platinum antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-platinum focus:px-4 focus:py-2 focus:text-xs focus:font-mono focus:uppercase focus:tracking-widest focus:text-void"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
