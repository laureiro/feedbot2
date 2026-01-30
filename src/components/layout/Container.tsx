import { component$, Slot } from '@builder.io/qwik';

interface ContainerProps {
    class?: string;
}

export const Container = component$<ContainerProps>(({ class: className }) => {
    return (
        <div class={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className || ''}`}>
            <Slot />
        </div>
    );
});
