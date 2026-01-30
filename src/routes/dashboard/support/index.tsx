import { component$ } from '@builder.io/qwik';
import { Card } from '~/components/ui/Card';
import { Button } from '~/components/ui/Button';

export default component$(() => {
    return (
        <div class="max-w-2xl mx-auto space-y-8 animate-fadeIn">
            <div>
                <h1 class="text-2xl font-bold text-gray-900">Soporte</h1>
                <p class="text-gray-500">¿Tienes algún problema con FeedBot? Estamos aquí para ayudar.</p>
            </div>

            <Card>
                <form class="space-y-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
                        <input type="text" class="input input-bordered w-full rounded-lg" placeholder="Ej: Problema con el QR" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                        <textarea class="textarea textarea-bordered w-full h-32 rounded-lg" placeholder="Describe tu problema..."></textarea>
                    </div>
                    <Button type="button" class="w-full">Enviar Consulta</Button>
                </form>
            </Card>

            <div class="text-center text-sm text-gray-500">
                <p>También puedes escribirnos a <a href="mailto:soporte@feedbot.com" class="text-bot-green hover:underline">soporte@feedbot.com</a></p>
            </div>
        </div>
    );
});
