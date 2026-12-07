import {
  Plus_Jakarta_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import { Metadata } from "next";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaBody = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-editorial-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mahmoud Ahmed — Full-Stack Developer",
  description:
    "Full-Stack Developer & B.Sc. Data Science graduate from Alexandria, Egypt building scalable web applications with TypeScript, React, Next.js, NestJS, and PostgreSQL.",
  keywords: [
    "Full Stack Developer",
    "TypeScript",
    "Next.js",
    "React",
    "NestJS",
    "Node.js",
    "PostgreSQL",
    "Alexandria",
  ],
  authors: [{ name: "Mahmoud Ahmed" }],
  openGraph: {
    title: "Mahmoud Ahmed — Full-Stack Developer",
    description:
      "Full-Stack Developer building scalable web applications with React, Next.js, Node.js, and PostgreSQL.",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${plusJakarta.variable} ${plusJakartaBody.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased selection:bg-accent selection:text-accent-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <div className="bg-noise mix-blend-overlay pointer-events-none" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
