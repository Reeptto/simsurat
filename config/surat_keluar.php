<?php

return [

    'stamping' => [
        // 1. Official Number Placement (Halaman 1)
        'nomor' => [
            'page' => 1,
            'x'    => 45, 
            'y'    => 51.5,
            'font' => 'Arial',
            'size' => 11,
        ],

        // 2. TTE Block Placement (Halaman Terakhir)
        'tte' => [
            'page' => 'last',
            
            // Tanggal & Jabatan (Di sisi Kanan)
            'date_x' => 125,
            'date_y' => 195, // Naikkan sedikit agar tidak mepet bawah
            
            'title_x' => 125,
            'title_y' => 201,
            'title_width' => 75,
            
            // Kotak TTE (Di sisi Kanan)
            'box_x' => 125,
            'box_y' => 213, // Sesuaikan jarak dengan title
            'box_width' => 75,
            'box_height' => 32, // Tambah tinggi box untuk nama user + jabatan
            
            // Separator Line (Hampir selebar halaman)
            'line_y' => 250,
            
            // QR Code (Di sisi Kiri - Rata Kiri)
            'qr_x' => 20,
            'qr_y' => 255,
            'qr_size' => 25,
            
            // Teks Validasi (Samping QR Code)
            'footer_text_x' => 50,
            'footer_text_y' => 256,
            'footer_text_width' => 140,
        ],
    ],

    // Fixed Title for PDF View (Outside Box)
    'fixed_title' => "KEPALA DINAS PENDIDIKAN DAN\nKEBUDAYAAN KABUPATEN KARAWANG",
    
    // Fixed Department for Inside Box
    'fixed_dept_only' => "KEPALA DINAS PENDIDIKAN DAN KEBUDAYAAN\nKABUPATEN KARAWANG",
];
