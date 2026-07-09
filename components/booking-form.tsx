'use client';

import { CalendarCheck, User, Phone, Mail, Stethoscope, MessageSquare, ShieldCheck, ArrowRight, Loader2, Gift } from 'lucide-react';
import { motion } from 'framer-motion';
import { allTreatmentsList } from './utils';

export interface BookingFormState {
    name: string;
    phone: string;
    email: string;
    treatment: string;
    message: string;
}

interface BookingFormProps {
    form: BookingFormState;
    setForm: React.Dispatch<React.SetStateAction<BookingFormState>>;
    loading: boolean;
    onSubmit: (e: React.FormEvent) => void;
}

export default function BookingForm({
    form,
    setForm,
    loading,
    onSubmit,
}: BookingFormProps) {
    return (
        <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
        >
            {/* Header */}
            <div className="relative bg-linear-to-br from-blue-600 to-cyan-500 px-7 pt-8 pb-7 overflow-hidden rounded-t-3xl">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/3 blur-2xl" />

                <div className="relative">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm mb-4">
                        <Gift className="w-3.5 h-3.5 text-white" />
                        <span className="text-xs font-semibold text-white tracking-wide">
                            100% FREE • NO OBLIGATION
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold text-white leading-tight">
                        Book Your Free Consultation
                    </h2>

                    <p className="text-sm text-blue-50 mt-2">
                        Fill your details and our care expert will call you shortly.
                    </p>
                </div>
            </div>

            <form onSubmit={onSubmit} className="px-7 py-6 space-y-4">

                {/* Name */}
                <div>
                    <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                        Full Name
                    </label>

                    <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                        <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    name: e.target.value,
                                })
                            }
                            placeholder="Enter your name"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Phone */}
                <div>
                    <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                        Phone Number
                    </label>

                    <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                        <input
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                     phone: /^[0-9]*$/.test(e.target.value) ? e.target.value : "",
                                })
                            }
                            maxLength={10}
                            placeholder="9999999999"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Email */}
                <div>
                    <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                        Email <span className="text-slate-400 font-normal">(optional)</span>
                    </label>

                    <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    email: e.target.value,
                                })
                            }
                            placeholder="you@example.com"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Treatment */}
                <div>
                    <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                        Select Treatment
                    </label>

                    <div className="relative">
                        <Stethoscope className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none z-10" />

                        <select
                            required
                            value={form.treatment}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    treatment: e.target.value,
                                })
                            }
                            className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all appearance-none bg-white cursor-pointer"
                        >
                            <option value="" disabled>
                                Select Treatment
                            </option>

                            {allTreatmentsList.map((t) => (
                                <option key={t} value={t}>
                                    {t}
                                </option>
                            ))}
                        </select>

                        <svg
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
                            viewBox="0 0 20 20"
                            fill="none"
                        >
                            <path
                                d="M5 7.5L10 12.5L15 7.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>

                {/* Message */}
                <div>
                    <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                        Message <span className="text-slate-400 font-normal">(optional)</span>
                    </label>

                    <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />

                        <textarea
                            rows={3}
                            value={form.message}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    message: e.target.value,
                                })
                            }
                            placeholder="Tell us about your condition..."
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"
                        />
                    </div>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full cursor-pointer flex items-center justify-center gap-2 bg-linear-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0"
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting...
                        </>
                    ) : (
                        <>
                            <CalendarCheck className="w-4 h-4" />
                            Get Free Consultation
                            <ArrowRight className="w-4 h-4" />
                        </>
                    )}
                </button>

                <div className="flex items-center justify-center gap-2 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                    <p className="text-xs text-slate-500 text-center">
                        By submitting, you agree to be contacted by our team.
                    </p>
                </div>
            </form>
        </motion.div>
    );
}