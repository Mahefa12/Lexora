'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ServicesPage() {
  const router = useRouter();
  return (
    <main className="min-h-screen bg-deep-black text-foreground pb-20 bg-grid">
      <section className="container mx-auto px-4 pt-10">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-6 gradient-text"
        >
          Services
        </motion.h1>
        <p className="text-gray-400 mb-10">
          Explore Lexora&apos;s offerings across Software, AI solutions, and high‑performance web platforms.
        </p>
      </section>

      


      <section className="container mx-auto px-4 mt-16" id="website">
        <Card className="p-8 md:p-12" hoverEffect>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-bold text-white mb-3">Web Platforms</h2>
              <p className="text-gray-400 mb-6">High‑performance, conversion‑focused websites tailored to your brand. Built with modern tooling, rigorous performance standards, and crafted motion for engagement.</p>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Design systems and component libraries</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> SEO, accessibility, and analytics instrumentation</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> CMS integrations and bespoke content workflows</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-gray-400">Discuss your goals and we’ll propose the right approach for your web platform.</p>
              <Button variant="outline" onClick={() => { router.push('/enquiry?projectType=Professional%20Website'); }}>Enquire Web Platforms</Button>
            </div>
          </div>
        </Card>
        
      </section>

      <section className="container mx-auto px-4 mt-16" id="ai">
        <Card className="p-8 md:p-12" hoverEffect>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-bold text-white mb-3">AI Solutions</h2>
              <p className="text-gray-400 mb-6">Automation and intelligent agents that scale customer service, operations, and lead handling. Integrated with your CRM and data stack.</p>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Voice and chat agents with guardrails</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Process automation and workflow orchestration</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Data pipelines and evaluation loops</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-gray-400">Ship an AI receptionist to triage inbound, capture leads, and handoff seamlessly.</p>
              <Button variant="outline" onClick={() => { router.push('/enquiry?projectType=AI%20Receptionist'); }}>Enquire AI Receptionist</Button>
            </div>
          </div>
        </Card>
        
      </section>

      <section className="container mx-auto px-4 mt-16" id="custom">
        <Card className="p-8 md:p-12" hoverEffect>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-bold text-white mb-3">Custom Engineering</h2>
              <p className="text-gray-400 mb-6">Bespoke software for complex problems. We partner deeply to architect, build, and iterate on mission‑critical systems.</p>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Roadmapping and product discovery</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Architecture reviews and technical strategy</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Long‑term build‑operate‑transfer engagements</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-gray-400">Tell us your vision. We will propose the right approach and team.</p>
              <Button glow onClick={() => { router.push('/enquiry?projectType=Custom%20Software%20Solution'); }}>Start a Custom Project</Button>
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
}
