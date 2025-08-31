'use client'
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function CrossBorder() {
    const [passport, setPassport] = useState("")
    const [hash, setHash] = useState<string | null>(null)

    const generate = async () => {
        // mock hash (replace with real hashing later)
        const out = btoa(unescape(encodeURIComponent(`${passport}:${Date.now()}`))).slice(0, 48)
        setHash(`dd_port_${out}`)
    }

    return (
        <main className="container container-narrow px-4 py-10 space-y-4">
            <h2 className="text-2xl font-semibold">Cross-Border Portability</h2>
            <Card className="p-6 space-y-3">
                <div className="grid gap-2">
                    <Label htmlFor="pp">Passport / Identifier</Label>
                    <Input id="pp" value={passport} onChange={e => setPassport(e.target.value)} placeholder="A1234567 (mock)"/>
                </div>
                <Button onClick={generate}>Generate Portability Hash</Button>
                {hash && (
                    <p className="text-sm break-all">
                        Generated: <span className="font-mono">{hash}</span>
                    </p>
                )}
            </Card>
        </main>
    )
}
