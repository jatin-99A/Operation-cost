'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Activity } from 'lucide-react';
import { navLinks } from '../utils/routes';
import { treatmentsNavLinks } from '../utils';
import { useBooking } from '@/components/providers/booking-context';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [megaOpen, setMegaOpen] = useState(false);
    const [mobileAccordion, setMobileAccordion] = useState(false);
    const [active, setActive] = useState('Home');
    const megaRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const { open: openBooking } = useBooking();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (mobileOpen) document.body.style.overflow = 'hidden';
        else document.body.style.overflow = '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const handleMegaEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setMegaOpen(true);
    };
    const handleMegaLeave = () => {
        timeoutRef.current = setTimeout(() => setMegaOpen(false), 150);
    };

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white/90 backdrop-blur-xl shadow-md border-b border-slate-200/60'
                    : 'bg-white/70 backdrop-blur-md border-b border-transparent'
                    }`}
            >
                <div className="container-custom">
                    <div className="flex items-center justify-between h-16 lg:h-17.5">
                        {/* Logo */}
                        <a href="#hero" className="flex items-center gap-2.5 shrink-0 group">
                            <div className="w-9 h-9 rounded-lg bg-linear-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md group-hover:shadow-blue-300 transition-shadow duration-300">
                                <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
                            </div>
                            <div>
                                <span className="text-lg font-bold text-slate-900 leading-none block">
                                    Operation<span className="text-blue-600">Cost</span>
                                </span>
                                <span className="text-[10px] text-slate-500 font-medium tracking-wide leading-none">
                                    Orthopedic Excellence
                                </span>
                            </div>
                        </a>

                        {/* Center Nav */}
                        <nav className="hidden lg:flex items-center gap-1">
                            {navLinks.map((link) =>
                                link.hasMega ? (
                                    <div
                                        key={link.name}
                                        ref={megaRef}
                                        className="relative"
                                        onMouseEnter={handleMegaEnter}
                                        onMouseLeave={handleMegaLeave}
                                    >
                                        <button
                                            className={`nav-link-underline flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${megaOpen
                                                ? 'text-blue-600'
                                                : 'text-slate-700 hover:text-blue-600'
                                                }`}
                                        >
                                            {link.name}
                                            <motion.span
                                                animate={{ rotate: megaOpen ? 180 : 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <ChevronDown className="w-3.5 h-3.5" />
                                            </motion.span>
                                        </button>

                                        <AnimatePresence>
                                            {megaOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                                                    transition={{ duration: 0.2, ease: 'easeOut' }}
                                                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-155 bg-white rounded-2xl shadow-2xl shadow-blue-900/10 border border-slate-100 overflow-hidden"
                                                    onMouseEnter={handleMegaEnter}
                                                    onMouseLeave={handleMegaLeave}
                                                >
                                                    <div className="p-4">
                                                        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-slate-100">
                                                            <div className="w-6 h-6 rounded-md bg-blue-50 flex items-center justify-center">
                                                                <Activity className="w-3.5 h-3.5 text-blue-600" />
                                                            </div>
                                                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                                                                All Treatments
                                                            </span>
                                                        </div>
                                                        <div className="grid grid-cols-3 gap-1">
                                                            {treatmentsNavLinks.map((t, i) => (
                                                                <motion.a
                                                                    key={t.name}
                                                                    href={t.href}
                                                                    initial={{ opacity: 0, y: 6 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    transition={{ delay: i * 0.03, duration: 0.2 }}
                                                                    className="group flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-all duration-150"
                                                                >
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 group-hover:bg-blue-600 transition-colors shrink-0" />
                                                                    {t.name}
                                                                </motion.a>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="bg-linear-to-r from-blue-600 to-cyan-500 px-5 py-3 flex items-center justify-between">
                                                        <span className="text-white text-sm font-medium">
                                                            Need help choosing a treatment?
                                                        </span>
                                                        <a
                                                            href="#contact"
                                                            className="bg-white text-blue-700 text-xs font-semibold px-4 py-1.5 rounded-full hover:bg-blue-50 transition-colors"
                                                        >
                                                            Get Free Advice
                                                        </a>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setActive(link.name)}
                                        className={`nav-link-underline px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${active === link.name
                                            ? 'text-blue-600 active'
                                            : 'text-slate-700 hover:text-blue-600'
                                            }`}
                                    >
                                        {link.name}
                                    </a>
                                )
                            )}
                        </nav>

                        {/* Right CTA */}
                        <div className="hidden lg:flex items-center gap-3">
                            <button
                                onClick={openBooking}
                                className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-blue-200 hover:shadow-blue-300 transition-all duration-200 hover:-translate-y-0.5"
                            >
                                Book Appointment
                            </button>
                        </div>

                        {/* Mobile hamburger */}
                        <button
                            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle menu"
                        >
                            <AnimatePresence mode="wait">
                                {mobileOpen ? (
                                    <motion.div
                                        key="close"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <X className="w-5 h-5 text-slate-700" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="menu"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <Menu className="w-5 h-5 text-slate-700" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="fixed top-0 right-0 bottom-0 w-75 bg-white z-50 lg:hidden shadow-2xl overflow-y-auto"
                        >
                            <div className="flex items-center justify-between p-5 border-b border-slate-100">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                                        <Activity className="w-4 h-4 text-white" />
                                    </div>
                                    <span className="font-bold text-slate-900">
                                        Operation<span className="text-blue-600">Cost</span>
                                    </span>
                                </div>
                                <button
                                    onClick={() => setMobileOpen(false)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <nav className="p-4 space-y-1">
                                {navLinks.map((link, i) =>
                                    link.hasMega ? (
                                        <div key={link.name}>
                                            <button
                                                onClick={() => setMobileAccordion(!mobileAccordion)}
                                                className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-slate-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all"
                                            >
                                                {link.name}
                                                <motion.span
                                                    animate={{ rotate: mobileAccordion ? 180 : 0 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    <ChevronDown className="w-4 h-4" />
                                                </motion.span>
                                            </button>
                                            <AnimatePresence>
                                                {mobileAccordion && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="ml-4 mt-1 space-y-0.5">
                                                            {treatmentsNavLinks.map((t) => (
                                                                <a
                                                                    key={t.name}
                                                                    href={t.href}
                                                                    onClick={() => setMobileOpen(false)}
                                                                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                                >
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                                                                    {t.name}
                                                                </a>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ) : (
                                        <motion.a
                                            key={link.name}
                                            href={link.href}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            onClick={() => { setActive(link.name); setMobileOpen(false); }}
                                            className="flex items-center px-4 py-3 text-sm font-medium text-slate-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all"
                                        >
                                            {link.name}
                                        </motion.a>
                                    )
                                )}
                            </nav>

                            <div className="p-4 mt-2 border-t border-slate-100 space-y-3">
                                <a
                                    onClick={() => {setMobileOpen(false); openBooking()}}
                                    className="block text-center bg-blue-600 text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
                                >
                                    Book Appointment
                                </a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
