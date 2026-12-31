import type { Metadata } from "next";
import { Anek_Devanagari, Instrument_Sans, Newsreader } from "next/font/google";
import { Contact } from "@/components/Contact";
import { Fireflies } from "@/components/Fireflies";
import { Header } from "@/components/Header";
import { ogImages } from "@/lib/metadata";
import "./globals.css";

// Names and titles are in Newsreader, a book face as sharp as the wordmark.
const title = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-title",
  display: "swap",
});

const text = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

// Neither has Devanagari. This only downloads on pages with Hindi in them.
const hindi = Anek_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hindi",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lothnic.dev"),
  title: {
    default: "Mayank Joshi | Portfolio",
    template: "%s | Mayank Joshi",
  },
  description: "Systems & machine learning engineer portfolio of Mayank Joshi",
  openGraph: {
    title: "Mayank Joshi — Systems & Machine Learning Engineer",
    description: "Systems & machine learning engineer portfolio",
    images: ogImages,
  },
  icons: {
    icon: "/seo/favicon.ico",
    apple: "/seo/icon.png",
  },
};

const themeScript = `
  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    document.documentElement.classList.toggle("dark", savedTheme !== "light");
  } catch {
    document.documentElement.classList.add("dark");
  }
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${title.variable} ${text.variable} ${hindi.variable} dark`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Fireflies />
        <Header />
        {children}
        <Contact />
      </body>
    </html>
  );
}
