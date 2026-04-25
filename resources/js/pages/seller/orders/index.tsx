import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { ClipboardList, Plus, Phone, ChevronDown } from 'lucide-react';

type OrderItem = {
    menu_item_id: number;
    name: string;
    quantity: number;
    price: number;
};

type Order = {
    id: string;
    customer_name: string;
    customer_phone: string | null;
    notes: string | null;
    items: OrderItem[];
    total_price: number;
    status: string;
    created_at: string;
};

type Props = {
    orders: Order[];
};

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(amount);
}

const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    pending: { bg: 'bg-amber-500/10 ring-amber-500/20', text: 'text-amber-400', label: 'Menunggu' },
    processing: { bg: 'bg-blue-500/10 ring-blue-500/20', text: 'text-blue-400', label: 'Diproses' },
    completed: { bg: 'bg-emerald-500/10 ring-emerald-500/20', text: 'text-emerald-400', label: 'Selesai' },
    cancelled: { bg: 'bg-red-500/10 ring-red-500/20', text: 'text-red-400', label: 'Dibatalkan' },
};

function StatusBadge({ status }: { status: string }) {
    const c = statusConfig[status] || statusConfig.pending;
    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${c.bg} ${c.text}`}>
            {c.label}
        </span>
    );
}

function StatusDropdown({ orderId, currentStatus }: { orderId: string; currentStatus: string }) {
    const [open, setOpen] = useState(false);

    function handleUpdateStatus(status: string) {
        router.patch(`/seller/orders/${orderId}/status`, { status }, {
            preserveScroll: true,
            onFinish: () => setOpen(false),
        });
    }

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex items-center gap-1 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/80"
            >
                Update Status
                <ChevronDown className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                    <div className="absolute right-0 z-50 mt-1 w-40 overflow-hidden rounded-lg border border-sidebar-border bg-card shadow-xl dark:border-sidebar-border">
                        {Object.entries(statusConfig).map(([key, value]) => (
                            <button
                                key={key}
                                type="button"
                                disabled={key === currentStatus}
                                onClick={() => handleUpdateStatus(key)}
                                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors hover:bg-secondary disabled:opacity-40 ${value.text}`}
                            >
                                <span className={`h-1.5 w-1.5 rounded-full ${key === currentStatus ? 'bg-current' : 'bg-current/40'}`} />
                                {value.label}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default function OrdersIndex({ orders }: Props) {
    const [filterStatus, setFilterStatus] = useState('all');
    const { flash } = usePage<{ flash: { success?: string } }>().props;

    const filteredOrders = filterStatus === 'all'
        ? orders
        : orders.filter((o) => o.status === filterStatus);

    return (
        <>
            <Head title="Daftar Pesanan" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Daftar Pesanan</h1>
                        <p className="text-sm text-muted-foreground">
                            {orders.length} pesanan total
                        </p>
                    </div>
                    <Link
                        href="/seller/orders/create"
                        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-amber-500/25 transition-all hover:shadow-xl hover:shadow-amber-500/30 hover:brightness-110"
                    >
                        <Plus className="h-4 w-4" />
                        Input Pesanan Baru
                    </Link>
                </div>

                {/* Success Flash */}
                {flash?.success && (
                    <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
                        ✅ {flash.success}
                    </div>
                )}

                {/* Filter */}
                <div className="flex gap-2 overflow-x-auto">
                    {[
                        { key: 'all', label: 'Semua' },
                        ...Object.entries(statusConfig).map(([key, val]) => ({ key, label: val.label })),
                    ].map((f) => (
                        <button
                            key={f.key}
                            onClick={() => setFilterStatus(f.key)}
                            className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                                filterStatus === f.key
                                    ? 'bg-amber-500 text-white'
                                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Orders */}
                {filteredOrders.length === 0 ? (
                    <div className="rounded-xl border border-sidebar-border/70 bg-card px-5 py-16 text-center dark:border-sidebar-border">
                        <ClipboardList className="mx-auto h-12 w-12 text-muted-foreground/30" />
                        <p className="mt-4 text-muted-foreground">Belum ada pesanan</p>
                        <Link
                            href="/seller/orders/create"
                            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-amber-500 hover:text-amber-400"
                        >
                            <Plus className="h-3.5 w-3.5" />
                            Input pesanan pertama
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredOrders.map((order) => (
                            <div
                                key={order.id}
                                className="rounded-xl border border-sidebar-border/70 bg-card p-5 transition-all hover:border-sidebar-border dark:border-sidebar-border"
                            >
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="flex-1">
                                        <div className="mb-2 flex flex-wrap items-center gap-2">
                                            <h3 className="font-semibold text-foreground">{order.customer_name}</h3>
                                            <StatusBadge status={order.status} />
                                        </div>
                                        {order.customer_phone && (
                                            <p className="mb-2 flex items-center gap-1 text-xs text-muted-foreground">
                                                <Phone className="h-3 w-3" />
                                                {order.customer_phone}
                                            </p>
                                        )}
                                        <div className="mb-2 space-y-0.5">
                                            {order.items.map((item, idx) => (
                                                <p key={idx} className="text-sm text-muted-foreground">
                                                    {item.name} × {item.quantity}{' '}
                                                    <span className="text-foreground/60">
                                                        ({formatRupiah(item.price * item.quantity)})
                                                    </span>
                                                </p>
                                            ))}
                                        </div>
                                        {order.notes && (
                                            <p className="text-xs italic text-muted-foreground/60">
                                                Catatan: {order.notes}
                                            </p>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-amber-500">
                                                {formatRupiah(order.total_price)}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {new Date(order.created_at).toLocaleDateString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </p>
                                        </div>
                                        <StatusDropdown orderId={order.id} currentStatus={order.status} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

OrdersIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Pesanan', href: '/seller/orders' },
    ],
};
