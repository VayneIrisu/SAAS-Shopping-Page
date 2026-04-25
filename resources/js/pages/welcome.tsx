import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { login } from '@/routes';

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
    categories: string[];
    whatsapp: string;
    storeName: string;
};

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

function WhatsAppIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

function StarIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
    );
}

function FireIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
            <path d="M12 23c-3.866 0-7-3.134-7-7 0-2.692 1.178-4.09 2.27-5.4.392-.47.782-.94 1.13-1.5.349-.56.6-1.15.6-1.85 0-.268.134-.51.355-.66a.756.756 0 01.747-.054c.254.12 1.57.83 2.898 2.36.43.497.82 1.04 1.17 1.63.34-.59.73-1.13 1.16-1.63 1.33-1.53 2.64-2.24 2.9-2.36a.756.756 0 01.747.054c.22.15.355.392.355.66 0 .7.25 1.29.6 1.85.348.56.738 1.03 1.13 1.5C22.822 11.91 24 13.308 24 16c0 3.866-3.134 7-7 7h-5z" />
        </svg>
    );
}

export default function Welcome({ menuItems, categories, whatsapp, storeName }: Props) {
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredItems = menuItems.filter((item) => {
        const matchesCategory = activeCategory === 'Semua' || item.category === activeCategory;
        const matchesSearch =
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const whatsappLink = `https://wa.me/62${whatsapp.replace(/^0/, '')}?text=${encodeURIComponent('Halo, saya ingin memesan dari ' + storeName)}`;

    return (
        <>
            <Head title={`${storeName} - Menu & Katalog`}>
                <meta name="description" content={`Lihat menu dan katalog makanan dari ${storeName}. Pesan langsung via WhatsApp!`} />
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=outfit:300,400,500,600,700,800&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="catalog-page min-h-screen bg-[#0a0a0f]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {/* Ambient Background */}
                <div className="pointer-events-none fixed inset-0 z-0">
                    <div className="absolute left-1/4 top-0 h-[600px] w-[600px] rounded-full bg-amber-500/5 blur-[150px]" />
                    <div className="absolute right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-orange-600/5 blur-[120px]" />
                    <div className="absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-red-900/5 blur-[100px]" />
                </div>

                {/* Navigation */}
                <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-lg font-bold text-white shadow-lg shadow-amber-500/20">
                                W
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-white">{storeName}</h1>
                                <p className="text-[11px] text-amber-400/70 tracking-widest uppercase">Cita Rasa Nusantara</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 ring-1 ring-emerald-500/20 transition-all duration-300 hover:bg-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/10"
                            >
                                <WhatsAppIcon />
                                <span className="hidden sm:inline">Pesan via WA</span>
                            </a>
                            <Link
                                href={login()}
                                className="rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-white/60 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/10 hover:text-white"
                            >
                                Login Penjual
                            </Link>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <header className="relative z-10 overflow-hidden">
                    <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 sm:pt-24 text-center">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400 ring-1 ring-amber-500/20">
                            <FireIcon />
                            <span>Menu Terlengkap & Terlezat</span>
                        </div>
                        <h2 className="mb-4 text-4xl font-extrabold leading-tight text-white sm:text-6xl">
                            Nikmati Kelezatan
                            <br />
                            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                                Cita Rasa Nusantara
                            </span>
                        </h2>
                        <p className="mx-auto max-w-xl text-base text-white/50 sm:text-lg">
                            Dari dapur kami untuk meja Anda. Pilih menu favorit dan pesan langsung via WhatsApp!
                        </p>
                    </div>
                </header>

                {/* Search & Filter */}
                <div className="sticky top-[73px] z-40 border-b border-white/5 bg-[#0a0a0f]/90 backdrop-blur-xl">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            {/* Category Tabs */}
                            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                                            activeCategory === cat
                                                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25'
                                                : 'bg-white/5 text-white/50 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                            {/* Search */}
                            <div className="relative">
                                <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Cari menu..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full rounded-full bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder-white/30 ring-1 ring-white/10 outline-none transition-all focus:ring-amber-500/50 sm:w-64"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Menu Grid */}
                <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6">
                    {filteredItems.length === 0 ? (
                        <div className="py-20 text-center">
                            <p className="text-lg text-white/40">Tidak ada menu ditemukan</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {filteredItems.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-sm transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-amber-500/5 ${
                                        !item.is_available ? 'opacity-60' : ''
                                    }`}
                                    style={{
                                        animationDelay: `${index * 60}ms`,
                                        animation: 'fadeInUp 0.6s ease-out forwards',
                                    }}
                                >
                                    {/* Image */}
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-60" />

                                        {/* Tags */}
                                        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
                                            {item.tag === 'Best Seller' && (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg shadow-amber-500/30">
                                                    <StarIcon />
                                                    Best Seller
                                                </span>
                                            )}
                                            {item.tag === 'New' && (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg shadow-emerald-500/30">
                                                    Baru
                                                </span>
                                            )}
                                        </div>

                                        {/* Sold Out Overlay */}
                                        {!item.is_available && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                                                <span className="rounded-full bg-red-500/90 px-6 py-2 text-sm font-bold uppercase tracking-widest text-white">
                                                    Sold Out
                                                </span>
                                            </div>
                                        )}

                                        {/* Category */}
                                        <div className="absolute right-3 top-3">
                                            <span className="rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-medium text-white/70 backdrop-blur-sm ring-1 ring-white/10">
                                                {item.category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-4">
                                        <h3 className="mb-1 text-base font-semibold text-white group-hover:text-amber-400 transition-colors duration-300">
                                            {item.name}
                                        </h3>
                                        <p className="mb-3 text-sm leading-relaxed text-white/40 line-clamp-2">
                                            {item.description}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-lg font-bold text-amber-400">
                                                {formatRupiah(item.price)}
                                            </span>
                                            {item.is_available && (
                                                <a
                                                    href={`https://wa.me/62${whatsapp.replace(/^0/, '')}?text=${encodeURIComponent(`Halo, saya ingin pesan ${item.name} (${formatRupiah(item.price)}) dari ${storeName}`)}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/20 transition-all duration-300 hover:bg-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/10"
                                                >
                                                    <WhatsAppIcon />
                                                    Pesan
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </main>

                {/* Footer */}
                <footer className="relative z-10 border-t border-white/5 bg-[#0a0a0f]">
                    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
                        <div className="grid gap-8 sm:grid-cols-3">
                            <div>
                                <div className="mb-3 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-lg font-bold text-white">
                                        W
                                    </div>
                                    <span className="text-lg font-bold text-white">{storeName}</span>
                                </div>
                                <p className="text-sm text-white/40 leading-relaxed">
                                    Menyajikan masakan autentik Nusantara dengan bahan-bahan segar dan bumbu pilihan.
                                </p>
                            </div>
                            <div>
                                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">Kategori Menu</h4>
                                <ul className="space-y-2">
                                    {categories.filter(c => c !== 'Semua').map((cat) => (
                                        <li key={cat}>
                                            <button 
                                                onClick={() => { setActiveCategory(cat); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                                className="text-sm text-white/40 hover:text-amber-400 transition-colors"
                                            >
                                                {cat}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">Hubungi Kami</h4>
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                                >
                                    <WhatsAppIcon />
                                    {whatsapp}
                                </a>
                            </div>
                        </div>
                        <div className="mt-8 border-t border-white/5 pt-6 text-center">
                            <p className="text-xs text-white/20">
                                &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
                            </p>
                        </div>
                    </div>
                </footer>

                {/* Floating WhatsApp Button */}
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-2xl shadow-emerald-500/30 transition-all duration-300 hover:scale-110 hover:shadow-emerald-500/50 sm:bottom-8 sm:right-8"
                    title="Chat via WhatsApp"
                >
                    <WhatsAppIcon />
                </a>
            </div>

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .catalog-page * {
                    scrollbar-width: thin;
                    scrollbar-color: rgba(245, 158, 11, 0.3) transparent;
                }
            `}</style>
        </>
    );
}
