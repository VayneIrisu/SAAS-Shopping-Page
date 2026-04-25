<?php

namespace App\Http\Controllers;

use App\Models\MenuItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class MenuController extends Controller
{
    public function index()
    {
        $menuItems = MenuItem::orderBy('category')
            ->orderByRaw("CASE WHEN tag = 'Best Seller' THEN 0 ELSE 1 END")
            ->orderBy('name')
            ->get();

        return Inertia::render('seller/menu/index', [
            'menuItems' => $menuItems,
        ]);
    }

    public function create()
    {
        return Inertia::render('seller/menu/create', [
            'categories' => ['Makanan', 'Minuman', 'Snack', 'Dessert'],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|in:Makanan,Minuman,Snack,Dessert',
            'description' => 'nullable|string|max:500',
            'price' => 'required|integer|min:0',
            'tag' => 'nullable|string|in:Best Seller,New',
            'is_available' => 'boolean',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        // Handle image upload
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('images/menu'), $filename);
            $validated['image'] = '/images/menu/' . $filename;
        }

        $validated['is_available'] = $request->boolean('is_available', true);

        MenuItem::create($validated);

        return redirect()->route('seller.menu.index')->with('success', 'Menu berhasil ditambahkan!');
    }

    public function edit(MenuItem $menuItem)
    {
        return Inertia::render('seller/menu/edit', [
            'menuItem' => $menuItem,
            'categories' => ['Makanan', 'Minuman', 'Snack', 'Dessert'],
        ]);
    }

    public function update(Request $request, MenuItem $menuItem)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|in:Makanan,Minuman,Snack,Dessert',
            'description' => 'nullable|string|max:500',
            'price' => 'required|integer|min:0',
            'tag' => 'nullable|string|in:Best Seller,New',
            'is_available' => 'boolean',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('images/menu'), $filename);
            $validated['image'] = '/images/menu/' . $filename;
        } else {
            unset($validated['image']);
        }

        $validated['is_available'] = $request->boolean('is_available', true);

        $menuItem->update($validated);

        return redirect()->route('seller.menu.index')->with('success', 'Menu berhasil diperbarui!');
    }

    public function destroy(MenuItem $menuItem)
    {
        $menuItem->delete();

        return redirect()->route('seller.menu.index')->with('success', 'Menu berhasil dihapus!');
    }

    public function toggleAvailability(MenuItem $menuItem)
    {
        $menuItem->update(['is_available' => !$menuItem->is_available]);

        return back()->with('success', $menuItem->is_available ? 'Menu tersedia kembali!' : 'Menu di-sold out!');
    }
}
