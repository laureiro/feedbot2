import { component$, Slot } from '@builder.io/qwik';

interface CardProps {
    class?: string;
}

export const Card = component$<CardProps>(({ class: className }) => {
    return (
        <div class={`card bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-shadow ${className || ''}`}>
            <Slot />
        </div>
    );
});
