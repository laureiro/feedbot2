import { component$ } from '@builder.io/qwik';
import { Card } from '~/components/ui/Card';

export default component$(() => {
    return (
        <div class="space-y-8 animate-fadeIn">
            <div>
                <h1 class="text-2xl font-bold text-gray-900">Estadísticas de QR</h1>
                <p class="text-gray-500">Rendimiento de tus códigos en los últimos 30 días.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card class="p-6 text-center">
                    <div class="text-4xl font-bold text-gray-900 mb-2">1,248</div>
                    <div class="text-gray-500">Escaneos Totales</div>
                </Card>
                <Card class="p-6 text-center">
                    <div class="text-4xl font-bold text-gray-900 mb-2">85%</div>
                    <div class="text-gray-500">Tasa de Conversión</div>
                </Card>
                <Card class="p-6 text-center">
                    <div class="text-4xl font-bold text-gray-900 mb-2">20:00</div>
                    <div class="text-gray-500">Hora Pico</div>
                </Card>
            </div>

            <Card class="min-h-[400px] flex items-center justify-center bg-gray-50">
                <p class="text-gray-400">Gráfico de Escaneos por Día (Próximamente)</p>
            </Card>
        </div>
    );
});
