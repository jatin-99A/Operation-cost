'use client';

import { ArrowRight, Building2, MessageCircle } from "lucide-react";
import { useBooking } from "@/components/providers/booking-context";
import clientEnv from "@/lib/client-env";

export default function ContactSidebar() {
    const { open } = useBooking();
    const whatsappUrl = `${process.env.NEXT_PUBLIC_WHATSAPP_URL}?text=${encodeURIComponent(
        process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE || ""
    )}`;

    return (
        <div className="lg:col-span-2 space-y-5">

            {/* Consultation Card */}
            <div className="bg-linear-to-br from-blue-600 to-cyan-500 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">
                    Prefer to talk directly?
                </h3>

                <p className="text-blue-100 text-sm mb-5">
                    Book a free consultation with our specialist.
                </p>

                <button
                    onClick={open}
                    className="cursor-pointer w-full bg-white text-blue-700 py-3 rounded-xl font-semibold flex justify-center items-center gap-2"
                >
                    Book Free Consultation
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>


            {/* WhatsApp Card */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-emerald-50 border rounded-2xl p-6"
            >
                <div className="flex gap-3 items-center">

                    <MessageCircle className="text-emerald-600" />

                    <div>
                        <h3 className="font-bold">
                            Chat on WhatsApp
                        </h3>

                        <p className="text-xs text-slate-500">
                            Fastest way to reach us
                        </p>
                    </div>

                </div>
            </a>


            {/* Office Card */}
            <div className="bg-slate-50 rounded-2xl p-6 border">

                <div className="flex gap-3 items-start">

                    <Building2 />

                    <div>
                        <h3 className="font-bold">
                            Our Office
                        </h3>

                        <p className="text-sm text-slate-500">
                            {clientEnv.COMPANY_ADDRESS}
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}