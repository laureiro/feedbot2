import { component$ } from '@builder.io/qwik';
import { Container } from '../layout/Container';
import { Card } from '../ui/Card';

export const ProblemSection = component$(() => {
    const problems = [
        {
            icon: "📉",
            title: "Las encuestas no funcionan",
            description: "Nadie quiere llenar formularios largos. Las tasas de respuesta tradicionales son menores al 5%."
        },
        {
            icon: "📢",
            title: "Las quejas van directo a Google",
            description: "Un cliente enojado corre a dejar una estrella. Eso ahuyenta a 30 clientes potenciales."
        },
        {
            icon: "🌪️",
            title: "No hay forma de filtrar",
            description: "Sin FeedBot, tanto los clientes felices como los enojados terminan en el mismo lugar público."
        }
    ];

    return (
        <section class="py-24 bg-white">
            <Container>
                <div class="text-center max-w-3xl mx-auto mb-16">
                    <h2 class="text-4xl font-bold text-gray-900 mb-4">El problema que todos conocemos</h2>
                    <p class="text-xl text-gray-600">
                        Gestionar la reputación online es difícil y doloroso si no tienes las herramientas adecuadas.
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {problems.map((item, index) => (
                        <Card key={index} class="border border-gray-100 hover:border-feed-green/30 transition-colors">
                            <div class="text-4xl mb-6 bg-feed-light/50 w-16 h-16 rounded-2xl flex items-center justify-center">
                                {item.icon}
                            </div>
                            <h3 class="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                            <p class="text-gray-600 leading-relaxed">
                                {item.description}
                            </p>
                        </Card>
                    ))}
                </div>

                <div class="mt-16 text-center">
                    <p class="inline-flex items-center gap-2 text-lg font-medium text-bot-green bg-feed-light px-6 py-3 rounded-full">
                        ✨ FeedBot lo resuelve con un flujo inteligente
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </p>
                </div>
            </Container>
        </section>
    );
});
