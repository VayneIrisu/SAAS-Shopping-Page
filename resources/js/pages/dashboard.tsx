import { Head, Link } from '@inertiajs/react';
import { ClipboardList, DollarSign, Package, Plus, ShoppingBag, TrendingUp } from 'lucide-react';

type Stats = {
    totalOrders: number;
    todayOrders: number;
    totalRevenue: number;
    todayRevenue: number;
    pendingOrders: number;
    completedOrders: number;
};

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
    stats: Stats;
    recentOrders: Order[];
};

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(amount);
}

function StatusBadge({ status }: { status: string }) {
    const config: Record<string, { bg: string; text: string; label: string }> = {
        pending: { bg: 'bg-amber-500/10 ring-amber-500/20', text: 'text-amber-400', label: 'Menunggu' },
        processing: { bg: 'bg-blue-500/10 ring-blue-500/20', text: 'text-blue-400', label: 'Diproses' },
        completed: { bg: 'bg-emerald-500/10 ring-emerald-500/20', text: 'text-emerald-400', label: 'Selesai' },
        cancelled: { bg: 'bg-red-500/10 ring-red-500/20', text: 'text-red-400', label: 'Dibatalkan' },
    };
    const c = config[status] || config.pending;
    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${c.bg} ${c.text}`}>
            {c.label}
        </span>
    );
}

export default function Dashboard({ stats, recentOrders }: Props) {
    const statCards = [
        {
            title: 'Pesanan Hari Ini',
            value: stats.todayOrders,
            icon: ShoppingBag,
            gradient: 'from-amber-500 to-orange-500',
            shadow: 'shadow-amber-500/20',
        },
        {
            title: 'Pendapatan Hari Ini',
            value: formatRupiah(stats.todayRevenue),
            icon: DollarSign,
            gradient: 'from-emerald-500 to-teal-500',
            shadow: 'shadow-emerald-500/20',
        },
        {
            title: 'Total Pesanan',
            value: stats.totalOrders,
            icon: Package,
            gradient: 'from-blue-500 to-indigo-500',
            shadow: 'shadow-blue-500/20',
        },
        {
            title: 'Menunggu Diproses',
            value: stats.pendingOrders,
            icon: ClipboardList,
            gradient: 'from-rose-500 to-pink-500',
            shadow: 'shadow-rose-500/20',
        },
    ];

    return (
        <>
            <Head title="Dashboard Penjual" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Welcome & Quick Actions */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
                        <p className="text-sm text-muted-foreground">Kelola pesanan dan pantau penjualan Warung Nusantara</p>
                    </div>
                    <Link
                        href="/seller/orders/create"
                        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-amber-500/25 transition-all hover:shadow-xl hover:shadow-amber-500/30 hover:brightness-110"
                    >
                        <Plus className="h-4 w-4" />
                        Input Pesanan Baru
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {statCards.map((card) => (
                        <div
                            key={card.title}
                            className="group relative overflow-hidden rounded-xl border border-sidebar-border/70 bg-card p-5 transition-all duration-300 hover:border-sidebar-border hover:shadow-lg dark:border-sidebar-border"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">{card.title}</p>
                                    <p className="mt-1 text-2xl font-bold text-foreground">{card.value}</p>
                                </div>
                                <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${card.gradient} ${card.shadow} shadow-lg`}>
                                    <card.icon className="h-5 w-5 text-white" />
                                </div>
                            </div>
                            <div className={`absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r ${card.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                        </div>
                    ))}
                </div>

                {/* Quick Stats */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-sidebar-border/70 bg-card p-5 dark:border-sidebar-border">
                        <div className="mb-3 flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-emerald-500" />
                            <h3 className="text-sm font-semibold text-foreground">Total Pendapatan</h3>
                        </div>
                        <p className="text-3xl font-bold text-foreground">{formatRupiah(stats.totalRevenue)}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{stats.completedOrders} pesanan selesai</p>
                    </div>
                    <div className="rounded-xl border border-sidebar-border/70 bg-card p-5 dark:border-sidebar-border">
                        <div className="mb-3 flex items-center gap-2">
                            <Package className="h-4 w-4 text-blue-500" />
                            <h3 className="text-sm font-semibold text-foreground">Ringkasan Status</h3>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Menunggu</span>
                                <span className="font-semibold text-amber-500">{stats.pendingOrders}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Selesai</span>
                                <span className="font-semibold text-emerald-500">{stats.completedOrders}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="rounded-xl border border-sidebar-border/70 bg-card dark:border-sidebar-border">
                    <div className="flex items-center justify-between border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border">
                        <h3 className="font-semibold text-foreground">Pesanan Terbaru</h3>
                        <Link
                            href="/seller/orders"
                            className="text-sm font-medium text-amber-500 hover:text-amber-400 transition-colors"
                        >
                            Lihat Semua →
                        </Link>
                    </div>
                    {recentOrders.length === 0 ? (
                        <div className="px-5 py-12 text-center">
                            <ShoppingBag className="mx-auto h-10 w-10 text-muted-foreground/40" />
                            <p className="mt-3 text-sm text-muted-foreground">Belum ada pesanan</p>
                            <Link
                                href="/seller/orders/create"
                                className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-amber-500 hover:text-amber-400"
                            >
                                <Plus className="h-3.5 w-3.5" />
                                Input pesanan pertama
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/50 dark:border-sidebar-border/50">
                                        <th className="px-5 py-3 text-left font-medium text-muted-foreground">Customer</th>
                                        <th className="px-5 py-3 text-left font-medium text-muted-foreground">Items</th>
                                        <th className="px-5 py-3 text-left font-medium text-muted-foreground">Total</th>
                                        <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
                                        <th className="px-5 py-3 text-left font-medium text-muted-foreground">Waktu</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map((order) => (
                                        <tr key={order.id} className="border-b border-sidebar-border/30 last:border-0 dark:border-sidebar-border/30">
                                            <td className="px-5 py-3">
                                                <div className="font-medium text-foreground">{order.customer_name}</div>
                                                {order.customer_phone && (
                                                    <div className="text-xs text-muted-foreground">{order.customer_phone}</div>
                                                )}
                                            </td>
                                            <td className="px-5 py-3 text-muted-foreground">
                                                {order.items.map((item) => `${item.name} x${item.quantity}`).join(', ')}
                                            </td>
                                            <td className="px-5 py-3 font-medium text-foreground">
                                                {formatRupiah(order.total_price)}
                                            </td>
                                            <td className="px-5 py-3">
                                                <StatusBadge status={order.status} />
                                            </td>
                                            <td className="px-5 py-3 text-muted-foreground">
                                                {new Date(order.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
    ],
};
