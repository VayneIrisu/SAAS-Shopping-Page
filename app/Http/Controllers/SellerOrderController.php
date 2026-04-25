<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class SellerOrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = session('orders', []);
        
        // Sort by created_at descending (newest first)
        usort($orders, function ($a, $b) {
            return strtotime($b['created_at']) - strtotime($a['created_at']);
        });

        return Inertia::render('seller/orders/index', [
            'orders' => $orders,
        ]);
    }

    public function create()
    {
        $menuItems = \App\Models\MenuItem::all()->toArray();
        
        // Only show available items
        $availableItems = array_values(array_filter($menuItems, fn($item) => $item['is_available']));

        return Inertia::render('seller/orders/create', [
            'menuItems' => $availableItems,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_phone' => 'nullable|string|max:20',
            'notes' => 'nullable|string|max:500',
            'items' => 'required|array|min:1',
            'items.*.menu_item_id' => 'required|integer',
            'items.*.name' => 'required|string',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price' => 'required|integer|min:0',
        ]);

        $totalPrice = 0;
        foreach ($validated['items'] as $item) {
            $totalPrice += $item['price'] * $item['quantity'];
        }

        $order = [
            'id' => time() . rand(100, 999),
            'customer_name' => $validated['customer_name'],
            'customer_phone' => $validated['customer_phone'] ?? null,
            'notes' => $validated['notes'] ?? null,
            'items' => $validated['items'],
            'total_price' => $totalPrice,
            'status' => 'pending',
            'created_at' => now()->format('Y-m-d H:i:s'),
        ];

        $orders = session('orders', []);
        $orders[] = $order;
        session(['orders' => $orders]);

        return redirect()->route('seller.orders.index')->with('success', 'Pesanan berhasil ditambahkan!');
    }

    public function updateStatus(Request $request, string $orderId)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,processing,completed,cancelled',
        ]);

        $orders = session('orders', []);
        
        foreach ($orders as $key => $order) {
            if ($order['id'] === $orderId) {
                $orders[$key]['status'] = $validated['status'];
                break;
            }
        }

        session(['orders' => $orders]);

        return back()->with('success', 'Status pesanan berhasil diperbarui!');
    }

    public function dashboard()
    {
        $orders = session('orders', []);
        $today = now()->format('Y-m-d');
        
        $todayOrders = array_filter($orders, function ($order) use ($today) {
            return str_starts_with($order['created_at'], $today);
        });

        $totalRevenue = array_sum(array_map(function ($order) {
            return $order['status'] !== 'cancelled' ? $order['total_price'] : 0;
        }, $orders));

        $todayRevenue = array_sum(array_map(function ($order) use ($today) {
            return str_starts_with($order['created_at'], $today) && $order['status'] !== 'cancelled' 
                ? $order['total_price'] : 0;
        }, $todayOrders));

        $pendingOrders = count(array_filter($orders, fn($o) => $o['status'] === 'pending'));
        $completedOrders = count(array_filter($orders, fn($o) => $o['status'] === 'completed'));

        $menuItems = \App\Models\MenuItem::all()->toArray();

        return Inertia::render('dashboard', [
            'stats' => [
                'totalOrders' => count($orders),
                'todayOrders' => count($todayOrders),
                'totalRevenue' => $totalRevenue,
                'todayRevenue' => $todayRevenue,
                'pendingOrders' => $pendingOrders,
                'completedOrders' => $completedOrders,
            ],
            'recentOrders' => array_slice(array_reverse($orders), 0, 5),
            'menuItems' => $menuItems,
        ]);
    }
}
