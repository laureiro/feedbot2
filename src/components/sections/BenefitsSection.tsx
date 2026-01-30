import { component$ } from '@builder.io/qwik';
import { Container } from '../layout/Container';

export const BenefitsSection = component$(() => {
    const benefits = [
        {
            title: "Más reseñas positivas",
            desc: "Dirige a los clientes felices directo a Google.",
            icon: "⭐"
        },
        {
            title: "Protección de reputación",
            desc: "Captura quejas antes de que sean públicas.",
            icon: "🛡️"
        },
        {
            title: "Feedback accionable",
            desc: "Conoce lo que realmente piensan tus clientes con datos reales.",
            icon: "📊"
        },
        {
            title: "100% automático",
            desc: "El bot trabaja 24/7 sin que tengas que hacer nada.",
            icon: "🤖"
        },
        {
            title: "Métricas en tiempo real",
            desc: "Dashboard completo para seguir tu progreso al instante.",
            icon: "📈"
        },
        {
            title: "WhatsApp = Sin fricción",
            desc: "El canal que todos usan. Tasa de apertura > 90%.",
            icon: "📲"
        }
    ];

    return (
        <section id="benefits" class="py-24 bg-white">
            <Container>
                <div class="text-center mb-16">
                    <h2 class="text-4xl font-bold text-gray-900 mb-4">¿Por qué FeedBot?</h2>
                    <p class="text-xl text-gray-600">Herramientas diseñadas para maximizar tu reputación.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((item, index) => (
                        <div key={index} class="flex items-start gap-4 p-6 rounded-2xl hover:bg-gray-50 transition-colors">
                            <div class="flex-shrink-0 w-12 h-12 bg-feed-light rounded-xl flex items-center justify-center text-2xl text-bot-green">
                                {item.icon}
                            </div>
                            <div>
                                <h3 class="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                                <p class="text-gray-600 leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
});
