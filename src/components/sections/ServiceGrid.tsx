import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Globe, Bot, Code } from 'lucide-react';
import { ServiceCategory } from '@/types';

interface ServiceGridProps {
    categories: ServiceCategory[];
    onSelectCategory: (id: string) => void;
    selectedCategory: string | null;
}

const iconMap: Record<string, React.ElementType> = {
    Globe,
    Bot,
    Code,
};

export const ServiceGrid = ({ categories, onSelectCategory, selectedCategory }: ServiceGridProps) => {
    return (
        <section id="services" className="py-20 container mx-auto px-4">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-3xl md:text-4xl font-bold text-center mb-12 neon-text-magenta"
            >
                Our Services
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {categories.map((category, index) => {
                    const Icon = iconMap[category.icon] || Code;
                    const isSelected = selectedCategory === category.id;

                    return (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.15,
                                ease: "easeOut"
                            }}
                        >
                            <Card
                                hoverEffect
                                onClick={() => onSelectCategory(category.id)}
                                className={`cursor-pointer group relative overflow-hidden h-full ${isSelected ? 'border-neon-cyan ring-1 ring-neon-cyan' : ''}`}
                            >
                                <div className="flex flex-col items-center text-center">
                                    <div className="p-4 rounded-full bg-white/5 mb-6 group-hover:bg-neon-cyan/20 transition-colors">
                                        <Icon className="w-8 h-8 text-neon-cyan" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-white">{category.title}</h3>
                                    <p className="text-gray-400">{category.description}</p>
                                </div>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};
