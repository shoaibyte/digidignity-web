'use client'
import { useAccount, useConnect, useDisconnect } from "wagmi"
import { Button } from "@/components/ui/button"

export function ConnectButton() {
    const { address, isConnected } = useAccount()
    const { connect, connectors, isPending } = useConnect()
    const { disconnect } = useDisconnect()

    if (isConnected) {
        return (
            <div className="flex items-center gap-2">
                <span className="text-sm">{address?.slice(0,6)}…{address?.slice(-4)}</span>
                <Button variant="outline" onClick={() => disconnect()}>Disconnect</Button>
            </div>
        )
    }
    const first = connectors?.[0]
    return (
        <Button onClick={() => first && connect({ connector: first })} disabled={!first || isPending}>
            {isPending ? "Connecting…" : "Connect Wallet"}
        </Button>
    )
}
