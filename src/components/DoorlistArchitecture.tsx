const NodeBox = ({
    title,
    subtitle,
    accent = false,
}: {
    title: string;
    subtitle: string;
    accent?: boolean;
}) => (
    <div
        className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
            accent
                ? "border-text-primary/30 bg-surface-hover"
                : "border-border bg-surface"
        }`}
    >
        <div className="text-xs font-bold text-text-primary leading-snug">{title}</div>
        <div className="text-[11px] font-mono text-text-secondary mt-0.5 leading-snug">{subtitle}</div>
    </div>
);

export const DoorlistArchitecture = () => {
    return (
        <section>
            <h2 className="text-2xl font-bold mb-4 pb-3 border-b border-border/50">Architecture</h2>
            <div className="space-y-5 pt-2">
                {/* Layer 1: Clients -> API -> Event Service */}
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3">
                    <div className="space-y-2">
                        <NodeBox title="Buyer UI" subtitle="React + Vite" />
                        <NodeBox title="Organizer UI" subtitle="/organizer workspace" />
                    </div>

                    <div className="hidden sm:flex items-center justify-center text-text-secondary font-mono text-xs px-1">
                        →
                    </div>
                    <div className="flex sm:hidden items-center justify-center text-text-secondary font-mono text-xs">
                        ↓
                    </div>

                    <NodeBox title="API Instances" subtitle="Bun + Express + TTL Rate Limits" accent />

                    <div className="hidden sm:flex items-center justify-center text-text-secondary font-mono text-xs px-1">
                        →
                    </div>
                    <div className="flex sm:hidden items-center justify-center text-text-secondary font-mono text-xs">
                        ↓
                    </div>

                    <NodeBox title="Booking Service" subtitle="Event-scoped, revisioned" accent />
                </div>

                {/* Vertical connectors */}
                <div className="grid grid-cols-3 text-center text-text-secondary font-mono text-xs">
                    <span>↓</span>
                    <span>↓</span>
                    <span>↓</span>
                </div>

                {/* Layer 2: Storage & Gateway */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <NodeBox title="Redis (Optional)" subtitle="Atomic Lua admissions" />
                    <NodeBox title="MongoDB" subtitle="CAS inventory & orders" accent />
                    <NodeBox title="Razorpay Test Mode" subtitle="Signed callback / webhook" />
                </div>

                {/* Layer 3: Reconciliation */}
                <div className="pt-2 border-t border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-text-secondary">
                    <span>Reconciliation Worker ↔ Razorpay &amp; MongoDB</span>
                    <span className="text-[11px]">Idempotent retries · Late-capture refunds</span>
                </div>
            </div>
        </section>
    );
};
