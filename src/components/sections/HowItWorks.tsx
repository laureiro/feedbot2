import { component$ } from '@builder.io/qwik';
import { Container } from '../layout/Container';

export const HowItWorks = component$(() => {
    const steps = [
        {
            step: 1,
            title: "El cliente escanea el QR",
            desc: "En la mesa, ticket o mostrador. Sin descargar apps.",
            icon: "📷"
        },
        {
            step: 2,
            title: "Responde en WhatsApp",
            desc: "El bot le saluda y pide valorar su experiencia del 1 al 5.",
            icon: "💬"
        },
        {
            step: 3,
            title: "FeedBot decide",
            desc: "⭐ 4-5: Redirige a Google.\n⭐ 1-3: Pide feedback privado.",
            icon: "🤖"
        },
        {
            step: 4,
            title: "Vos ganás",
            desc: "Más reseñas positivas públicas y quejas controladas.",
            icon: "🏆"
        }
    ];

    return (
        <section id="how-it-works" class="py-24 bg-feed-light relative overflow-hidden">
            {/* Background decoration */}
            <div class="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div class="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

            <Container class="relative z-10">
                <div class="text-center mb-16">
                    <h2 class="text-4xl font-bold text-gray-900 mb-4">Así de simple funciona</h2>
                    <p class="text-xl text-gray-600">Un flujo sin fricción para tus clientes.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                    {/* Connecting Line (Desktop only) */}
                    <div class="hidden md:block absolute top-12 left-[12%] right-[12%] h-1 bg-green-200 -z-10"></div>

                    {steps.map((item) => (
                        <div key={item.step} class="relative flex flex-col items-center text-center">
                            <div class="w-24 h-24 bg-white rounded-full shadow-lg border-4 border-white flex items-center justify-center text-4xl mb-6 z-10 relative">
                                {item.icon}
                                <div class="absolute -top-2 -right-2 w-8 h-8 bg-bot-green text-white rounded-full flex items-center justify-center font-bold text-sm">
                                    {item.step}
                                </div>
                            </div>
                            <h3 class="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                            <p class="text-gray-600 whitespace-pre-line">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
});
