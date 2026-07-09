'use client';

import { z } from "zod";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import { useBooking } from './providers/booking-context';
import BookingForm, { BookingFormState } from './booking-form';
import BookingSuccess from './booking-success';
import { consultationSchema } from '@/server/services/consultations/consultation-validator';
import toast from "react-hot-toast";
import { createConsultation } from "./action/consulation-actions";

export default function BookingModal() {
    const { isOpen, close } = useBooking();

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState<BookingFormState>({
        name: '',
        phone: '',
        email: '',
        treatment: '',
        message: '',
    });

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) {
            const timer = setTimeout(() => {
                setSubmitted(false);

                setForm({
                    name: '',
                    phone: '',
                    email: '',
                    treatment: '',
                    message: '',
                });
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const validatedData = consultationSchema.parse(form);

            const response = await createConsultation(validatedData);

            if (!response.success) {
                throw new Error(response.message);
            }

            setSubmitted(true);

        } catch (error) {
            let errorMessage = "Something went wrong";

            if (error instanceof z.ZodError) {
                errorMessage = error.issues[0]?.message;
            } else if (error instanceof Error) {
                errorMessage = error.message;
            }

            toast.error(errorMessage);

        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-60 bg-slate-900/60 backdrop-blur-sm"
                        onClick={close}
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-61 flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 30 }}
                            transition={{
                                duration: 0.35,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto pointer-events-auto rounded-3xl bg-white shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={close}
                                className="absolute cursor-pointer top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                                aria-label="Close"
                            >
                                <X className="w-5 h-5 text-slate-600" />
                            </button>

                            <AnimatePresence mode="wait">
                                {!submitted ? (
                                    <BookingForm
                                        form={form}
                                        setForm={setForm}
                                        loading={loading}
                                        onSubmit={handleSubmit}
                                    />
                                ) : (
                                    <BookingSuccess
                                        name={form.name}
                                        phone={form.phone}
                                        close={close}
                                    />
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}