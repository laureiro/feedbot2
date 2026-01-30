import { component$ } from '@builder.io/qwik';
import { Card } from '~/components/ui/Card';

export default component$(() => {
    const ratings = [
        { stars: 5, comment: "Excelente servicio!", action: "Google", date: "Hoy, 14:30" },
        { stars: 5, comment: "Muy rico todo.", action: "Google", date: "Hoy, 12:15" },
        { stars: 4, comment: "Un poco de demora.", action: "Google", date: "Ayer, 21:00" },
        { stars: 2, comment: "La comida estaba fría.", action: "Ticket", date: "Ayer, 20:45" },
        { stars: 5, comment: "", action: "Google", date: "Ayer, 20:10" },
    ];

    return (
        <div class="space-y-8 animate-fadeIn">
            <div class="flex justify-between items-center">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">Valoraciones</h1>
                    <p class="text-gray-500">Feedback recibido en tiempo real.</p>
                </div>
                <div class="flex gap-2">
                    {/* Filter Placeholder */}
                    <select class="select select-bordered select-sm w-full max-w-xs rounded-full">
                        <option>Últimos 30 días</option>
                        <option>Hoy</option>
                    </select>
                </div>
            </div>

            <Card class="overflow-hidden p-0">
                <table class="w-full text-left">
                    <thead class="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                        <tr>
                            <th class="px-6 py-4">Estrellas</th>
                            <th class="px-6 py-4">Comentario</th>
                            <th class="px-6 py-4">Acción</th>
                            <th class="px-6 py-4">Fecha</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        {ratings.map((r, i) => (
                            <tr key={i} class="hover:bg-gray-50 transition-colors">
                                <td class="px-6 py-4">
                                    <div class="flex text-yellow-400">
                                        {Array.from({ length: r.stars }).map((_, k) => <span key={k}>★</span>)}
                                    </div>
                                </td>
                                <td class="px-6 py-4">
                                    <span class={r.comment ? "text-gray-900" : "text-gray-400 italic"}>
                                        {r.comment || "Sin comentario"}
                                    </span>
                                </td>
                                <td class="px-6 py-4">
                                    <span class={`px-2 py-1 rounded-full text-xs font-bold ${r.action === 'Google' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                        {r.action}
                                    </span>
                                </td>
                                <td class="px-6 py-4 text-sm text-gray-500">{r.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </div>
    );
});
