'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Toast } from '@/components/ui/Toast';
import { ArrowLeft, Send } from 'lucide-react';

const PROJECT_TYPES = [
    'Starter Project',
    'Professional Project',
    'AI & Software project',
];

function EnquiryForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [loading, setLoading] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [projectType, setProjectType] = useState('Starter Project');
    const [message, setMessage] = useState('');
    const [tierSelection, setTierSelection] = useState<string>('Starter Project');
    const [optDashboard, setOptDashboard] = useState(false);
    const [optDatabase, setOptDatabase] = useState(false);
    const [optApi, setOptApi] = useState(false);
    const [aiFeatures, setAiFeatures] = useState(0);
    const [monthlySupport, setMonthlySupport] = useState<'None' | 'Basic' | 'Standard' | 'Premium'>('None');

    const BASE_RANGES: Record<string, { min: number; max: number }> = {
        'Starter Project': { min: 150, max: 360 },
        'Professional Project': { min: 710, max: 1480 },
        'AI & Software project': { min: 1065, max: 4430 },
    };

    const OPTION_INCREMENTS: Record<string, { dashboard: [number, number]; database: [number, number]; api: [number, number]; aiFeature: [number, number] }> = {
        'Starter Project': { dashboard: [200, 400], database: [100, 250], api: [100, 250], aiFeature: [120, 260] },
        'Professional Project': { dashboard: [300, 600], database: [150, 350], api: [150, 350], aiFeature: [150, 300] },
        'AI & Software project': { dashboard: [500, 900], database: [250, 600], api: [250, 600], aiFeature: [250, 500] },
    };

    const MONTHLY_PRICING: Record<'None' | 'Basic' | 'Standard' | 'Premium', number> = {
        None: 0,
        Basic: 50,
        Standard: 130,
        Premium: 265,
    };

    useEffect(() => {
        if (PROJECT_TYPES.includes(projectType)) {
            if (
                projectType === 'Starter Project' ||
                projectType === 'Professional Project' ||
                projectType === 'AI & Software project'
            ) {
                setTierSelection(projectType);
            }
        }
    }, [projectType]);

    // Pre-fill project type from URL params
    useEffect(() => {
        const urlProjectType = searchParams.get('projectType');
        if (urlProjectType && PROJECT_TYPES.includes(urlProjectType)) {
            setProjectType(urlProjectType);
            if (
                urlProjectType === 'Starter Project' ||
                urlProjectType === 'Professional Project' ||
                urlProjectType === 'AI & Software project'
            ) {
                setTierSelection(urlProjectType);
            }
        }
    }, [searchParams]);

    const estimated = (() => {
        const base = BASE_RANGES[tierSelection] ?? { min: 0, max: 0 };
        const incs = OPTION_INCREMENTS[tierSelection] ?? { dashboard: [0, 0], database: [0, 0], api: [0, 0], aiFeature: [0, 0] };
        let min = base.min;
        let max = base.max;
        if (optDashboard) { min += incs.dashboard[0]; max += incs.dashboard[1]; }
        if (optDatabase) { min += incs.database[0]; max += incs.database[1]; }
        if (optApi) { min += incs.api[0]; max += incs.api[1]; }
        if (aiFeatures > 0) { min += incs.aiFeature[0] * aiFeatures; max += incs.aiFeature[1] * aiFeatures; }
        const monthly = MONTHLY_PRICING[monthlySupport];
        return { min, max, monthly };
    })();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    email,
                    projectType,
                    message,
                }),
            });

            const data = await response.json();
            if (response.status === 200 && data?.status === 'sent') {
                setToastMessage("Enquiry Sent! We'll be in touch soon.");
                setShowToast(true);

                setTimeout(() => {
                    router.push('/');
                }, 3000);
            } else if (response.status === 200 && data?.status === 'simulated') {
                setToastMessage('Enquiry simulated (no SMTP credentials). Configure BREVO_API_KEY to send emails.');
                setShowToast(true);
            } else {
                setToastMessage('Failed to send enquiry. Please try again.');
                setShowToast(true);
            }
        } catch {
            setToastMessage('An error occurred. Please try again.');
            setShowToast(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-deep-black bg-grid text-foreground p-4 md:p-8 flex flex-col">
            <Button variant="ghost" onClick={() => router.back()} className="self-start mb-8">
                <ArrowLeft className="w-4 h-4" /> Back
            </Button>

            <div className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-2xl">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-bold mb-4 gradient-text">Custom Enquiry</h1>
                        <p className="text-gray-400">Tell us about your visionary project. We&apos;ll build it.</p>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold gradient-text mb-3">Price Estimator</h3>
                    <Card hoverEffect className="p-8 md:p-10 border-neon-magenta/30 mb-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm text-gray-400">Select Plan</label>
                                    <div className="mt-2 grid grid-cols-1 gap-2">
                                        <label className="flex items-center gap-3 text-sm text-white">
                                            <input type="radio" name="tier" checked={tierSelection === 'Starter Project'} onChange={() => { setTierSelection('Starter Project'); setProjectType('Starter Project'); }} />
                                            Starter Project
                                        </label>
                                        <label className="flex items-center gap-3 text-sm text-white">
                                            <input type="radio" name="tier" checked={tierSelection === 'Professional Project'} onChange={() => { setTierSelection('Professional Project'); setProjectType('Professional Project'); }} />
                                            Professional Project
                                        </label>
                                        <label className="flex items-center gap-3 text-sm text-white">
                                            <input type="radio" name="tier" checked={tierSelection === 'AI & Software project'} onChange={() => { setTierSelection('AI & Software project'); setProjectType('AI & Software project'); }} />
                                            AI & Software project
                                        </label>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 gap-2">
                                    <label className="flex items-center gap-3 text-sm text-white">
                                        <input type="checkbox" checked={optDashboard} onChange={(e) => setOptDashboard(e.target.checked)} />
                                        Dashboard / Admin panel
                                    </label>
                                    <label className="flex items-center gap-3 text-sm text-white">
                                        <input type="checkbox" checked={optDatabase} onChange={(e) => setOptDatabase(e.target.checked)} />
                                        Database integration
                                    </label>
                                    <label className="flex items-center gap-3 text-sm text-white">
                                        <input type="checkbox" checked={optApi} onChange={(e) => setOptApi(e.target.checked)} />
                                        API integration
                                    </label>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">AI features</label>
                                    <input type="range" min={0} max={3} value={aiFeatures} onChange={(e) => setAiFeatures(Number(e.target.value))} className="w-full" />
                                    <div className="text-xs text-gray-400">{aiFeatures} feature{aiFeatures !== 1 ? 's' : ''}</div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Monthly Support &amp; Maintenance (optional)</label>
                                    <select
                                        value={monthlySupport}
                                        onChange={(e) => setMonthlySupport(e.target.value as 'None' | 'Basic' | 'Standard' | 'Premium')}
                                        className="w-full px-4 py-3 bg-deep-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple/50 transition-all appearance-none cursor-pointer"
                                        style={{
                                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239ca3af'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                                            backgroundRepeat: 'no-repeat',
                                            backgroundPosition: 'right 12px center',
                                            backgroundSize: '20px',
                                        }}
                                    >
                                        <option>None</option>
                                        <option>Basic</option>
                                        <option>Standard</option>
                                        <option>Premium</option>
                                    </select>
                                </div>
                                <div className="rounded-lg border border-white/10 p-4">
                                    <div className="text-sm text-gray-400">Estimated project cost</div>
                                    <div className="text-2xl font-bold text-white">US ${estimated.min} – US ${estimated.max}</div>
                                    <div className="text-sm text-gray-400 mt-2">Estimated monthly: {estimated.monthly > 0 ? `US $${estimated.monthly}` : 'None'}</div>
                                    <p className="text-xs text-gray-500 mt-3">Disclaimer: This is an automated estimate. Final pricing will be confirmed by the Lexora team after a full project assessment.</p>
                                </div>
                            </div>
                        </div>
                    </Card>
                    <h3 className="text-xl md:text-2xl font-bold gradient-text mb-3">Enquiry Form</h3>
                    <Card hoverEffect className="p-8 md:p-10 border-neon-magenta/30">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Name</label>
                                    <Input
                                        placeholder="Your Name"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Email</label>
                                    <Input
                                        type="email"
                                        placeholder="your@email.com"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Project Type</label>
                                <select
                                    value={projectType}
                                    onChange={(e) => { setProjectType(e.target.value); setTierSelection(e.target.value); }}
                                    className="w-full px-4 py-3 bg-deep-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple/50 transition-all appearance-none cursor-pointer"
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239ca3af'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                                        backgroundRepeat: 'no-repeat',
                                        backgroundPosition: 'right 12px center',
                                        backgroundSize: '20px',
                                    }}
                                >
                                    {PROJECT_TYPES.map((type) => (
                                        <option key={type} value={type} className="bg-deep-black text-white">
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Project Details</label>
                                <Textarea
                                    placeholder="Describe your vision..."
                                    className="min-h-[150px]"
                                    required
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                />
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                variant="secondary"
                                glow
                                className="w-full"
                                disabled={loading}
                            >
                                {loading ? 'Sending...' : (
                                    <>
                                        Submit Enquiry <Send className="w-4 h-4" />
                                    </>
                                )}
                            </Button>
                        </form>
                    </Card>
                </div>
            </div>

            <Toast
                isVisible={showToast}
                message={toastMessage}
                onClose={() => setShowToast(false)}
            />
        </div>
    );
}

export default function EnquiryPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-deep-black flex items-center justify-center text-white">Loading...</div>}>
            <EnquiryForm />
        </Suspense>
    );
}
