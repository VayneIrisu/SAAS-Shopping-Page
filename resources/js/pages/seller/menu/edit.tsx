import { Head, useForm, Link } from '@inertiajs/react';
import { ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { useRef, useState } from 'react';

type MenuItem = {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    tag: string | null;
    is_available: boolean;
    image: string | null;
};

type Props = {
    menuItem: MenuItem;
    categories: string[];
};

export default function EditMenu({ menuItem, categories }: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(menuItem.image);

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: menuItem.name || '',
        category: menuItem.category || categories[0],
        description: menuItem.description || '',
        price: menuItem.price?.toString() || '',
        tag: menuItem.tag || '',
        is_available: menuItem.is_available,
        image: null as File | null,
    });

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            setData('image', file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post(`/seller/menu/${menuItem.id}`);
    }

    return (
        <>
            <Head title={`Edit Menu: ${menuItem.name}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6 max-w-3xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link
                        href="/seller/menu"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-sidebar-border/70 text-muted-foreground transition-colors hover:text-foreground dark:border-sidebar-border"
                    >
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Edit Menu</h1>
                        <p className="text-sm text-muted-foreground">Perbarui informasi menu katalog</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border border-sidebar-border/70 bg-card p-5 sm:p-8 dark:border-sidebar-border">
                    <div className="grid gap-6 sm:grid-cols-2">
                        {/* Name */}
                        <div className="sm:col-span-2">
                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                Nama Menu <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Contoh: Nasi Goreng Spesial"
                                required
                                className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors outline-none"
                            />
                            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                        </div>

                        {/* Category */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                Kategori <span className="text-red-400">*</span>
                            </label>
                            <select
                                value={data.category}
                                onChange={(e) => setData('category', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors outline-none"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                            {errors.category && <p className="mt-1 text-xs text-red-400">{errors.category}</p>}
                        </div>

                        {/* Price */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                Harga (Rp) <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="number"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
                                placeholder="Contoh: 25000"
                                required
                                min="0"
                                className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors outline-none"
                            />
                            {errors.price && <p className="mt-1 text-xs text-red-400">{errors.price}</p>}
                        </div>

                        {/* Tag */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                Label Penanda
                            </label>
                            <select
                                value={data.tag}
                                onChange={(e) => setData('tag', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors outline-none"
                            >
                                <option value="">Tidak ada label</option>
                                <option value="Best Seller">Best Seller (Tampil paling atas)</option>
                                <option value="New">New (Menu Baru)</option>
                            </select>
                            {errors.tag && <p className="mt-1 text-xs text-red-400">{errors.tag}</p>}
                        </div>

                        {/* Availability */}
                        <div className="flex items-center gap-3 mt-8">
                            <label className="relative inline-flex cursor-pointer items-center">
                                <input
                                    type="checkbox"
                                    className="peer sr-only"
                                    checked={data.is_available}
                                    onChange={(e) => setData('is_available', e.target.checked)}
                                />
                                <div className="peer h-6 w-11 rounded-full bg-secondary after:absolute after:left-[2px] after:top-0.5 after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-amber-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:ring-2 peer-focus:ring-amber-500/50"></div>
                            </label>
                            <span className="text-sm font-medium text-foreground">Menu Tersedia</span>
                        </div>

                        {/* Description */}
                        <div className="sm:col-span-2">
                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                Keterangan Singkat
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Deskripsi menu, bahan, atau rasa..."
                                rows={3}
                                className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors outline-none resize-none"
                            />
                            {errors.description && <p className="mt-1 text-xs text-red-400">{errors.description}</p>}
                        </div>

                        {/* Image */}
                        <div className="sm:col-span-2">
                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                Gambar Menu (Opsional)
                            </label>
                            <div 
                                className="mt-2 flex justify-center rounded-xl border border-dashed border-input px-6 py-10 hover:bg-secondary/50 transition-colors cursor-pointer"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <div className="text-center">
                                    {previewUrl ? (
                                        <img src={previewUrl} alt="Preview" className="mx-auto h-32 w-32 rounded-lg object-cover mb-4" />
                                    ) : (
                                        <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" aria-hidden="true" />
                                    )}
                                    <div className="mt-4 flex text-sm leading-6 text-muted-foreground justify-center">
                                        <span className="relative cursor-pointer rounded-md font-semibold text-amber-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-amber-500 focus-within:ring-offset-2 hover:text-amber-600">
                                            <span>Upload gambar baru</span>
                                            <input
                                                id="image"
                                                name="image"
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleImageChange}
                                                accept="image/jpeg, image/png, image/webp"
                                                className="sr-only"
                                            />
                                        </span>
                                        <p className="pl-1">untuk mengganti</p>
                                    </div>
                                    <p className="text-xs leading-5 text-muted-foreground/70">Biarkan kosong jika tidak ingin mengubah</p>
                                </div>
                            </div>
                            {errors.image && <p className="mt-1 text-xs text-red-400">{errors.image}</p>}
                        </div>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-sidebar-border/70 mt-6 md:mt-8">
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}

EditMenu.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Katalog Menu', href: '/seller/menu' },
        { title: 'Edit Menu', href: '#' },
    ],
};
