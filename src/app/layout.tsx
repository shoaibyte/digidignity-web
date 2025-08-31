import "../styles/globals.css";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import { Providers } from "@/lib/providers";
import AppHeader from "@/components/nav/AppHeader";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata = {
    title: "DigiDignity — AI × Blockchain Identity",
    description: "Self-sovereign identity with selective disclosure and cross-border portability",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
        <body className="min-h-screen font-sans antialiased bg-radial-faded">
        <Providers>
            <AppHeader />
            {children}
        </Providers>
        </body>
        </html>
    );
}
