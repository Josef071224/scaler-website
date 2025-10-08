export default function Metric({ label, value, note }: { label: string; value: string; note?: string }) {
return (
<div className="card p-5">
<div className="text-3xl font-extrabold tracking-tight">{value}</div>
<div className="text-white/70 text-sm mt-1">{label}</div>
{note && <div className="text-white/50 text-xs mt-2">{note}</div>}
</div>
)
}