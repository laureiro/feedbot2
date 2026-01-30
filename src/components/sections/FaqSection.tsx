import { component$, useSignal } from '@builder.io/qwik';
import { Container } from '../layout/Container';

export const FaqSection = component$(() => {
    const activeIndex = useSignal<number | null>(null);

    const faqs = [
        {
            q: "¿Cómo funciona el QR?",
            a: "Es un código único que imprimimos para tu negocio. El cliente lo escanea con su cámara y se abre automáticamente un chat de WhatsApp con nuestro bot."
        },
        {
            q: "¿Necesito WhatsApp Business?",
            a: "No es obligatorio, pero es recomendado para dar una imagen más profesional. FeedBot funciona con cualquier número de WhatsApp."
        },
        {
            q: "¿Qué pasa si el cliente no quiere dejar reseña?",
            a: "¡No hay problema! El proceso es voluntario. FeedBot hace que sea tan fácil y rápido que la mayoría de los clientes felices participan."
        },
        {
            q: "¿Cómo veo las estadísticas?",
            a: "Te damos acceso a un Dashboard privado donde puedes ver en tiempo real cuántos clientes escanearon, cuántos dejaron reseña y leer las sugerencias privadas."
        },
        {
            q: "¿Puedo personalizar los mensajes del bot?",
            a: "Sí, en el plan Pro puedes ajustar el tono y los textos para que se alineen con la voz de tu marca."
        },
        {
            q: "¿Funciona con cualquier tipo de negocio?",
            a: "Sí, es ideal para restaurantes, clínicas, hoteles, tiendas y cualquier lugar con atención al público físico."
        },
        {
            q: "¿Qué métodos de pago aceptan?",
            a: "Aceptamos todas las tarjetas de crédito y débito mediante pasarela de pago segura."
        }
    ];

    return (
        <section id="faq" class="py-24 bg-white">
            <Container>
                <div class="text-center mb-16">
                    <h2 class="text-4xl font-bold text-gray-900 mb-4">Preguntas frecuentes</h2>
                    <p class="text-xl text-gray-600">Resolvemos tus dudas en segundos.</p>
                </div>

                <div class="max-w-3xl mx-auto space-y-4">
                    {faqs.map((item, index) => (
                        <div key={index} class="border border-gray-200 rounded-xl overflow-hidden">
                            <button
                                class="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                                onClick$={() => {
                                    if (activeIndex.value === index) {
                                        activeIndex.value = null;
                                    } else {
                                        activeIndex.value = index;
                                    }
                                }}
                            >
                                <span class="font-bold text-gray-900 text-lg">{item.q}</span>
                                <svg
                                    class={`w-6 h-6 text-gray-500 transform transition-transform duration-300 ${activeIndex.value === index ? 'rotate-180' : ''}`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            <div
                                class={`bg-gray-50 px-6 overflow-hidden transition-all duration-300 ease-in-out ${activeIndex.value === index ? 'max-h-96 py-6 opacity-100' : 'max-h-0 py-0 opacity-0'}`}
                            >
                                <p class="text-gray-600 leading-relaxed">{item.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
});
