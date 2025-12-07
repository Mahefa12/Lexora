import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import logo from "../../Images/Lexora logo.png";
import { Geist, Geist_Mono } from "next/font/google";
import { Linkedin, Instagram, Github, Twitter } from "lucide-react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lexora",
  description: "Premium digital solutions and services",
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "Lexora — Software, AI, Web Platforms",
    description: "Lexora builds software, AI solutions, and high-performance web platforms.",
    url: "http://localhost:3000",
    siteName: "Lexora",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lexora — Software, AI, Web Platforms",
    description: "Lexora builds software, AI solutions, and high-performance web platforms.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header className="sticky top-0 z-30 bg-[#14203C] border-b border-white/10">
          <div className="container mx-auto px-0 h-24 flex items-center justify-between">
            <Link href="/" aria-label="Lexora Home" className="flex items-center">
              <Image src={logo} alt="Lexora logo" priority className="h-16 md:h-20 w-auto object-contain" />
            </Link>
            <nav className="flex items-center gap-6 text-sm pr-4">
              <Link href="/about" className="text-gray-300 hover:text-white">About</Link>
              <Link href="/services" className="text-gray-300 hover:text-white">Services</Link>
              <Link href="/pricing" className="text-gray-300 hover:text-white">Pricing</Link>
              <Link href="/enquiry" className="px-4 py-2 rounded-md border border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10">Request a Project</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="mt-20 border-t border-white/10 bg-black/60">
          <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-5 gap-8 text-sm">
            {/* 1. Company Information (Left side) */}
            <div className="space-y-2">
              <div className="font-bold text-white">Lexora</div>
              <p className="text-gray-400">Building intelligent software and AI-powered solutions.</p>
              <div className="space-y-1 text-gray-300">
                <p>
                  <a href="mailto:vanderspeckr@lexora.co.za" className="hover:text-white">vanderspeckr@lexora.co.za</a>
                </p>
              </div>
            </div>

            {/* 2. Quick Links (Column 1) */}
            <div>
              <div className="font-semibold text-white mb-2">Quick Links</div>
              <ul className="space-y-2 text-gray-300">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li><Link href="/services" className="hover:text-white">Services</Link></li>
                <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white">Projects / Portfolio</Link></li>
                <li><Link href="/enquiry" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>

            {/* 3. Services Links (Column 2) */}
            <div>
              <div className="font-semibold text-white mb-2">Services</div>
              <ul className="space-y-2 text-gray-300">
                <li><Link href="/services#custom" className="hover:text-white">Custom Software Development</Link></li>
                <li><Link href="/services#ai" className="hover:text-white">AI &amp; Automation</Link></li>
                <li><Link href="/services#website" className="hover:text-white">Web Platforms &amp; Dashboards</Link></li>
              </ul>
            </div>

            {/* 4. Legal (Small column) */}
            <div>
              <div className="font-semibold text-white mb-2">Legal</div>
              <ul className="space-y-2 text-gray-300">
                <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white">Terms &amp; Conditions</Link></li>
                <li><Link href="#" className="hover:text-white">Disclaimer</Link></li>
              </ul>
            </div>

            {/* 5. Social Media Icons (Right side) */}
            <div>
              <div className="font-semibold text-white mb-2">Follow</div>
              <div className="flex items-center gap-4 text-gray-300">
                <a href="#" aria-label="LinkedIn" className="hover:text-white" target="_blank" rel="noopener noreferrer"><Linkedin className="w-5 h-5" /></a>
                <a href="#" aria-label="Instagram" className="hover:text-white" target="_blank" rel="noopener noreferrer"><Instagram className="w-5 h-5" /></a>
                <a href="#" aria-label="GitHub" className="hover:text-white" target="_blank" rel="noopener noreferrer"><Github className="w-5 h-5" /></a>
                <a href="#" aria-label="X (Twitter)" className="hover:text-white" target="_blank" rel="noopener noreferrer"><Twitter className="w-5 h-5" /></a>
              </div>
            </div>
          </div>

          {/* 6. Bottom Bar */}
          <div className="border-t border-white/10">
            <div className="container mx-auto px-4 py-6 text-xs text-gray-500 flex flex-col md:flex-row items-center justify-between gap-2">
              <div>© 2025 Lexora. All rights reserved.</div>
              <div>Built with love by Lexora.</div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
