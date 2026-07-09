"use client";

import { ReactNode } from "react";
import { BookingProvider } from "./booking-context";

export default function Providers({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <BookingProvider>
            {children}
        </BookingProvider>
    );
}