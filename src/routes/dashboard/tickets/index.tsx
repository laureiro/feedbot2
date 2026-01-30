import { component$ } from '@builder.io/qwik';
import { Card } from '~/components/ui/Card';

export default component$(() => {
    const tickets = [
        { id: 'T-102', subject: 'Mesa sucia', status: 'Abierto', priority: 'Alta', customer: 'Juan P.', created: 'Hace 2h' },
        { id: 'T-101', subject: 'Mozo descortés', status: 'En Proceso', priority: 'Media', customer: 'Ana G.', created: 'Ayer' },
        { id: 'T-099', subject: 'Comida fría', status: 'Resuelto', priority: 'Baja', customer: 'Pedro L.', created: 'Hace 3 días' },
    ];

    return (
        <div class="space-y-8 animate-fadeIn">
            <div class="flex justify-between items-center">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">Tickets de Soporte</h1>
                    <p class="text-gray-500">Gestiona las quejas de tus clientes.</p>
                </div>
            </div>

            <div class="grid gap-4">
                {tickets.map((t) => (
                    <Card key={t.id} class="flex items-center justify-between p-4 hover:shadow-md transition-shadow cursor-pointer border border-gray-100">
                        <div class="flex items-center gap-4">
                            <div class={`w-2 h-2 rounded-full ${t.status === 'Abierto' ? 'bg-red-500' : t.status === 'En Proceso' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                            <div>
                                <div class="font-bold text-gray-900">{t.subject} <span class="text-gray-400 font-normal text-sm">#{t.id}</span></div>
                                <div class="text-xs text-gray-500">Cliente: {t.customer} • {t.created}</div>
                            </div>
                        </div>
                        <div class="flex items-center gap-4">
                            <span class={`px-2 py-1 rounded text-xs font-bold uppercase ${t.priority === 'Alta' ? 'bg-red-50 text-red-600' : t.priority === 'Media' ? 'bg-yellow-50 text-yellow-600' : 'bg-blue-50 text-blue-600'
                                }`}>
                                {t.priority}
                            </span>
                            <span class={`px-3 py-1 rounded-full text-xs font-bold border ${t.status === 'Abierto' ? 'border-red-200 text-red-700 bg-red-50' :
                                    t.status === 'En Proceso' ? 'border-yellow-200 text-yellow-700 bg-yellow-50' :
                                        'border-green-200 text-green-700 bg-green-50'
                                }`}>
                                {t.status}
                            </span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
});
