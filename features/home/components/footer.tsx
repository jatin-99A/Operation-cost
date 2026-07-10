'use client';

import { motion } from 'framer-motion';
import {
    Activity, Phone, Mail, MapPin, ArrowRight
} from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../utils/svg-components';
import { quickLinks, commonTreatmentsForFooter as treatments } from "../utils/index"
import clientEnv from '@/lib/client-env';
import Link from 'next/link';

export const socialLinks = [
    {
        icon: FacebookIcon,
        url: clientEnv.COMPANY_FACEBOOK_URL,
        label: "Facebook",
    },
    {
        icon: TwitterIcon,
        url: clientEnv.COMPANY_TWITTER_URL,
        label: "Twitter",
    },
    {
        icon: InstagramIcon,
        url: clientEnv.COMPANY_INSTAGRAM_URL,
        label: "Instagram",
    },
    {
        icon: LinkedinIcon,
        url: clientEnv.COMPANY_LINKEDIN_URL,
        label: "LinkedIn",
    },
];


export default function Footer() {
    return (
        <footer id="contact" className="relative bg-slate-900 text-white overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-20 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
            </div>

            {/* Top CTA banner */}
            <div className="relative border-b border-slate-700/40">
                <div className="container-custom py-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        className="flex flex-col lg:flex-row items-center justify-between gap-6"
                    >
                        <div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-white">
                                Ready to live pain-free?
                            </h3>
                            <p className="text-slate-400 mt-2">
                                Book your free consultation with our orthopedic experts today.
                            </p>
                        </div>
                        <a
                            href="tel:+918882892502"
                            className="inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-900/40 hover:shadow-blue-700/40 transition-all duration-200 hover:-translate-y-0.5"
                        >
                            <Phone className="w-4 h-4" />
                            Book Appointment
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Main footer */}
            <div className="relative container-custom py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-linear-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md">
                                <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
                            </div>
                            <div>
                                <span className="text-lg font-bold text-white leading-none block">
                                    Operation<span className="text-blue-400">Cost</span>
                                </span>
                                <span className="text-[10px] text-slate-400 font-medium tracking-wide">
                                    Orthopedic Excellence
                                </span>
                            </div>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed mb-5">
                            India&apos;s trusted healthcare platform providing advanced
                            orthopedic treatments with complete patient care support.
                        </p>
                        <div className="flex gap-2">
                            {socialLinks.map(({ icon: Icon, url, label }) => (
                                <a
                                    key={label}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="cursor-pointer w-9 h-9 rounded-lg bg-white/5 hover:bg-blue-600 flex items-center justify-center transition-colors duration-200"
                                    aria-label={label}
                                >
                                    <Icon className="w-4 h-4 text-slate-300" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-slate-400 hover:text-blue-400 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <span className="w-0 h-px bg-blue-400 group-hover:w-3 transition-all duration-200" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Treatments */}
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                            Treatments
                        </h4>
                        <ul className="space-y-2.5">
                            {treatments.map((t) => (
                                <li key={t}>
                                    <a
                                        href="#treatments"
                                        className="text-sm text-slate-400 hover:text-blue-400 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <span className="w-0 h-px bg-blue-400 group-hover:w-3 transition-all duration-200" />
                                        {t}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                            Contact
                        </h4>
                        <ul className="space-y-3.5">
                            <li>
                                <a
                                    href="tel:+918882892502"
                                    className="flex items-start gap-3 text-sm text-slate-400 hover:text-blue-400 transition-colors"
                                >
                                    <Phone className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                                    {clientEnv.COMPANY_PHONE_NUMBER}
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:singhraj88828@gmail.com"
                                    className="flex items-start gap-3 text-sm text-slate-400 hover:text-blue-400 transition-colors"
                                >
                                    <Mail className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                                    {clientEnv.COMPANY_MAIL}
                                </a>
                            </li>
                            <li>
                                <div className="flex items-start gap-3 text-sm text-slate-400">
                                    <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                                    <span>
                                        {clientEnv.COMPANY_ADDRESS}
                                    </span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="relative border-t border-slate-700/40">
                <div className="container-custom py-5">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                        <p className="text-xs text-slate-400 text-center sm:text-left">
                            © 2026 OperationCost. All Rights Reserved.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="text-xs text-slate-400 hover:text-blue-400 transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-xs text-slate-400 hover:text-blue-400 transition-colors">
                                Terms of Service
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
