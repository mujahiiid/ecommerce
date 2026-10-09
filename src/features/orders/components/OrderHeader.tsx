import type { Order } from '../types/order';

export default function OrderHeader({ order }: { order?: Order }) {
    const getStatusColor = (status: string | undefined) => {
        switch (status) {
            case "pending":
                return "bg-white text-neutral-700 border border-neutral-300";
            case "processing":
                return "bg-[var(--app-surface-2)] text-[var(--app-primary)]";
            case "shipped":
                return "bg-neutral-200 text-neutral-800";
            case "delivered":
                return "bg-neutral-900 text-white";
            default:
                return "bg-[var(--app-surface-2)] text-[var(--app-muted)]";
        }
    };

    const getStatusIcon = (status: string | undefined) => {
        switch (status) {
            case "pending":
                return "◷";
            case "processing":
                return "□";
            case "shipped":
                return "→";
            case "delivered":
                return "✓";
            default:
                return "—";
        }
    };
    const formatOrderDate = (value: string | undefined) => {
        if (!value) {
            return "N/A";
        }

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "N/A";
        }

        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    const formatMoney = (value: number | string | undefined) => {
        const amount = Number(value);
        return Number.isFinite(amount) ? amount.toFixed(2) : "0.00";
    };

    return (
        <header className='bg-[var(--app-surface-2)] px-6 py-4 border-b border-[var(--app-border)]'>
            <ul className='flex flex-wrap items-center justify-between gap-4'>
                <li>
                    <p className="text-sm text-[var(--app-muted)]">Order ID</p>
                    <p className="font-semibold text-[var(--app-text)] break-all">#{order?.id}</p>
                </li>
                <li>
                    <p className="text-sm text-[var(--app-muted)]">Date</p>
                    <p className="font-semibold text-[var(--app-text)]">{formatOrderDate(order?.date)}</p>
                </li>
                <li>
                    <p className="text-sm text-[var(--app-muted)]">Total</p>
                    <p className="font-bold text-[var(--app-primary)] text-xl">
                        ${formatMoney(order?.total)}
                    </p>
                </li>
                <li>
                    <span
                        className={`${getStatusColor(order?.status)} px-3 py-1.5 rounded-sm font-semibold text-sm flex items-center gap-2`}
                    >
                        <span>{getStatusIcon(order?.status)}</span>
                        <span className="capitalize">{order?.status || "unknown"}</span>
                    </span>
                </li>
            </ul>
        </header>
    );
}
