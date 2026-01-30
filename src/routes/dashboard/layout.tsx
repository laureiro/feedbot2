import { component$, Slot } from '@builder.io/qwik';
import { Sidebar } from '../../components/dashboard/Sidebar';

export default component$(() => {
    return (
        <div class="bg-gray-50 min-h-screen">
            <Sidebar />
            <div class="md:ml-64 p-8">
                <Slot />
            </div>
        </div>
    );
});
