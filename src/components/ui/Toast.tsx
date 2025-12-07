import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';

interface ToastProps {
    message: string;
    type?: 'success' | 'error';
    isVisible: boolean;
    onClose: () => void;
}

export const Toast = ({ message, type = 'success', isVisible, onClose }: ToastProps) => {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(onClose, 3000);
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, x: '-50%' }}
                    exit={{ opacity: 0, y: 20, x: '-50%' }}
                    className="fixed bottom-8 left-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-lg bg-black/90 border border-white/10 shadow-2xl backdrop-blur-md"
                >
                    {type === 'success' ? (
                        <CheckCircle className="w-6 h-6 text-neon-cyan" />
                    ) : (
                        <XCircle className="w-6 h-6 text-red-500" />
                    )}
                    <span className="text-white font-medium">{message}</span>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
