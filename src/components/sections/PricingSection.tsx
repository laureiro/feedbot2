import { component$ } from '@builder.io/qwik';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';

export const PricingSection = component$(() => {
    return (
        <section id="pricing" class="py-24 bg-gray-50">
            <Container>
                <div class="text-center mb-16">
                    <h2 class="text-4xl font-bold text-gray-900 mb-4">Precios simples, sin sorpresas</h2>
                    <p class="text-xl text-gray-600">Menos que una pizza al mes para proteger tu negocio.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">

                    {/* STARTER */}
                    <div class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <h3 class="text-xl font-bold text-gray-900">Starter</h3>
                        <div class="mt-4 mb-6">
                            <span class="text-4xl font-bold text-gray-900">$19</span>
                            <span class="text-gray-500">/mes</span>
                        </div>
                        <ul class="space-y-4 mb-8 text-gray-600">
                            <li class="flex items-center gap-2">✓ 1 sucursal</li>
                            <li class="flex items-center gap-2">✓ 500 escaneos/mes</li>
                            <li class="flex items-center gap-2">✓ Bot de atención</li>
                            <li class="flex items-center gap-2">✓ Dashboard básico</li>
                            <li class="flex items-center gap-2">✓ Soporte email</li>
                        </ul>
                        <Button variant="secondary" class="w-full">Empezar</Button>
                    </div>

                    {/* PRO (Highlighted) */}
                    <div class="bg-white rounded-2xl p-8 shadow-xl border-2 border-feed-green relative transform md:-translate-y-4">
                        <div class="absolute top-0 right-0 bg-feed-green text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-lg">
                            POPULAR
                        </div>
                        <h3 class="text-xl font-bold text-gray-900">Pro</h3>
                        <div class="mt-4 mb-6">
                            <span class="text-4xl font-bold text-gray-900">$49</span>
                            <span class="text-gray-500">/mes</span>
                        </div>
                        <ul class="space-y-4 mb-8 text-gray-600">
                            <li class="flex items-center gap-2">✓ <strong>Hasta 5 sucursales</strong></li>
                            <li class="flex items-center gap-2">✓ 2,000 escaneos/mes</li>
                            <li class="flex items-center gap-2">✓ Bot Admin WhatsApp</li>
                            <li class="flex items-center gap-2">✓ Métricas avanzadas</li>
                            <li class="flex items-center gap-2">✓ QR personalizado</li>
                            <li class="flex items-center gap-2">✓ Soporte prioritario</li>
                        </ul>
                        <Button variant="primary" class="w-full">Empezar Ahora</Button>
                    </div>

                    {/* ENTERPRISE */}
                    <div class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <h3 class="text-xl font-bold text-gray-900">Enterprise</h3>
                        <div class="mt-4 mb-6">
                            <span class="text-3xl font-bold text-gray-900">Custom</span>
                        </div>
                        <ul class="space-y-4 mb-8 text-gray-600">
                            <li class="flex items-center gap-2">✓ Sucursales ilimitadas</li>
                            <li class="flex items-center gap-2">✓ Escaneos ilimitados</li>
                            <li class="flex items-center gap-2">✓ API Access</li>
                            <li class="flex items-center gap-2">✓ White label</li>
                            <li class="flex items-center gap-2">✓ Soporte dedicado</li>
                        </ul>
                        <Button variant="outline" class="w-full">Contactar</Button>
                    </div>

                </div>
            </Container>
        </section>
    );
});
