import { component$ } from '@builder.io/qwik';

interface ChatBubbleProps {
    message: string;
    isBot?: boolean;
}

export const ChatBubble = component$<ChatBubbleProps>(({ message, isBot = false }) => {
    return (
        <div class={`flex w-full mb-4 ${isBot ? 'justify-start' : 'justify-end'}`}>
            <div
                class={`max-w-[80%] rounded-2xl px-4 py-2 shadow-sm text-sm leading-relaxed ${isBot
                        ? 'bg-white rounded-tl-none text-gray-800'
                        : 'bg-[#dcf8c6] rounded-tr-none text-gray-900'
                    }`}
            >
                {message}
                <div class={`text-[10px] text-gray-400 text-right mt-1`}>
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>
        </div>
    );
});
