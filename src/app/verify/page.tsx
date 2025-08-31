export default function Verify() {
    const rows = [
        { id: "REQ-8842", subject: "0x12…a9C3", attribute: "isAdult", status: "Pending" },
        { id: "REQ-8843", subject: "0x98…7Bd1", attribute: "isEligibleForAid", status: "Approved" },
        { id: "REQ-8844", subject: "0x55…2Efe", attribute: "isVaccinated", status: "Rejected" },
    ]
    const badge = (status: string) =>
        status === "Approved" ? "text-green-400 bg-green-500/10 border-green-500/30" :
            status === "Rejected" ? "text-red-400 bg-red-500/10 border-red-500/30" :
                "text-yellow-400 bg-yellow-500/10 border-yellow-500/30"

    return (
        <main className="container container-narrow px-4 py-10">
            <h2 className="text-2xl font-semibold mb-6">Verifier Console</h2>
            <div className="overflow-hidden rounded-xl border border-white/10">
                <table className="w-full text-sm">
                    <thead className="bg-white/5">
                    <tr>
                        <th className="text-left p-3">Request</th>
                        <th className="text-left p-3">Subject</th>
                        <th className="text-left p-3">Attribute</th>
                        <th className="text-left p-3">Status</th>
                    </tr>
                    </thead>
                    <tbody>
                    {rows.map(r => (
                        <tr key={r.id} className="border-t border-white/10 hover:bg-white/5">
                            <td className="p-3">{r.id}</td>
                            <td className="p-3">{r.subject}</td>
                            <td className="p-3">{r.attribute}</td>
                            <td className="p-3">
                                <span className={`px-2 py-1 rounded-full border ${badge(r.status)}`}>{r.status}</span>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </main>
    )
}
