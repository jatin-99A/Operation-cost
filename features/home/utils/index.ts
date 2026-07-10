import {
    Activity,
    Armchair,
    Award,
    Bone,
    CalendarCheck,
    Clock,
    CreditCard,
    FileCheck,
    HeartHandshake,
    HeartPulse,
    Layers,
    Microscope,
    PersonStanding,
    ScanLine,
    Scissors,
    ShieldCheck,
    Star,
    Stethoscope,
    Syringe,
    UserRound,
    Wallet,
    Wrench,
} from "lucide-react";


export const treatmentsNavLinks = [
    { name: 'Knee Replacement', href: '/about' },
    { name: 'Carpal Tunnel Syndrome', href: '#' },
    { name: 'ACL Tear Treatment', href: '#' },
    { name: 'Meniscus Tear Treatment', href: '#' },
    { name: 'Hip Replacement Surgery', href: '#' },
    { name: 'Spine Surgery', href: '#' },
    { name: 'Shoulder Dislocation', href: '#' },
    { name: 'Shoulder Replacement', href: '#' },
    { name: 'Rotator Cuff Repair', href: '#' },
    { name: 'Arthroscopy Surgery', href: '#' },
    { name: 'Knee Arthroscopy', href: '#' },
    { name: 'Shoulder Arthroscopy', href: '#' },
    { name: 'Total Knee Replacement', href: '#' },
];

export const stats = [
    { value: 25000, suffix: '+', label: 'Surgeries Done', icon: Activity },
    { value: 15, suffix: '+', label: 'Expert Surgeons', icon: Stethoscope },
    { value: 100, suffix: '+', label: 'Insurance Partners', icon: ShieldCheck },
    { value: 98, suffix: '%', label: 'Success Rate', icon: HeartPulse },
];

export const badges = [
    { icon: ShieldCheck, text: 'Cashless Insurance' },
    { icon: Star, text: 'No-Cost EMI Plans' },
    { icon: HeartPulse, text: 'Expert Care' },
];

