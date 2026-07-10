'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import toast from "react-hot-toast";

const inputClass = "w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all";

export default function ContactForm() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setLoading(true);

        const toastId = toast.loading("Redirecting to WhatsApp...");

        try {
            const message = `* New Contact Form Inquiry*

* Full Name:* ${form.name}
* Phone:* ${form.phone}
* Email:* ${form.email || "N/A"}
* Subject:* ${form.subject}

* Message:* ${form.message}`;

            const whatsappUrl = `${process.env.NEXT_PUBLIC_WHATSAPP_URL}?text=${encodeURIComponent(
                message
            )}`;

            await new Promise((resolve) => setTimeout(resolve, 800));

            window.open(whatsappUrl, "_blank");

            setLoading(false);
            setSent(true);

            toast.success("Redirected to WhatsApp successfully!", {
                id: toastId
            });

            setForm({
                name: "",
                phone: "",
                email: "",
                subject: "",
                message: ""
            });

            setTimeout(() => {
                setSent(false);
            }, 3500);

        } catch (error) {
            setLoading(false);

            toast.error("Something went wrong. Please try again.", {
                id: toastId
            });
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-3 bg-white rounded-3xl border border-slate-100 shadow-sm p-8"
        >
            <h2 className="text-xl font-bold text-slate-900 mb-2">
                Send Us a Message
            </h2>

            <p className="text-sm text-slate-500 mb-6">
                Fill out the form below and we'll get back to you shortly.
            </p>

            {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    </div>

                    <h3 className="text-lg font-bold">
                        Message Sent!
                    </h3>

                    <p className="text-sm text-slate-500">
                        Thank you for reaching out.
                    </p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">

                    <div className="grid sm:grid-cols-2 gap-4">
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Full Name"
                            className={inputClass}
                        />

                        <input
                            name="phone"
                            value={form.phone}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    phone: /^[0-9]*$/.test(e.target.value) ? e.target.value : "",
                                })
                            }
                            maxLength={10}
                            required
                            placeholder="+91 98765 43210"
                            className={inputClass}
                        />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            type="email"
                            placeholder="Email"
                            className={inputClass}
                        />

                        <input
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            required
                            placeholder="Subject"
                            className={inputClass}
                        />
                    </div>

                    <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        placeholder="Your message..."
                        className={`${inputClass} resize-none`}
                    />

                    <button
                        disabled={loading}
                        className="cursor-pointer w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3.5 rounded-xl font-semibold transition-all"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin w-4 h-4" />
                                Sending...
                            </>
                        ) : (
                            <>
                                Send Message
                                <Send className="w-4 h-4" />
                            </>
                        )}
                    </button>

                </form>
            )}
        </motion.div>
    );
}