import clientEnv from "@/lib/client-env";
import {
    Phone,
    Mail,
    MapPin,
    Clock
} from "lucide-react";


export const contactInfo = [
    {
        icon: Phone,
        label: "Call Us",
        value: clientEnv.COMPANY_PHONE_NUMBER,
        href: "tel:+918882892502",
        color: "bg-blue-600"
    },
    {
        icon: Mail,
        label: "Email Us",
        value: clientEnv.COMPANY_MAIL,
        href: `mailto:${clientEnv.COMPANY_MAIL}`,
        color: "bg-cyan-600"
    },
    {
        icon: MapPin,
        label: "Visit Us",
        value: clientEnv.COMPANY_ADDRESS,
        href: "http://google.com/maps/@28.4594965,77.0240634,17z/data=!4m2!29m1!1b1?entry=ttu&g_ep=EgoyMDI2MDcwNy4wIKXMDSoASAFQAw%3D%3D",
        color: "bg-slate-900"
    },
    {
        icon: Clock,
        label: "Working Hours",
        value: "Mon - Sat: 9 AM - 7 PM",
        href: null,
        color: "bg-emerald-600"
    }
];