export const treatmentsHomeCards = [
    {
        name: 'Knee Replacement',
        desc: 'Restore mobility with advanced knee replacement surgery using precision implants.',
        icon: Bone,
        image: 'https://images.pexels.com/photos/4226119/pexels-photo-4226119.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Carpal Tunnel Syndrome',
        desc: 'Relieve wrist pain and numbness with minimally invasive carpal tunnel release.',
        icon: Activity,
        image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'ACL Tear Treatment',
        desc: 'Reconstruct your ACL and return to an active lifestyle with expert arthroscopic care.',
        icon: HeartPulse,
        image: 'https://images.pexels.com/photos/4226256/pexels-photo-4226256.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Meniscus Tear Treatment',
        desc: 'Repair torn meniscus with advanced arthroscopic techniques for faster recovery.',
        icon: Stethoscope,
        image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Hip Replacement Surgery',
        desc: 'Regain pain-free movement with durable hip replacement implants and expert care.',
        icon: PersonStanding,
        image: 'https://images.pexels.com/photos/6234600/pexels-photo-6234600.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Spine Surgery',
        desc: 'Comprehensive spine surgery for herniated discs, scoliosis, and chronic back pain.',
        icon: ScanLine,
        image: 'https://images.pexels.com/photos/4173324/pexels-photo-4173324.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Shoulder Dislocation',
        desc: 'Stabilize and restore your shoulder after recurrent dislocations with expert care.',
        icon: Armchair,
        image: 'https://images.pexels.com/photos/4225920/pexels-photo-4225920.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Shoulder Replacement',
        desc: 'Advanced shoulder replacement for arthritis and severe joint damage.',
        icon: Wrench,
        image: 'https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Rotator Cuff Repair',
        desc: 'Repair torn rotator cuff tendons with minimally invasive arthroscopic surgery.',
        icon: Syringe,
        image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Arthroscopy Surgery',
        desc: 'Minimally invasive keyhole surgery for joint diagnosis and treatment.',
        icon: Microscope,
        image: 'https://images.pexels.com/photos/4226258/pexels-photo-4226258.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Knee Arthroscopy',
        desc: 'Diagnose and treat knee problems with minimal scarring and quick recovery.',
        icon: Bone,
        image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        name: 'Shoulder Arthroscopy',
        desc: 'Keyhole shoulder surgery to repair injuries and restore full range of motion.',
        icon: Layers,
        image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
];

export const features = [
    {
        icon: Award,
        title: 'Board-Certified Surgeons',
        desc: 'Our orthopedic specialists are highly trained and board-certified with decades of combined experience.',
        color: 'from-blue-500 to-blue-600',
    },
    {
        icon: Microscope,
        title: 'Advanced Technology',
        desc: 'State-of-the-art operation theaters and latest arthroscopic equipment for precision surgery.',
        color: 'from-cyan-500 to-blue-500',
    },
    {
        icon: Wallet,
        title: 'Transparent Pricing',
        desc: 'No hidden charges. Get complete cost estimates upfront with flexible no-cost EMI options.',
        color: 'from-blue-600 to-cyan-500',
    },
    {
        icon: ShieldCheck,
        title: 'Cashless Insurance',
        desc: 'Hassle-free cashless treatment across 100+ insurance providers with dedicated support.',
        color: 'from-cyan-600 to-blue-600',
    },
    {
        icon: Clock,
        title: '30-Minute Approval',
        desc: 'Fast-track insurance approval so your treatment is never delayed by paperwork.',
        color: 'from-blue-500 to-cyan-600',
    },
    {
        icon: HeartHandshake,
        title: 'Complete Recovery Support',
        desc: 'Dedicated care team and physiotherapy support throughout your recovery journey.',
        color: 'from-cyan-500 to-blue-600',
    },
];

export const TopDoctors = [
    {
        name: 'Dr. Rajesh Kumar',
        specialty: 'Joint Replacement Surgeon',
        experience: '18+ Years',
        qualifications: 'MBBS, MS (Ortho), Fellowship in Joint Replacement',
        image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600',
        tags: ['Knee Replacement', 'Hip Replacement'],
    },
    {
        name: 'Dr. Priya Sharma',
        specialty: 'Sports Injury Specialist',
        experience: '12+ Years',
        qualifications: 'MBBS, MS (Ortho), Fellowship in Arthroscopy',
        image: 'https://images.pexels.com/photos/5407328/pexels-photo-5407328.jpeg?auto=compress&cs=tinysrgb&w=600',
        tags: ['ACL Tear', 'Arthroscopy'],
    },
    {
        name: 'Dr. Amit Singh',
        specialty: 'Spine Surgeon',
        experience: '15+ Years',
        qualifications: 'MBBS, MS (Ortho), Fellowship in Spine Surgery',
        image: 'https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=600',
        tags: ['Spine Surgery', 'Scoliosis'],
    },
    {
        name: 'Dr. Neha Gupta',
        specialty: 'Shoulder & Upper Limb Surgeon',
        experience: '10+ Years',
        qualifications: 'MBBS, MS (Ortho), Fellowship in Shoulder Surgery',
        image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=600',
        tags: ['Rotator Cuff', 'Shoulder Replacement'],
    },
];

export const testimonials = [
    {
        name: 'Rajesh Verma',
        role: 'Knee Replacement Patient',
        location: 'Gurgaon, Haryana',
        rating: 5,
        text: "After years of knee pain, I finally got my knee replacement done at OperationCost. The entire process was smooth from consultation to recovery. The cashless insurance made it stress-free. I'm walking pain-free now!",
    },
    {
        name: 'Sunita Devi',
        role: 'Hip Replacement Patient',
        location: 'New Delhi',
        rating: 5,
        text: "The doctors and staff were incredibly caring. My hip replacement surgery was successful and the physiotherapy support helped me recover faster than expected. Highly recommend OperationCost to anyone considering surgery.",
    },
    {
        name: 'Mohammed Irfan',
        role: 'ACL Tear Treatment',
        location: 'Noida, UP',
        rating: 5,
        text: "As a sports enthusiast, my ACL tear was devastating. The arthroscopic surgery was minimally invasive and I was back on the field in months. The team's expertise in sports injuries is truly impressive.",
    },
    {
        name: 'Anjali Mehta',
        role: "Spine Surgery Patient",
        location: 'Faridabad, Haryana',
        rating: 5,
        text: "I was terrified of spine surgery, but the doctors at OperationCost explained everything clearly. The surgery went perfectly and my chronic back pain is completely gone. Forever grateful to the team.",
    },
    {
        name: 'Vikram Singh',
        role: 'Shoulder Replacement',
        location: 'Gurgaon, Haryana',
        rating: 5,
        text: "Excellent experience from start to finish. The shoulder replacement has given me my mobility back. The insurance team handled all paperwork seamlessly. Truly a hassle-free experience.",
    },
];

export const partners = [
    { name: 'Star Health', color: 'from-red-500 to-orange-500' },
    { name: 'HDFC ERGO', color: 'from-blue-500 to-indigo-500' },
    { name: 'ICICI Lombard', color: 'from-orange-500 to-amber-500' },
    { name: 'Care Health', color: 'from-green-500 to-emerald-500' },
    { name: 'Niva Bupa', color: 'from-blue-600 to-cyan-500' },
    { name: 'Aditya Birla Health', color: 'from-cyan-500 to-teal-500' },
];

export const benefits = [
    {
        icon: CreditCard,
        title: 'No-Cost EMI Plans',
        desc: 'Flexible monthly installments at zero interest. Get treated now, pay comfortably later.',
    },
    {
        icon: FileCheck,
        title: 'Paperwork Handled',
        desc: 'Our dedicated insurance team manages all approvals and documentation for you.',
    },
];

export const howItWorksSectionSteps = [
    {
        number: '01',
        icon: CalendarCheck,
        title: 'Book Consultation',
        desc: 'Schedule a free consultation with our orthopedic specialists at your convenience.',
        color: 'from-blue-500 to-blue-600',
    },
    {
        number: '02',
        icon: UserRound,
        title: 'Meet Specialist',
        desc: 'Get a thorough diagnosis and personalized treatment plan from our expert surgeons.',
        color: 'from-cyan-500 to-blue-500',
    },
    {
        number: '03',
        icon: Scissors,
        title: 'Treatment & Surgery',
        desc: 'Undergo your procedure in our state-of-the-art operation theaters with advanced technology.',
        color: 'from-blue-600 to-cyan-500',
    },
    {
        number: '04',
        icon: HeartHandshake,
        title: 'Recovery Support',
        desc: 'Receive dedicated physiotherapy and follow-up care for a complete, pain-free recovery.',
        color: 'from-cyan-600 to-blue-600',
    },
];

export const faqs = [
    {
        q: 'Is the consultation free?',
        a: 'Yes, your first consultation with our orthopedic specialists is completely free. You can book an appointment online or call us directly, and our experts will assess your condition and recommend the best treatment plan at no cost.',
    },
    {
        q: 'Do you provide cashless insurance?',
        a: 'Absolutely. We offer cashless treatment across 100+ insurance providers including Star Health, HDFC ERGO, ICICI Lombard, Care Health, Niva Bupa, and Aditya Birla Health. Our dedicated insurance team handles all paperwork, with approvals typically completed within 30 minutes.',
    },
    {
        q: 'How long does recovery take after knee replacement?',
        a: 'Recovery timelines vary by individual, but most patients begin walking with support within 1-2 days after surgery. Full recovery typically takes 6-12 weeks with proper physiotherapy. Our team provides dedicated recovery support and physiotherapy guidance throughout your healing journey.',
    },
    {
        q: 'Do you provide post-surgery support?',
        a: 'Yes, comprehensive post-surgery support is a core part of our care. This includes regular follow-up consultations, personalized physiotherapy plans, pain management guidance, and 24/7 access to our care team for any concerns during your recovery.',
    },
    {
        q: 'Can I book an appointment online?',
        a: 'Yes, booking an appointment is quick and easy. You can use the "Book Appointment" button on our website, call us directly at +91 88828 92502, or fill out the contact form. Our team will confirm your slot and guide you through the next steps.',
    },
];

export const commonTreatmentsForFooter = [
    'Knee Replacement',
    'Carpal Tunnel Syndrome',
    'ACL Tear Treatment',
    'Meniscus Tear Treatment',
    'Hip Replacement Surgery',
    'Spine Surgery',
];

export const quickLinks = [
    {
        name: "Home",
        href: "/",
    },
    {
        name: "About",
        href: "/about",
    },
    {
        name: "Doctors",
        href: "/doctors",
    },
    {
        name: "Treatments",
        href: "/treatments",
    },
    {
        name: "Contact",
        href: "/contact",
    },
];