import { component$, Slot } from '@builder.io/qwik';
// import clsx from 'clsx'; // Removed unused import

// Button variants
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';

interface ButtonProps {
    variant?: ButtonVariant;
    class?: string;
    onClick$?: any;
    href?: string;
    target?: string;
    type?: 'button' | 'submit' | 'reset';
}

export const Button = component$<ButtonProps>(({ variant = 'primary', class: className, href, ...props }) => {
    const baseStyles = "btn px-6 py-3 rounded-xl font-semibold transition-all normal-case h-auto min-h-[3rem]";

    const variants = {
        primary: "btn-primary bg-feed-green hover:bg-bot-green text-white border-none",
        secondary: "btn-outline border-feed-green text-feed-green hover:bg-feed-green hover:text-white hover:border-feed-green",
        outline: "btn-outline",
        ghost: "btn-ghost",
        link: "btn-link text-feed-green no-underline hover:underline",
    };

    const classes = `${baseStyles} ${variants[variant]} ${className || ''}`;

    if (href) {
        return (
            <a href={href} class={classes} {...props}>
                <Slot />
            </a>
        );
    }

    return (
        <button class={classes} {...props}>
            <Slot />
        </button>
    );
});
