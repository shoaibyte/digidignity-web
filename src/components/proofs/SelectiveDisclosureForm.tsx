'use client';

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SelectiveDisclosureForm() {
    const [attribute, setAttribute] = useState("isEligibleForHealthcare");
    const [result, setResult] = useState<string | null>(null);

    const handleProve = async () => {
        try {
            const r = await fetch("/api/proof", {
                method: "POST",
                body: JSON.stringify({ attribute }),
            });
            const json = await r.json().catch(() => ({}));
            setResult(json?.ok ? "Proof verified ✅" : "Proof failed ❌");
        } catch {
            setResult("Proof failed ❌");
        }
    };

    return (
        <Card className="p-6 space-y-3">
            <div className="grid gap-2">
                <Label htmlFor="attr">Attribute</Label>
                <Input
                    id="attr"
                    value={attribute}
                    onChange={(e) => setAttribute(e.target.value)}
                />
            </div>
            <Button onClick={handleProve}>Generate &amp; Verify Proof</Button>
            {result && <p className="text-sm">{result}</p>}
        </Card>
    );
}
