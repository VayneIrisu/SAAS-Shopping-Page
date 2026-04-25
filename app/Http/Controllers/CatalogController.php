<?php

namespace App\Http\Controllers;

use App\Models\MenuItem;
use Inertia\Inertia;

class CatalogController extends Controller
{
    public function index()
    {
        $menuItems = MenuItem::orderByRaw("CASE WHEN tag = 'Best Seller' THEN 0 ELSE 1 END")
            ->orderBy('category')
            ->orderBy('name')
            ->get()
            ->toArray();

        return Inertia::render('welcome', [
            'menuItems' => $menuItems,
            'categories' => ['Semua', 'Makanan', 'Minuman', 'Snack', 'Dessert'],
            'whatsapp' => '082134223445',
            'storeName' => 'Warung Nusantara',
        ]);
    }
}
