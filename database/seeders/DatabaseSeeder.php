<?php

namespace Database\Seeders;

use App\Models\MenuItem;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Penjual Warung',
            'email' => 'penjual@demo.com',
            'password' => bcrypt('password'),
        ]);

        $menuItems = [
            ['name' => 'Nasi Goreng Spesial', 'description' => 'Nasi goreng dengan telur, udang, dan sayuran segar. Bumbu rahasia khas Nusantara.', 'price' => 25000, 'category' => 'Makanan', 'tag' => 'Best Seller', 'is_available' => true, 'image' => '/images/menu/nasi_goreng.png'],
            ['name' => 'Sate Ayam Madura', 'description' => 'Sate ayam dengan bumbu kacang khas Madura, disajikan dengan lontong.', 'price' => 30000, 'category' => 'Makanan', 'tag' => null, 'is_available' => true, 'image' => '/images/menu/sate_ayam.png'],
            ['name' => 'Rendang Sapi', 'description' => 'Rendang daging sapi empuk dengan rempah kelapa yang kaya rasa.', 'price' => 35000, 'category' => 'Makanan', 'tag' => null, 'is_available' => true, 'image' => '/images/menu/rendang_sapi.png'],
            ['name' => 'Mie Goreng Jawa', 'description' => 'Mie goreng dengan bumbu kecap manis, telur, dan sayuran.', 'price' => 22000, 'category' => 'Makanan', 'tag' => null, 'is_available' => true, 'image' => '/images/menu/mie_goreng.png'],
            ['name' => 'Ayam Bakar Kecap', 'description' => 'Ayam bakar dengan olesan kecap manis dan sambal terasi.', 'price' => 28000, 'category' => 'Makanan', 'tag' => 'New', 'is_available' => false, 'image' => '/images/menu/ayam_bakar.png'],

            ['name' => 'Es Teh Manis', 'description' => 'Teh manis segar dengan es batu, pelepas dahaga terbaik.', 'price' => 5000, 'category' => 'Minuman', 'tag' => 'Best Seller', 'is_available' => true, 'image' => '/images/menu/es_teh_manis.png'],
            ['name' => 'Es Jeruk Segar', 'description' => 'Perasan jeruk segar dengan es batu dan sedikit gula.', 'price' => 8000, 'category' => 'Minuman', 'tag' => null, 'is_available' => true, 'image' => '/images/menu/es_jeruk.png'],
            ['name' => 'Kopi Susu Gula Aren', 'description' => 'Kopi robusta pilihan dengan susu segar dan gula aren asli.', 'price' => 15000, 'category' => 'Minuman', 'tag' => 'New', 'is_available' => true, 'image' => '/images/menu/kopi_susu.png'],
            ['name' => 'Jus Alpukat', 'description' => 'Jus alpukat kental dengan susu cokelat dan es krim.', 'price' => 12000, 'category' => 'Minuman', 'tag' => null, 'is_available' => true, 'image' => '/images/menu/jus_alpukat.png'],

            ['name' => 'Pisang Goreng Crispy', 'description' => 'Pisang goreng renyah dengan topping cokelat dan keju.', 'price' => 10000, 'category' => 'Snack', 'tag' => 'Best Seller', 'is_available' => true, 'image' => '/images/menu/pisang_goreng.png'],
            ['name' => 'Risoles Mayo', 'description' => 'Risoles crispy isi ragout ayam dan mayonaise.', 'price' => 8000, 'category' => 'Snack', 'tag' => null, 'is_available' => true, 'image' => '/images/menu/risoles.png'],
            ['name' => 'Tahu Crispy', 'description' => 'Tahu goreng renyah dengan bumbu gurih dan sambal kecap.', 'price' => 7000, 'category' => 'Snack', 'tag' => null, 'is_available' => true, 'image' => '/images/menu/tahu_crispy.png'],
            ['name' => 'Cireng Isi', 'description' => 'Cireng goreng isi ayam pedas, crispy di luar lembut di dalam.', 'price' => 10000, 'category' => 'Snack', 'tag' => null, 'is_available' => false, 'image' => '/images/menu/cireng.png'],

            ['name' => 'Puding Cokelat', 'description' => 'Puding cokelat lembut dengan saus karamel premium.', 'price' => 12000, 'category' => 'Dessert', 'tag' => 'Best Seller', 'is_available' => true, 'image' => '/images/menu/puding_cokelat.png'],
            ['name' => 'Es Cendol', 'description' => 'Cendol segar dengan santan, gula merah, dan es serut.', 'price' => 10000, 'category' => 'Dessert', 'tag' => null, 'is_available' => true, 'image' => '/images/menu/es_cendol.png'],
            ['name' => 'Klepon', 'description' => 'Bola ketan isi gula merah dengan taburan kelapa parut.', 'price' => 8000, 'category' => 'Dessert', 'tag' => null, 'is_available' => true, 'image' => '/images/menu/klepon.png'],
        ];

        foreach ($menuItems as $item) {
            MenuItem::create($item);
        }
    }
}
