import { component$ } from '@builder.io/qwik';

export const Logo = component$(() => {
    return (
        <div class="font-bold text-2xl font-sans tracking-tight">
            <span class="text-feed-green">Feed</span>
            <span class="text-bot-green">Bot</span>
        </div>
    );
});
