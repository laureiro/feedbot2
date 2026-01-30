import { component$ } from '@builder.io/qwik';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { QrDemo } from '../demo/QrDemo';

export const HeroSection = component$(() => {
    return (
        <section class="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-white to-feed-light/30">
            <Container>
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div class="space-y-8 animate-slideInLeft">
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-feed-light text-bot-green text-sm font-medium border border-feed-green/20">
                            <span class="text-lg">🚀</span>
                            La forma inteligente de conseguir reseñas
                        </div>

                        <h1 class="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                            Convierte cada cliente satisfecho en una <span class="text-transparent bg-clip-text bg-gradient-to-r from-feed-green to-bot-green">reseña de 5 estrellas</span>
                        </h1>

                        <p class="text-xl text-gray-600 leading-relaxed max-w-lg">
                            FeedBot captura el feedback de tus clientes vía WhatsApp y redirige a los satisfechos a Google. Las quejas las manejás vos, en privado.
                        </p>

                        <div class="flex flex-col sm:flex-row gap-4">
                            <Button href="#pricing" variant="primary">Ver precios</Button>
                            <Button href="#how-it-works" variant="secondary">Ver cómo funciona</Button>
                        </div>
                    </div>

                    {/* Visual Content (QR Demo) */}
                    <div class="relative lg:h-[600px] flex items-center justify-center animate-fadeIn delay-200">
                        {/* Background Blob */}
                        <div class="absolute inset-0 bg-gradient-to-tr from-feed-green/20 to-blue-200/20 rounded-full blur-3xl opacity-70 transform translate-x-10 translate-y-10"></div>

                        {/* Interactive Demo */}
                        <div class="relative z-10 w-full transform scale-90 md:scale-100">
                            <QrDemo />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
});
