import Link from "next/link";
import type { Route } from "next";
import { ConnectButton } from "@/components/wallet/ConnectButton";

const cards = [
    { href: "/register" as Route,     title: "Identity Registration", desc: "Create a portable SSI identity." },
    { href: "/proofs" as Route,       title: "Selective Disclosure",  desc: "Prove attributes without revealing data." },
    { href: "/verify" as Route,       title: "Verifier Console",      desc: "Review & approve verification requests." },
    { href: "/emergency" as Route,    title: "Emergency Access",      desc: "Fast-track verification in crisis." },
    { href: "/cross-border" as Route, title: "Cross-Border",          desc: "Generate/validate portability hashes." },
] as const satisfies ReadonlyArray<{ href: Route; title: string; desc: string }>;

export default function Dashboard() {
    return (
        <main className="container container-narrow px-4 py-10 space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Dashboard</h2>
                <ConnectButton />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((c) => (
                    <Link
                        key={c.href}
                        href={c.href}
                        className="block bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
                    >
                        <h3 className="text-lg font-semibold mb-1">{c.title}</h3>
                        <p className="text-sm text-gray-300">{c.desc}</p>
                    </Link>
                ))}
            </div>
        </main>
    );
}
