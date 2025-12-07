'use client';

import React, { useState } from 'react';
import { Hero } from '@/components/sections/Hero';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Toast } from '@/components/ui/Toast';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, projectType: 'General Enquiry', message })
      });
      const data = await res.json();
      if (res.ok && data?.status === 'sent') {
        setToastMessage('Message sent! We will get back to you.');
        setShowToast(true);
        setName('');
        setEmail('');
        setMessage('');
      } else if (res.ok && data?.status === 'simulated') {
        setToastMessage('Message simulated (no SMTP credentials). Configure BREVO_API_KEY to send.');
        setShowToast(true);
      } else {
        setToastMessage(data?.error || 'Failed to send message');
        setShowToast(true);
      }
    } catch {
      setToastMessage('Network error. Please try again.');
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-deep-black text-foreground pb-20 bg-grid">
      <Hero />

      <section className="container mx-auto px-4 mt-16">
        <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold mb-6 gradient-text">Services Overview</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card hoverEffect className="p-8 h-full flex flex-col">
            <h3 className="text-2xl font-bold text-white mb-2">Custom Software Development</h3>
            <p className="text-gray-400 mb-4">Tailor-made applications built to solve your specific business challenges with efficiency, scalability, and modern engineering.</p>
            <Button variant="outline" className="mt-auto" onClick={() => router.push('/services#custom')}>→ Learn More</Button>
          </Card>
          <Card hoverEffect className="p-8 h-full flex flex-col">
            <h3 className="text-2xl font-bold text-white mb-2">AI &amp; Automation Solutions</h3>
            <p className="text-gray-400 mb-4">Intelligent systems that automate workflows, enhance decision-making, and unlock new levels of productivity using advanced AI techniques.</p>
            <Button variant="outline" className="mt-auto" onClick={() => router.push('/services#ai')}>→ Learn More</Button>
          </Card>
          <Card hoverEffect className="p-8 h-full flex flex-col">
            <h3 className="text-2xl font-bold text-white mb-2">Web Platforms &amp; Dashboards</h3>
            <p className="text-gray-400 mb-4">Fast, secure, and intuitive web platforms designed for performance—complete with admin dashboards, data management, and seamless user experiences.</p>
            <Button variant="outline" className="mt-auto" onClick={() => router.push('/services#website')}>→ Learn More</Button>
          </Card>
        </div>
      </section>

      <section className="container mx-auto px-4 mt-16">
        <Card hoverEffect className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Why Choose Lexora</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-300">
            <div className="space-y-3">
              <div>
                <h3 className="text-white font-semibold mb-1">Fast Turnaround Times</h3>
                <p className="text-gray-400">We move quickly without compromising quality, ensuring your project is delivered on schedule.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">High-Quality Engineering</h3>
                <p className="text-gray-400">Reliable, scalable, and maintainable systems built with modern practices.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">AI-Driven Efficiency</h3>
                <p className="text-gray-400">Intelligent automation and machine learning to help your business operate smarter.</p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <h3 className="text-white font-semibold mb-1">Transparent Communication</h3>
                <p className="text-gray-400">Clear, open updates from planning to deployment.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Scalable Solutions</h3>
                <p className="text-gray-400">Systems that grow with your business—flexible and future-ready.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Modern Design &amp; UX Principles</h3>
                <p className="text-gray-400">Beautiful products with seamless, intuitive user experiences.</p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      <section className="container mx-auto px-4 mt-16">
        <Card hoverEffect className="p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Pricing Preview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div className="glass-panel p-6 rounded-lg border border-white/10">
              <div className="font-semibold">Starter</div>
              <div className="neon-text-cyan text-3xl font-bold tracking-tight mt-1">$150</div>
            </div>
            <div className="glass-panel p-6 rounded-lg border border-white/10">
              <div className="font-semibold">Professional</div>
              <div className="neon-text-cyan text-3xl font-bold tracking-tight mt-1">$710</div>
            </div>
            <div className="glass-panel p-6 rounded-lg border border-white/10">
              <div className="font-semibold">AI &amp; Custom Software</div>
              <div className="neon-text-cyan text-3xl font-bold tracking-tight mt-1">$1,065</div>
            </div>
          </div>
          <Button variant="outline" className="mt-8" onClick={() => router.push('/pricing')}>View Full Pricing →</Button>
        </Card>
      </section>

      <section className="container mx-auto px-4 mt-16">
        <Card hoverEffect className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">How We Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm text-gray-300">
            <div className="glass-panel p-4 rounded-lg border border-white/10">
              <div className="text-white font-semibold mb-1">1. Discovery</div>
              <div className="text-gray-400">Understand requirements</div>
            </div>
            <div className="glass-panel p-4 rounded-lg border border-white/10">
              <div className="text-white font-semibold mb-1">2. Design</div>
              <div className="text-gray-400">UX/UI + system architecture</div>
            </div>
            <div className="glass-panel p-4 rounded-lg border border-white/10">
              <div className="text-white font-semibold mb-1">3. Development</div>
              <div className="text-gray-400">Build and iterate</div>
            </div>
            <div className="glass-panel p-4 rounded-lg border border-white/10">
              <div className="text-white font-semibold mb-1">4. Launch &amp; Support</div>
              <div className="text-gray-400">Deploy, optimize, and maintain</div>
            </div>
          </div>
          <div className="mt-6 text-gray-300">Trusted by entrepreneurs, startups, and growing businesses.</div>
        </Card>
      </section>

      <section className="container mx-auto px-4 mt-16">
        <Card hoverEffect className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Contact</h2>
          <p className="text-gray-400 mb-6">Tell us about your project. We’ll respond promptly.</p>
          <form onSubmit={handleContactSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input placeholder="Name" required value={name} onChange={(e) => setName(e.target.value)} />
            <Input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <Textarea placeholder="Message" className="md:col-span-2 min-h-[140px]" required value={message} onChange={(e) => setMessage(e.target.value)} />
            <div className="md:col-span-2 flex items-center gap-4">
              <Button type="submit" size="lg" glow disabled={loading}>Send Message</Button>
              <a href="mailto:vanderspeckr@lexora.co.za" className="text-neon-cyan"></a>
            </div>
          </form>
        </Card>
      </section>

      <section className="container mx-auto px-4 mt-16">
        <Card hoverEffect className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <div className="text-white font-semibold mb-1">How long does a project take?</div>
              <div className="text-gray-400">Project timelines vary depending on scope and complexity. Small projects may take 1–2 weeks, medium projects 3–6 weeks, and large AI or custom software solutions can take several months. We always provide an estimated timeline during the project assessment.</div>
            </div>
            <div>
              <div className="text-white font-semibold mb-1">Do you offer maintenance?</div>
              <div className="text-gray-400">Yes! Lexora offers ongoing support and maintenance packages to keep your systems secure, updated, and performing at their best. This includes bug fixes, content updates, security patches, and AI performance optimization.</div>
            </div>
            <div>
              <div className="text-white font-semibold mb-1">Do you work internationally?</div>
              <div className="text-gray-400">Absolutely. Our team works with clients around the world. Communication is fully remote, and we ensure smooth collaboration across time zones.</div>
            </div>
            <div>
              <div className="text-white font-semibold mb-1">How does pricing work?</div>
              <div className="text-gray-400">Pricing depends on your project’s size, complexity, and features. Our online estimator provides an initial range, but the final quote will be provided by our team after carefully reviewing your project requirements. All quotes are transparent, with no hidden costs.</div>
            </div>
          </div>
        </Card>
      </section>

      <Toast isVisible={showToast} message={toastMessage} onClose={() => setShowToast(false)} />
    </main>
  );
}
