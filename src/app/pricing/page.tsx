'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function PricingPage() {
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
          Pricing Plans
        </motion.h1>
        <p className="text-gray-400 max-w-3xl">Transparent, outcome‑focused packages. Choose the plan that fits your goals.</p>
      </section>

      <section className="container mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <Card hoverEffect className="p-8">
          <div className="flex flex-col h-full">
            <h2 className="text-2xl font-bold text-white mb-2">Starter</h2>
            <p className="text-lg font-semibold text-white mb-4">US $150 – US $360 <span className="text-xs text-gray-400">/ once‑off</span></p>
            <p className="text-gray-400 mb-6">Perfect for small businesses and individuals needing simple, high‑quality solutions.</p>
            <ul className="space-y-3 text-sm text-gray-300 flex-1">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Basic website or landing page (1–3 pages)</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Simple branding &amp; UI styling</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Mobile‑friendly design</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Basic contact form</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> 1 revision round</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Delivery in 5–10 days</li>
            </ul>
            <p className="text-gray-500 text-sm mb-4">Best for: Small brands, freelancers, portfolio sites.</p>
            <Button variant="outline" onClick={() => { router.push('/enquiry?projectType=Starter%20Website'); }}>Start Starter</Button>
          </div>
        </Card>

        <Card hoverEffect className="p-8">
          <div className="flex flex-col h-full">
            <h2 className="text-2xl font-bold text-white mb-2">Professional</h2>
            <p className="text-lg font-semibold text-white mb-4">US $710 – US $1,480 <span className="text-xs text-gray-400">/ project</span></p>
            <p className="text-gray-400 mb-6">For growing businesses requiring more functionality and custom features.</p>
            <ul className="space-y-3 text-sm text-gray-300 flex-1">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Full website or custom web platform</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Dashboard or admin panel</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Database integration</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> API integration</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Up to 3 AI‑powered features</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Security optimization</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Up to 3 revision rounds</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Delivery in 3–6 weeks</li>
            </ul>
            <p className="text-gray-500 text-sm mb-4">Best for: Startups, e‑commerce, internal business tools, SaaS prototypes.</p>
            <Button glow onClick={() => { router.push('/enquiry?projectType=Professional%20Website'); }}>Start Professional</Button>
          </div>
        </Card>

        <Card hoverEffect className="p-8">
          <div className="flex flex-col h-full">
            <h2 className="text-2xl font-bold text-white mb-2">AI &amp; Software Development</h2>
            <p className="text-lg font-semibold text-white mb-4">Starts at US $1,065 – US $4,430+</p>
            <p className="text-gray-400 mb-6">For advanced projects requiring automation, AI, or complex system development.</p>
            <ul className="space-y-3 text-sm text-gray-300 flex-1">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Custom AI models or workflow automation</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Machine learning integrations</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Chatbots &amp; virtual assistants</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Custom software or mobile app</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Scalable architecture</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Priority support</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Dedicated project manager</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Delivery timeline varies by scope</li>
            </ul>
            <p className="text-gray-500 text-sm mb-4">Best for: Businesses needing automation, analytics, predictive systems, or full software products.</p>
            <Button variant="outline" onClick={() => { router.push('/enquiry?projectType=Custom%20Software%20Solution'); }}>Discuss Scope</Button>
          </div>
        </Card>
      </section>

      <section className="container mx-auto px-4 mt-16">
        <Card hoverEffect className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Monthly Support &amp; Maintenance (Optional)</h2>
          <p className="text-lg font-semibold text-white mb-4">US $50 – US $265 <span className="text-xs text-gray-400">/ month</span></p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-300">
            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Bug fixes</li>
            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Security updates</li>
            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Content updates</li>
            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> AI performance tuning</li>
            <li className="flex items-start gap-2"><Check className="w-4 h-4 text-neon-cyan" /> Monthly backups</li>
          </ul>
          <div className="mt-8">
            <Button variant="outline" onClick={() => { router.push('/enquiry?projectType=Custom'); }}>Add Monthly Support</Button>
          </div>
        </Card>
      </section>
    </main>
  );
}
