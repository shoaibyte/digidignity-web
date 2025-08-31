'use client'
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Emergency() {
    const [status, setStatus] = useState<string | null>(null)
    const trigger = async () => {
        setStatus("Submitting fast-track verification…")
        await new Promise(r => setTimeout(r, 800))
        setStatus("Approved (mock) — response < 30s ✅")
    }

    return (
        <main className="container container-narrow px-4 py-10 space-y-4">
            <h2 className="text-2xl font-semibold">Emergency Access</h2>
            <Card className="p-6 space-y-3">
                <p className="text-sm text-gray-300">Use in crisis scenarios to bypass standard thresholds while logging for post-audit.</p>
                <Button onClick={trigger}>Trigger emergency verification</Button>
                {status && <p className="text-sm">{status}</p>}
            </Card>
        </main>
    )
}
