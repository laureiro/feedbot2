import { component$, useStore, $, useVisibleTask$ } from '@builder.io/qwik';
import { ChatBubble } from './ChatBubble';
import { TypingIndicator } from './TypingIndicator';
import { StarSelector } from './StarSelector';

interface Message {
    id: string;
    text: string;
    isBot: boolean;
}

interface ChatState {
    messages: Message[];
    isTyping: boolean;
    step: 'init' | 'rating' | 'feedback' | 'finished';
}

export const ChatSimulator = component$(() => {
    const state = useStore<ChatState>({
        messages: [],
        isTyping: false,
        step: 'init',
    });

    const addMessage = $((text: string, isBot: boolean) => {
        state.messages = [...state.messages, { id: Math.random().toString(), text, isBot }];
    });

    const botType = $((text: string, delay: number = 1000) => {
        state.isTyping = true;
        setTimeout(() => {
            state.isTyping = false;
            addMessage(text, true);
        }, delay);
    });

    // Start conversation on mount
    // eslint-disable-next-line qwik/no-use-visible-task
    useVisibleTask$(() => {
        botType("¡Hola! 👋 Gracias por visitarnos. ¿Qué te pareció la atención?", 1500);
        setTimeout(() => {
            state.step = 'rating';
        }, 2000);
    });

    const handleRating = $((rating: number) => {
        state.step = 'finished'; // Hide selector
        addMessage(`${rating} estrellas`, false);

        if (rating >= 4) {
            botType("¡Nos alegra mucho! 🎉 ¿Te animarías a dejarnos una reseña rápida en Google?", 1000);
            setTimeout(() => {
                botType("👉 g.page/review/feedbot", 2500);
            }, 1000);
        } else {
            botType("Lamentamos escuchar eso 😔. ¿Podrías contarnos qué pasó para mejorar?", 1000);
            setTimeout(() => {
                state.step = 'feedback';
            }, 2500);
        }
    });

    const handleFeedback = $((e: any) => {
        const text = e.target.notes.value;
        if (!text) return;
        addMessage(text, false);
        state.step = 'finished';
        botType("Gracias por tu feedback. Un gerente lo revisará personalmente.", 1000);
    });

    return (
        <div class="flex flex-col h-full">
            <div class="flex-1 overflow-y-auto scrollbar-hide pb-2">
                {state.messages.map((msg) => (
                    <ChatBubble key={msg.id} message={msg.text} isBot={msg.isBot} />
                ))}
                {state.isTyping && <TypingIndicator />}
            </div>

            <div class="pt-2 min-h-[60px]">
                {state.step === 'rating' && (
                    <div class="animate-fadeInUp">
                        <StarSelector onSelect$={handleRating} />
                    </div>
                )}

                {state.step === 'feedback' && (
                    <form preventdefault:submit onSubmit$={handleFeedback} class="animate-fadeInUp flex gap-2">
                        <input name="notes" type="text" placeholder="Escribe aquí..." class="flex-1 rounded-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-green-500" autoFocus />
                        <button type="button" class="bg-[#075e54] text-white rounded-full w-9 h-9 flex items-center justify-center">
                            ➤
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
});
