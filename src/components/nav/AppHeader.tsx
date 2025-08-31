'use client';

import Link from 'next/link';
import type { Route } from 'next';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Shield, Menu, X } from 'lucide-react';

const links = [
    { href: '/' as Route,            label: 'Home' },
    { href: '/dashboard' as Route,   label: 'Dashboard' },
    { href: '/register' as Route,    label: 'Identity' },
    { href: '/proofs' as Route,      label: 'Proofs' },
    { href: '/verify' as Route,      label: 'Verification' },
    { href: '/emergency' as Route,   label: 'Emergency' },
    { href: '/cross-border' as Route,label: 'Cross-Border' },
] as const; // keeps the literals narrow and typed as Route

export default function AppHeader() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <nav className="relative z-50 bg-black/20 backdrop-blur-xl border-b border-white/10">
            <div className="container container-narrow px-4">
                <div className="flex justify-between h-16 items-center">
                    <Link href={'/' as Route} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg grid place-items-center">
                            <Shield className="w-6 h-6 text-white" />
                        </div>
                        <div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                DigiDignity
              </span>
                            <p className="text-xs text-gray-400 -mt-1">AI-Blockchain Identity</p>
                        </div>
                    </Link>

                    {/* desktop */}
                    <div className="hidden md:flex items-center gap-2">
                        {links.map((l) => {
                            const active = pathname === l.href;
                            return (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                        active
                                            ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    {l.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* mobile toggle */}
                    <button
                        onClick={() => setOpen((v) => !v)}
                        className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20"
                    >
                        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* mobile menu */}
            {open && (
                <div className="md:hidden bg-black/40 backdrop-blur-xl border-t border-white/10">
                    <div className="px-4 py-3 space-y-2">
                        {links.map((l) => {
                            const active = pathname === l.href;
                            return (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    onClick={() => setOpen(false)}
                                    className={`block px-4 py-3 rounded-lg ${
                                        active ? 'bg-blue-600/20 text-blue-400' : 'text-gray-300 hover:bg-white/5'
                                    }`}
                                >
                                    {l.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </nav>
    );
}
