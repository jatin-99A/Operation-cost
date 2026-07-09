'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';

interface BookingSuccessProps {
    name: string;
    phone: string;
    close: () => void;
}

export default function BookingSuccess({
    name,
    phone,
    close,
}: BookingSuccessProps) {
    return (
        <motion.div
            key="success"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="px-7 py-12 text-center"
        >
            <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                    delay: 0.1,
                    type: 'spring',
                    stiffness: 200,
                }}
                className="w-20 h-20 rounded-full bg-linear-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-200"
            >
                <CheckCircle2
                    className="w-10 h-10 text-white"
                    strokeWidth={2.5}
                />
            </motion.div>

            <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Request Received!
            </h3>

            <p className="text-sm text-slate-600 max-w-xs mx-auto mb-1">
                Thank you,{' '}
                <span className="font-semibold text-slate-900">
                    {name}
                </span>
                .
            </p>

            <p className="text-sm text-slate-600 max-w-xs mx-auto mb-6">
                Our care expert will call you at{' '}
                <span className="font-semibold text-blue-600">
                    {phone}
                </span>{' '}
                shortly.
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-xs font-medium text-blue-700">
                    Expect a call within 30 minutes
                </span>
            </div>

            <button
                onClick={close}
                className="block mx-auto bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
            >
                Done
            </button>
        </motion.div>
    );
}