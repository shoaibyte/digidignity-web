'use client'
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function Register() {
  const [name, setName] = useState("")
  const [country, setCountry] = useState("")
  const [status, setStatus] = useState<string | null>(null)

  const submit = () => {
    const identityHash = btoa(unescape(encodeURIComponent(`${name}:${country}`))).slice(0, 32)
    setStatus(`Submitted (mock). identityHash=${identityHash}`)
  }

  return (
      <main className="container container-narrow px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">Identity Registration</h2>
        <Card className="p-6 space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full name (local)</Label>
            <Input id="name" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="country">Country of origin</Label>
            <Input id="country" value={country} onChange={e => setCountry(e.target.value)} />
          </div>
          <Button onClick={submit}>Submit</Button>
          {status && <p className="text-sm opacity-80">{status}</p>}
        </Card>
      </main>
  )
}
