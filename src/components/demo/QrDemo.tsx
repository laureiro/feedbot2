import { component$, useSignal, $ } from '@builder.io/qwik';
import { PhoneMockup } from './PhoneMockup';
import { ChatSimulator } from './ChatSimulator';

export const QrDemo = component$(() => {
    const isStarted = useSignal(false);

    const startDemo = $(() => {
        isStarted.value = true;
    });

    return (
        <div class="relative w-full h-full flex items-center justify-center">
            {!isStarted.value ? (
                <div
                    class="bg-white p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 transition-transform cursor-pointer border border-gray-100"
                    onClick$={startDemo}
                >
                    <div class="w-48 h-48 bg-gray-900 rounded-xl mb-4 mx-auto flex items-center justify-center text-white text-xs relative overflow-hidden group">
                        {/* QR Decoration */}
                        <div class="absolute inset-0 border-[16px] border-white z-10"></div>
                        <div class="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-1 p-4 opacity-80 group-hover:opacity-100 transition-opacity">
                            {Array.from({ length: 36 }).map((_, i) => (
                                <div key={i} class={`bg-white ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`}></div>
                            ))}
                        </div>
                        <div class="absolute inset-0 flex items-center justify-center z-20">
                            <div class="bg-white p-1 rounded-full">
                                <span class="text-2xl">🤖</span>
                            </div>
                        </div>
                    </div>
                    <h3 class="font-bold text-gray-900 text-lg mb-1">Pruébalo ahora</h3>
                    <p class="text-gray-500 text-sm">Haz click para escanear</p>

                    <div class="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
                </div>
            ) : (
                <div class="animate-fadeInUp">
                    <PhoneMockup>
                        <ChatSimulator />
                    </PhoneMockup>
                    <button
                        class="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-gray-500 text-sm hover:text-white transition-colors"
                        onClick$={() => isStarted.value = false}
                    >
                        Reiniciar Demo
                    </button>
                </div>
            )}
        </div>
    );
});
