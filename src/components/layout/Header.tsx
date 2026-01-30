import { component$, useSignal, $ } from '@builder.io/qwik';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';
import { Container } from './Container';

export const Header = component$(() => {
    const isMenuOpen = useSignal(false);

    const toggleMenu = $(() => {
        isMenuOpen.value = !isMenuOpen.value;
    });

    const navLinks = [
        { name: 'Cómo funciona', href: '#how-it-works' },
        { name: 'Beneficios', href: '#benefits' },
        { name: 'Precios', href: '#pricing' },
        { name: 'FAQ', href: '#faq' },
    ];

    return (
        <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
            <Container>
                <div class="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div class="flex-shrink-0 cursor-pointer" onClick$={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <Logo />
                    </div>

                    {/* Desktop Nav */}
                    <nav class="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                class="text-gray-600 hover:text-green-700 font-medium transition-colors"
                                onClick$={() => isMenuOpen.value = false}
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div class="hidden md:block">
                        <Button href="#pricing">Ver precios</Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div class="md:hidden">
                        <button
                            onClick$={toggleMenu}
                            class="text-gray-600 hover:text-green-700 focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen.value ? (
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                {isMenuOpen.value && (
                    <div class="md:hidden py-4 border-t border-gray-100 animate-fadeIn">
                        <nav class="flex flex-col space-y-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    class="text-gray-600 hover:text-green-700 font-medium text-lg px-2"
                                    onClick$={toggleMenu}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div class="pt-2">
                                <Button href="#pricing" class="w-full">Ver precios</Button>
                            </div>
                        </nav>
                    </div>
                )}
            </Container>
        </header>
    );
});
