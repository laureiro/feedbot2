import { component$ } from '@builder.io/qwik';
import { useLocation } from '@builder.io/qwik-city';
import { Logo } from '../ui/Logo';

export const Sidebar = component$(() => {
    const loc = useLocation();

    const links = [
        { name: 'Resumen', href: '/dashboard', icon: '📊' },
        { name: 'QR Stats', href: '/dashboard/qr-stats', icon: '📱' },
        { name: 'Valoraciones', href: '/dashboard/ratings', icon: '⭐' },
        { name: 'Tickets', href: '/dashboard/tickets', icon: '🎫' },
        { name: 'Soporte', href: '/dashboard/support', icon: '💬' },
        { name: 'Ajustes', href: '/dashboard/adjustments', icon: '⚙️' },
        { name: 'Cuenta', href: '/dashboard/settings', icon: '👤' },
    ];

    return (
        <aside class="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 flex flex-col z-40 hidden md:flex">
            <div class="p-6 border-b border-gray-100 flex items-center justify-center">
                <Logo />
            </div>

            <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
                {links.map((link) => {
                    const isActive = loc.url.pathname === link.href || (link.href !== '/dashboard' && loc.url.pathname.startsWith(link.href));

                    return (
                        <a
                            key={link.href}
                            href={link.href}
                            class={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${isActive
                                    ? 'bg-feed-light text-bot-green'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <span class="text-xl">{link.icon}</span>
                            {link.name}
                        </a>
                    );
                })}
            </nav>

            <div class="p-4 border-t border-gray-100">
                <div class="flex items-center gap-3 px-4 py-2">
                    <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                        JD
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-gray-900 truncate">Juan Dueño</p>
                        <p class="text-xs text-gray-500 truncate">Café Demo</p>
                    </div>
                </div>
            </div>
        </aside>
    );
});
