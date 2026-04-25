<?php

use App\Http\Controllers\CatalogController;
use App\Http\Controllers\SellerOrderController;
use Illuminate\Support\Facades\Route;

// Public catalog page - customer view
Route::get('/', [CatalogController::class, 'index'])->name('home');

// Seller routes - require authentication
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [SellerOrderController::class, 'dashboard'])->name('dashboard');
    
    Route::prefix('seller')->name('seller.')->group(function () {
        Route::get('orders', [SellerOrderController::class, 'index'])->name('orders.index');
        Route::get('orders/create', [SellerOrderController::class, 'create'])->name('orders.create');
        Route::post('orders', [SellerOrderController::class, 'store'])->name('orders.store');
        Route::patch('orders/{orderId}/status', [SellerOrderController::class, 'updateStatus'])->name('orders.updateStatus');

        Route::resource('menu', App\Http\Controllers\MenuController::class)->except(['show']);
        Route::patch('menu/{menuItem}/toggle-availability', [App\Http\Controllers\MenuController::class, 'toggleAvailability'])->name('menu.toggle-availability');
    });
});

require __DIR__.'/settings.php';
