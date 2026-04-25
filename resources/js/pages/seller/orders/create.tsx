import { Head, useForm, Link } from '@inertiajs/react';
import { useState, useMemo, useEffect, useRef } from 'react';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, User, Phone, FileText } from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';

type MenuItem = {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    tag: string | null;
    is_available: boolean;
    image: string;
};

type CartItem = {
    menu_item_id: number;
    name: string;
    quantity: number;
    price: number;
};

type Props = {
    menuItems: MenuItem[];
};

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(amount);
}

export default function CreateOrder({ menuItems }: Props) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [menuSearch, setMenuSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('Semua');

    // Auto-collapse sidebar on this page for more space
    const { setOpen } = useSidebar();
    const previousState = useRef(true);
    useEffect(() => {
        // Save current state and collapse
        const cookie = document.cookie.match(/sidebar_state=(true|false)/);
        previousState.current = cookie ? cookie[1] === 'true' : true;
        setOpen(false);
        return () => {
            // Restore previous state when leaving
            setOpen(previousState.current);
        };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const { data, setData, post, processing, errors, reset } = useForm({
        customer_name: '',
        customer_phone: '',
        notes: '',
        items: [] as CartItem[],
    });

    const categories = useMemo(() => {
        const cats = ['Semua', ...new Set(menuItems.map((m) => m.category))];
        return cats;
    }, [menuItems]);

    const filteredMenu = useMemo(() => {
        return menuItems.filter((item) => {
            const matchCat = activeCategory === 'Semua' || item.category === activeCategory;
            const matchSearch = item.name.toLowerCase().includes(menuSearch.toLowerCase());
            return matchCat && matchSearch;
        });
    }, [menuItems, activeCategory, menuSearch]);

    const total = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }, [cart]);

    function addToCart(menuItem: MenuItem) {
        setCart((prev) => {
            const existing = prev.find((c) => c.menu_item_id === menuItem.id);
            if (existing) {
                return prev.map((c) =>
                    c.menu_item_id === menuItem.id ? { ...c, quantity: c.quantity + 1 } : c
                );
            }
            return [
                ...prev,
                {
                    menu_item_id: menuItem.id,
                    name: menuItem.name,
                    quantity: 1,
                    price: menuItem.price,
                },
            ];
        });
    }

    function updateQuantity(menuItemId: number, delta: number) {
        setCart((prev) =>
            prev
                .map((c) =>
                    c.menu_item_id === menuItemId
                        ? { ...c, quantity: Math.max(0, c.quantity + delta) }
                        : c
                )
                .filter((c) => c.quantity > 0)
        );
    }

    function removeFromCart(menuItemId: number) {
        setCart((prev) => prev.filter((c) => c.menu_item_id !== menuItemId));
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (cart.length === 0) return;

        data.items = cart;
        post('/seller/orders', {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setCart([]);
            },
        });
    }

    function getCartQuantity(menuItemId: number): number {
        return cart.find((c) => c.menu_item_id === menuItemId)?.quantity || 0;
    }

    return (
        <>
            <Head title="Input Pesanan Baru" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-hidden p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/seller/orders"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-sidebar-border/70 text-muted-foreground transition-colors hover:text-foreground dark:border-sidebar-border"
                    >
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Input Pesanan Baru</h1>
                        <p className="text-sm text-muted-foreground">Tambahkan pesanan customer baru</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_minmax(0,360px)] xl:grid-cols-[1fr_400px]">
                    {/* Left: Menu Selection */}
                    <div className="min-w-0 space-y-4">
                        {/* Customer Info */}
                        <div className="rounded-xl border border-sidebar-border/70 bg-card p-5 dark:border-sidebar-border">
                            <h3 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
                                <User className="h-4 w-4 text-amber-500" />
                                Info Customer
                            </h3>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                                        Nama Customer <span className="text-red-400">*</span>
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                        <input
                                            type="text"
                                            value={data.customer_name}
                                            onChange={(e) => setData('customer_name', e.target.value)}
                                            placeholder="Nama customer..."
                                            required
                                            className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors outline-none"
                                        />
                                    </div>
                                    {errors.customer_name && (
                                        <p className="mt-1 text-xs text-red-400">{errors.customer_name}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                                        No. Telepon
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                        <input
                                            type="text"
                                            value={data.customer_phone}
                                            onChange={(e) => setData('customer_phone', e.target.value)}
                                            placeholder="Opsional..."
                                            className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="mb-1.5 block text-sm font-medium text-foreground">Catatan</label>
                                <div className="relative">
                                    <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <textarea
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        placeholder="Catatan tambahan (opsional)..."
                                        rows={2}
                                        className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors outline-none resize-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Menu Selection */}
                        <div className="rounded-xl border border-sidebar-border/70 bg-card p-5 dark:border-sidebar-border">
                            <h3 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
                                <ShoppingBag className="h-4 w-4 text-amber-500" />
                                Pilih Menu
                            </h3>

                            {/* Search & Category */}
                            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
                                <input
                                    type="text"
                                    placeholder="Cari menu..."
                                    value={menuSearch}
                                    onChange={(e) => setMenuSearch(e.target.value)}
                                    className="rounded-lg border border-input bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors outline-none sm:w-64"
                                />
                                <div className="flex gap-1.5 overflow-x-auto">
                                    {categories.map((cat) => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => setActiveCategory(cat)}
                                            className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                                                activeCategory === cat
                                                    ? 'bg-amber-500 text-white'
                                                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                                            }`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Menu Grid */}
                            <div className="grid gap-2 sm:grid-cols-2">
                                {filteredMenu.map((item) => {
                                    const qty = getCartQuantity(item.id);
                                    return (
                                        <div
                                            key={item.id}
                                            className={`flex items-center gap-3 rounded-lg border p-3 transition-all ${
                                                qty > 0
                                                    ? 'border-amber-500/30 bg-amber-500/5'
                                                    : 'border-sidebar-border/50 hover:border-sidebar-border dark:border-sidebar-border/50'
                                            }`}
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-14 w-14 rounded-lg object-cover"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                                                <p className="text-sm font-semibold text-amber-500">
                                                    {formatRupiah(item.price)}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                {qty > 0 ? (
                                                    <>
                                                        <button
                                                            type="button"
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-foreground hover:bg-destructive/20 hover:text-destructive transition-colors"
                                                        >
                                                            <Minus className="h-3.5 w-3.5" />
                                                        </button>
                                                        <span className="w-7 text-center text-sm font-semibold text-foreground">
                                                            {qty}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-500 text-white hover:bg-amber-600 transition-colors"
                                                        >
                                                            <Plus className="h-3.5 w-3.5" />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() => addToCart(item)}
                                                        className="flex h-8 items-center gap-1 rounded-lg bg-amber-500/10 px-3 text-xs font-medium text-amber-500 ring-1 ring-amber-500/20 transition-all hover:bg-amber-500 hover:text-white"
                                                    >
                                                        <Plus className="h-3.5 w-3.5" />
                                                        Tambah
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Right: Cart Summary */}
                    <div className="min-w-0 lg:sticky lg:top-4 lg:self-start">
                        <div className="rounded-xl border border-sidebar-border/70 bg-card dark:border-sidebar-border">
                            <div className="border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border">
                                <h3 className="font-semibold text-foreground">
                                    Ringkasan Pesanan
                                    {cart.length > 0 && (
                                        <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs text-white">
                                            {cart.length}
                                        </span>
                                    )}
                                </h3>
                            </div>

                            {cart.length === 0 ? (
                                <div className="px-5 py-12 text-center">
                                    <ShoppingBag className="mx-auto h-10 w-10 text-muted-foreground/30" />
                                    <p className="mt-3 text-sm text-muted-foreground">
                                        Belum ada item dipilih
                                    </p>
                                    <p className="text-xs text-muted-foreground/60">
                                        Pilih menu dari daftar di samping
                                    </p>
                                </div>
                            ) : (
                                <div className="p-5">
                                    <div className="space-y-3">
                                        {cart.map((item) => (
                                            <div
                                                key={item.menu_item_id}
                                                className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"
                                            >
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-foreground truncate">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {formatRupiah(item.price)} × {item.quantity}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-semibold text-foreground">
                                                        {formatRupiah(item.price * item.quantity)}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeFromCart(item.menu_item_id)}
                                                        className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:text-destructive transition-colors"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Total */}
                                    <div className="mt-4 flex items-center justify-between border-t border-sidebar-border/70 pt-4 dark:border-sidebar-border">
                                        <span className="text-sm font-medium text-muted-foreground">Total</span>
                                        <span className="text-xl font-bold text-amber-500">
                                            {formatRupiah(total)}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {/* Submit Button */}
                            <div className="border-t border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border">
                                {errors.items && (
                                    <p className="mb-2 text-xs text-red-400">{errors.items}</p>
                                )}
                                <button
                                    type="submit"
                                    disabled={processing || cart.length === 0 || !data.customer_name}
                                    className="w-full rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-500/25 transition-all hover:shadow-xl hover:shadow-amber-500/30 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Pesanan'}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}

CreateOrder.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Pesanan', href: '/seller/orders' },
        { title: 'Input Pesanan Baru', href: '/seller/orders/create' },
    ],
};
