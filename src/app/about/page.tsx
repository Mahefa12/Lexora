'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AboutPage() {
  const router = useRouter();
  return (
    <main className="min-h-screen bg-deep-black bg-grid text-foreground pb-20">
      <section className="container mx-auto px-4 pt-12">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6 gradient-text"
        >
          About Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-400 max-w-3xl"
        >
          At Lexora, we turn ideas into intelligent digital solutions. We are a forward‑thinking software development company specializing in custom software, AI‑powered systems, and high‑performance web platforms designed to help businesses operate smarter, faster, and more efficiently.
        </motion.p>
      </section>

      <section className="container mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card hoverEffect className="p-8 lg:col-span-2">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Mission</h2>
          <p className="text-gray-300">Build technology that solves real problems and unlocks new possibilities.</p>
        </Card>
        <Card hoverEffect className="p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Founded on</h2>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Innovation</li>
            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Precision</li>
            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Excellence</li>
          </ul>
        </Card>
      </section>

      <section className="container mx-auto px-4 mt-12">
        <Card hoverEffect className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">What We Do</h2>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Custom Software Development — tailored solutions built around your business needs.</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Artificial Intelligence &amp; Automation — smart systems that boost performance and efficiency.</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Web App &amp; Platform Development — fast, secure, and scalable platforms for modern businesses.</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Product Design &amp; Prototyping — transforming ideas into functional, user‑friendly experiences.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Approach</h2>
              <p className="text-gray-300">We combine strategic thinking with world‑class engineering. Every project begins with understanding your goals, challenges, and vision. Then we design, build, and refine solutions that empower your business to grow — with transparency, collaboration, and excellence at every step.</p>
            </div>
          </div>
        </Card>
      </section>

      <section className="container mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card hoverEffect className="p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Vision</h2>
          <p className="text-gray-300">To become a global leader in intelligent digital solutions, shaping a future where businesses thrive through innovation.</p>
        </Card>
        <Card hoverEffect className="p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Promise</h2>
          <p className="text-gray-300">With Lexora, you&apos;re not just getting technology — you&apos;re getting a partner committed to your success.</p>
        </Card>
      </section>

      <section className="container mx-auto px-4 mt-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Ready to build the future?</h3>
            <p className="text-gray-400">Start a project with Lexora and let&apos;s turn your vision into reality.</p>
          </div>
          <div className="flex gap-4">
            <Button size="lg" glow onClick={() => { router.push('/enquiry'); }}>Start a Project</Button>
            <Button variant="outline" size="lg" onClick={() => { router.push('/services'); }}>Explore Services</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
