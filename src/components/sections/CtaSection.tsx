import { component$ } from '@builder.io/qwik';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';

export const CtaSection = component$(() => {
    return (
        <section class="py-24 bg-bot-green text-white">
            <Container>
                <div class="max-w-4xl mx-auto text-center space-y-8">
                    <h2 class="text-4xl md:text-5xl font-bold leading-tight">
                        ¿Listo para transformar tu reputación online?
                    </h2>
                    <p class="text-xl text-green-100 max-w-2xl mx-auto">
                        Empezá hoy y conseguí las reseñas que tu negocio merece. Sin contratos a largo plazo.
                    </p>

                    <div class="pt-4">
                        <Button
                            href="#pricing"
                            class="bg-white text-bot-green hover:bg-gray-100 hover:text-green-900 border-none text-lg px-8 py-4"
                        >
                            Ver precios
                        </Button>
                        <p class="mt-4 text-sm text-green-200 opacity-80">
                            Prueba gratuita de 14 días • No requiere tarjeta de crédito
                        </p>
                    </div>
                </div>
            </Container>
        </section>
    );
});
