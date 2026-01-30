import { component$ } from '@builder.io/qwik';
import { Card } from '~/components/ui/Card';
import { Button } from '~/components/ui/Button';

export default component$(() => {
    return (
        <div class="max-w-3xl mx-auto space-y-8 animate-fadeIn">
            <div>
                <h1 class="text-2xl font-bold text-gray-900">Configuración de Cuenta</h1>
                <p class="text-gray-500">Datos de tu negocio y preferencias.</p>
            </div>

            <Card>
                <h3 class="font-bold text-gray-900 mb-6 border-b pb-2">Datos del Negocio</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nombre del Negocio</label>
                        <input type="text" class="input input-bordered w-full rounded-lg" value="Café Demo" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Slug (URL)</label>
                        <input type="text" class="input input-bordered w-full rounded-lg bg-gray-50" value="cafe-demo" disabled />
                    </div>
                    <div class="md:col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Link de Google Maps</label>
                        <input type="text" class="input input-bordered w-full rounded-lg" value="https://g.page/r/xxx/review" />
                    </div>
                </div>
            </Card>

            <Card>
                <h3 class="font-bold text-gray-900 mb-6 border-b pb-2">Notificaciones</h3>
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Email para reportes</label>
                        <input type="email" class="input input-bordered w-full rounded-lg" value="juan@cafedemo.com" />
                    </div>
                    <div class="flex items-center gap-3">
                        <input type="checkbox" class="toggle toggle-success" checked />
                        <span class="text-sm text-gray-700">Recibir resumen semanal</span>
                    </div>
                    <div class="flex items-center gap-3">
                        <input type="checkbox" class="toggle toggle-success" checked />
                        <span class="text-sm text-gray-700">Alerta de tickets urgentes</span>
                    </div>
                </div>
            </Card>

            <div class="flex justify-end gap-3">
                <Button variant="secondary">Cancelar</Button>
                <Button>Guardar Cambios</Button>
            </div>
        </div>
    );
});
