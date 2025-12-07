'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getProductByIdAction } from '../actions';
import { Product } from '@/types';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Toast } from '@/components/ui/Toast';
import { ArrowLeft, CreditCard, Lock } from 'lucide-react';

function CheckoutContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const productId = searchParams.get('productId');
    const tier = searchParams.get('tier');

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(false);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        if (productId) {
            getProductByIdAction(productId).then((p) => {
                if (p) setProduct(p);
            });
        }
    }, [productId]);

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Mock payment delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        setLoading(false);
        setShowToast(true);

        // Redirect after success
        setTimeout(() => {
            router.push('/');
        }, 3000);
    };

    if (!product) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;

    const price = tier && product.tiers
        ? product.tiers[tier as keyof typeof product.tiers]?.price
        : product.price;

    const label = tier && product.tiers
        ? `${product.name} - ${product.tiers[tier as keyof typeof product.tiers]?.label}`
        : product.name;

    return (
        <div className="min-h-screen bg-deep-black bg-grid text-foreground p-4 md:p-8">
            <Button variant="ghost" onClick={() => router.back()} className="mb-8">
                <ArrowLeft className="w-4 h-4" /> Back
            </Button>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Product Summary */}
                <div className="space-y-8">
                    <div>
                        <h1 className="text-4xl font-bold mb-2 gradient-text">Checkout</h1>
                        <p className="text-gray-400">Complete your purchase securely.</p>
                    </div>

                    <Card hoverEffect className="p-8 border-neon-cyan/30 bg-neon-cyan/5">
                        <h3 className="text-xl font-semibold text-neon-cyan mb-4">Order Summary</h3>
                        <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
                            <span className="text-white text-lg">{label}</span>
                            <span className="text-2xl font-bold text-white">${price}</span>
                        </div>
                        <div className="space-y-2 text-sm text-gray-400">
                            <p>• Instant Access / Project Kickoff</p>
                            <p>• Secure Encrypted Transaction</p>
                            <p>• 30-Day Satisfaction Guarantee</p>
                        </div>
                    </Card>
                </div>

                {/* Payment Form */}
                <Card hoverEffect className="p-8">
                    <form onSubmit={handlePayment} className="space-y-6">
                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold text-white">Personal Details</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <Input placeholder="First Name" required />
                                <Input placeholder="Last Name" required />
                            </div>
                            <Input type="email" placeholder="Email Address" required />
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                                <CreditCard className="w-5 h-5" /> Payment Details
                            </h3>
                            <Input placeholder="Card Number" required />
                            <div className="grid grid-cols-2 gap-4">
                                <Input placeholder="MM/YY" required />
                                <Input placeholder="CVC" required />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            glow
                            className="w-full mt-8"
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : `Pay $${price}`}
                        </Button>

                        <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-4">
                            <Lock className="w-3 h-3" />
                            Payments are secure and encrypted
                        </div>
                    </form>
                </Card>
            </div>

            <Toast
                isVisible={showToast}
                message="Payment Successful! Redirecting..."
                onClose={() => setShowToast(false)}
            />
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading Checkout...</div>}>
            <CheckoutContent />
        </Suspense>
    );
}
