type IconProps = {
    className?: string;
};

export function FacebookIcon({ className }: IconProps) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M14 8h3V4h-3c-3.31 0-6 2.69-6 6v2H5v4h3v8h4v-8h3l1-4h-4v-2c0-1.1.9-2 2-2z" />
        </svg>
    );
}


export function TwitterIcon({ className }: IconProps) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M18.9 2H22l-6.77 7.74L23 22h-6.15l-4.81-6.3L6.5 22H3.39l7.25-8.29L1 2h6.3l4.35 5.75L18.9 2zm-1.08 17.92h1.71L6.24 3.98H4.4l13.42 15.94z" />
        </svg>
    );
}


export function InstagramIcon({ className }: IconProps) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm-5 3.5A5.5 5.5 0 1 0 12 18.5 5.5 5.5 0 0 0 12 7.5zm0 2A3.5 3.5 0 1 1 8.5 13 3.5 3.5 0 0 1 12 9.5zM17.5 6a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
        </svg>
    );
}


export function LinkedinIcon({ className }: IconProps) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M6.94 8.5H3.56V21h3.38V8.5zM5.25 3A1.95 1.95 0 1 0 5.25 6.9 1.95 1.95 0 0 0 5.25 3zM21 13.62c0-3.76-2-5.5-4.67-5.5-2.15 0-3.11 1.18-3.65 2v-1.62H9.3V21h3.38v-6.18c0-1.63.31-3.2 2.32-3.2 1.98 0 2 1.85 2 3.31V21H21v-7.38z" />
        </svg>
    );
}