import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Check, Zap } from 'lucide-react';
import { Product, ProductTier } from '@/types';
import { useRouter } from 'next/navigation';

interface PricingTiersProps {
    product: Product;
}

export const PricingTiers = ({ product }: PricingTiersProps) => {
    const router = useRouter();

    // Payment integration commented out for deployment
    // const handlePurchase = (tier?: string) => {
    //     const params = new URLSearchParams();
    //     params.set('productId', product.id);
    //     if (tier) params.set('tier', tier);
    //     router.push(`/checkout?${params.toString()}`);
    // };

    // Redirect to enquiry with project type pre-filled
    const handleEnquire = (projectType: string) => {
        const params = new URLSearchParams();
        params.set('projectType', projectType);
        router.push(`/enquiry?${params.toString()}`);
    };

    if (product.category === 'website' && product.tiers) {
        const tiers: ProductTier[] = ['Basic', 'Pro', 'Enterprise'];

        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                {tiers.map((tier, index) => {
                    const details = product.tiers![tier];
                    if (!details) return null;

                    const isPopular = tier === 'Pro';

                    return (
                        <motion.div
                            key={tier}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className={`h-full flex flex-col relative ${isPopular ? 'border-neon-purple shadow-[0_0_30px_rgba(188,19,254,0.15)]' : ''}`}>
                                {isPopular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-purple text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                                        <Zap className="w-4 h-4" /> Most Popular
                                    </div>
                                )}

                                

                                <ul className="flex-1 space-y-4 mb-8">
                                    {details.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-300">
                                            <Check className="w-5 h-5 text-neon-cyan shrink-0" />
                                            <span className="text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    variant={isPopular ? 'primary' : 'outline'}
                                    glow={isPopular}
                                    className="w-full"
                                    onClick={() => handleEnquire(`${details.label} Website`)}
                                >
                                    Enquire
                                </Button>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>
        );
    }

    // Single tier product (AI Receptionist)
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto mt-12"
        >
            <Card className="p-8 md:p-12 border-neon-cyan/30">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1">
                        <h3 className="text-3xl font-bold text-white mb-4">{product.name}</h3>
                        <p className="text-gray-400 mb-6 text-lg">{product.description}</p>
                        <Button size="lg" glow onClick={() => handleEnquire('AI Receptionist')}>
                            Enquire
                        </Button>
                    </div>

                    <div className="flex-1 w-full">
                        <h4 className="text-lg font-semibold text-white mb-4">What&apos;s Included:</h4>
                        <ul className="grid grid-cols-1 gap-4">
                            {product.features?.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <div className="w-8 h-8 rounded-full bg-neon-cyan/10 flex items-center justify-center shrink-0">
                                        <Check className="w-4 h-4 text-neon-cyan" />
                                    </div>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Card>
        </motion.div>
    );
};
