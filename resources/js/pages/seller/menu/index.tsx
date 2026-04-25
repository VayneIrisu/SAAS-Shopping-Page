import { Head, Link, router } from '@inertiajs/react';
import { BookOpen, Edit2, Plus, Trash2, LayoutGrid, ToggleLeft, ToggleRight } from 'lucide-react';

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

export default function MenuIndex({ menuItems }: Props) {
    function handleDelete(id: number) {
        if (confirm('Apakah Anda yakin ingin menghapus menu ini?')) {
            router.delete(`/seller/menu/${id}`);
        }
    }

    function toggleAvailability(id: number) {
        router.patch(`/seller/menu/${id}/toggle-availability`, {}, { preserveScroll: true });
    }

    return (
        <>
            <Head title="Katalog Menu" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Katalog Menu</h1>
                        <p className="text-sm text-muted-foreground">Kelola semua menu yang ditampilkan di halaman publik</p>
                    </div>
                    <Link
                        href="/seller/menu/create"
                        className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-600 self-start"
                    >
                        <Plus className="h-4 w-4" />
                        Tambah Menu
                    </Link>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {menuItems.map((item) => (
                        <div
                            key={item.id}
                            className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-card transition-all ${
                                !item.is_available ? 'opacity-70 grayscale-[30%]' : ''
                            }`}
                        >
                            <div className="relative h-48 w-full bg-secondary/30">
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-muted-foreground">
                                        <LayoutGrid className="h-10 w-10 opacity-20" />
                                    </div>
                                )}
                                {item.tag && (
                                    <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold text-white shadow-sm ${item.tag === 'Best Seller' ? 'bg-amber-500' : 'bg-green-500'}`}>
                                        {item.tag}
                                    </span>
                                )}
                                {!item.is_available && (
                                    <span className="absolute right-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                                        Sold Out
                                    </span>
                                )}
                            </div>
                            
                            <div className="p-4 flex-1 flex flex-col">
                                <div className="mb-1 text-xs font-medium text-amber-500">{item.category}</div>
                                <h3 className="mb-2 text-base font-semibold text-foreground line-clamp-1">{item.name}</h3>
                                <p className="mb-4 text-sm font-bold text-foreground">{formatRupiah(item.price)}</p>
                                <p className="mb-4 text-xs text-muted-foreground line-clamp-2 min-h-[32px]">{item.description}</p>
                                
                                <div className="mt-auto flex items-center justify-between border-t border-sidebar-border pt-4">
                                    <button
                                        onClick={() => toggleAvailability(item.id)}
                                        className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {item.is_available ? (
                                            <><ToggleRight className="h-5 w-5 text-green-500" /> Tersedia</>
                                        ) : (
                                            <><ToggleLeft className="h-5 w-5" /> Sold Out</>
                                        )}
                                    </button>
                                    <div className="flex gap-2">
                                        <Link
                                            href={`/seller/menu/${item.id}/edit`}
                                            className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary text-foreground hover:bg-amber-500/10 hover:text-amber-500 transition-colors"
                                        >
                                            <Edit2 className="h-4 w-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary text-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {menuItems.length === 0 && (
                        <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
                            <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground/30" />
                            <h3 className="text-lg font-semibold text-foreground">Belum ada menu</h3>
                            <p className="mb-4 text-sm text-muted-foreground">Katalog menu Anda masih kosong.</p>
                            <Link
                                href="/seller/menu/create"
                                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-600"
                            >
                                <Plus className="h-4 w-4" />
                                Tambah Menu Pertama
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

MenuIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Katalog Menu', href: '/seller/menu' },
    ],
};
