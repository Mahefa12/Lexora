'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const Hero = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const router = useRouter();

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        // Normalize to -1 to 1 range
        const x = (clientX / innerWidth - 0.5) * 2;
        const y = (clientY / innerHeight - 0.5) * 2;

        setMousePosition({ x, y });
    };

    return (
        <section
            className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
            onMouseMove={handleMouseMove}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neon-purple/20 via-transparent to-transparent opacity-50" />

            {/* Parallax Blob 1 */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-cyan/20 rounded-full blur-3xl animate-pulse-slow"
                style={{
                    transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`
                }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
            />

            {/* Parallax Blob 2 */}
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-magenta/20 rounded-full blur-3xl animate-pulse-slow"
                style={{
                    transform: `translate(${mousePosition.x * -30}px, ${mousePosition.y * -30}px)`,
                    animationDelay: '1.5s'
                }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
            />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter"
                >
                    <span className="text-white">Engineering Tomorrow’s </span>
                    <span className="gradient-text">Software</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto"
                >
                    Lexora builds software, AI solutions, and high-performance web platforms.
                    From immersive websites to intelligent agents that scale your business.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col md:flex-row gap-4 justify-center"
                >
                    <Button size="lg" glow onClick={() => { router.push('/services'); }}>
                        Explore Services <ArrowRight className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" size="lg" onClick={() => router.push('/enquiry')}>
                        Start a Project
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};
