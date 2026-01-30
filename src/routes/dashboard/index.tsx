import { component$ } from '@builder.io/qwik';
import { Card } from '~/components/ui/Card';

export default component$(() => {
    const stats = [
        { label: 'Total Escaneos', value: '1,248', change: '+12%', icon: '📱' },
        { label: 'Valoración Promedio', value: '4.8', change: '+0.2', icon: '⭐' },
        { label: 'Enviados a Google', value: '856', change: '+15%', icon: '🚀' },
        { label: 'Tickets Abiertos', value: '3', change: '-2', icon: '🎫', alert: true },
    ];

    return (
        <div class="space-y-8 animate-fadeIn">
            <div>
                <h1 class="text-2xl font-bold text-gray-900">Resumen</h1>
                <p class="text-gray-500">Bienvenido de nuevo, Juan.</p>
            </div>

            {/* Stats Grid */}
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <Card key={i} class="border border-gray-100">
                        <div class="flex justify-between items-start mb-4">
                            <div class="p-2 bg-gray-50 rounded-lg text-2xl">{stat.icon}</div>
                            <span class={`text-xs font-bold px-2 py-1 rounded-full ${stat.alert ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                {stat.change}
                            </span>
                        </div>
                        <div class="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                        <div class="text-sm text-gray-500">{stat.label}</div>
                    </Card>
                ))}
            </div>

            {/* Charts / Activity Placeholder */}
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card class="lg:col-span-2 border border-gray-100 min-h-[300px] flex items-center justify-center bg-gray-50">
                    <p class="text-gray-400">Gráfico de Actividad (Próximamente)</p>
                </Card>
                <Card class="border border-gray-100">
                    <h3 class="font-bold text-gray-900 mb-4">Últimos Tickets</h3>
                    <div class="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} class="flex gap-3 text-sm pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                                <div class="w-2 h-2 rounded-full bg-red-400 mt-1.5"></div>
                                <div>
                                    <p class="font-medium text-gray-900">Mesa sucia</p>
                                    <p class="text-gray-500 text-xs">Hace 2 horas</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button class="w-full mt-4 text-sm text-feed-green font-medium hover:underline">Ver todos</button>
                </Card>
            </div>
        </div>
    );
});
