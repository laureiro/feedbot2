import { component$ } from '@builder.io/qwik';
import { Card } from '~/components/ui/Card';
import { Button } from '~/components/ui/Button';

export default component$(() => {
    return (
        <div class="max-w-2xl mx-auto space-y-8 animate-fadeIn">
            <div>
                <h1 class="text-2xl font-bold text-gray-900">Solicitar Ajustes</h1>
                <p class="text-gray-500">Pide cambios en tu bot o flujo de conversación.</p>
            </div>

            <Card>
                <div class="bg-blue-50 text-blue-800 p-4 rounded-lg text-sm mb-6 flex gap-3">
                    <span>ℹ️</span>
                    <p>Los ajustes pueden demorar hasta 24hs hábiles en aplicarse. Te notificaremos por email.</p>
                </div>

                <form class="space-y-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Tipo de ajuste</label>
                        <select class="select select-bordered w-full rounded-lg">
                            <option>Cambiar textos del bot</option>
                            <option>Cambiar link de Google</option>
                            <option>Ajustar logo/imagen</option>
                            <option>Otro</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Detalle del cambio</label>
                        <textarea class="textarea textarea-bordered w-full h-32 rounded-lg" placeholder="Ej: Quiero cambiar el saludo inicial por..."></textarea>
                    </div>
                    <Button type="button" class="w-full">Enviar Solicitud</Button>
                </form>
            </Card>
        </div>
    );
});
