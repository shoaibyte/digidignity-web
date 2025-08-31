import SelectiveDisclosureForm from "@/components/proofs/SelectiveDisclosureForm";

export default function ProofsPage() {
    return (
        <main className="container container-narrow px-4 py-10 space-y-4">
            <h2 className="text-2xl font-semibold">Selective Disclosure</h2>
            <SelectiveDisclosureForm />
        </main>
    );
}
