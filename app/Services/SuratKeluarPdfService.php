<?php

namespace App\Services;

use App\Models\SuratKeluar;
use Illuminate\Support\Facades\Storage;
use setasign\Fpdi\Fpdi;
use Exception;

class SuratKeluarPdfService
{


    /**
     * Generate PDF untuk metode upload (Stamping PDF upload sesuai koordinat stamp_positions).
     */
    public function generateUploadFinalPdf(SuratKeluar $surat): string
    {
        $uploadPath = storage_path('app/public/' . $surat->file_surat_upload);

        if (!file_exists($uploadPath)) {
            throw new Exception("File surat upload tidak ditemukan di path: " . $uploadPath);
        }

        // Validasi tipe file
        if (strtolower(pathinfo($uploadPath, PATHINFO_EXTENSION)) !== 'pdf') {
            throw new Exception("File yang diunggah harus berformat PDF.");
        }

        if (mime_content_type($uploadPath) !== 'application/pdf') {
            throw new Exception("File yang diunggah harus berformat PDF.");
        }

        if (empty($surat->stamp_positions)) {
            throw new Exception("Posisi stamp belum diatur. Silakan atur posisi terlebih dahulu sebelum diajukan/disetujui.");
        }

        $positions = $surat->stamp_positions;

        // Generate QR code temp file
        $qrContent = "SimSurat | No: {$surat->no_surat_resmi} | Kode TTE: {$surat->tte_code}";
        $tempQrFile = tempnam(sys_get_temp_dir(), 'qr_') . '.png';
        try {
            $options = new \chillerlan\QRCode\QROptions([
                'outputInterface' => \chillerlan\QRCode\Output\QRGdImagePNG::class,
                'outputBase64' => false,
                'scale' => 5,
            ]);
            $qr = new \chillerlan\QRCode\QRCode($options);
            $qrData = $qr->render($qrContent);
            file_put_contents($tempQrFile, $qrData);
        } catch (Exception $e) {
            throw new Exception("Gagal membuat QR Code: " . $e->getMessage());
        }

        try {
            $pdf = new Fpdi();
            $pageCount = $pdf->setSourceFile($uploadPath);

            for ($i = 1; $i <= $pageCount; $i++) {
                $tpl = $pdf->importPage($i);
                $size = $pdf->getTemplateSize($tpl);
                $pdf->addPage($size['orientation'], [$size['width'], $size['height']]);
                $pdf->useTemplate($tpl);

                // Width and Height in mm of the page
                $width = $size['width'];
                $height = $size['height'];

                // 1. Stamp Nomor - Dihapus karena nomor dimasukkan secara eksternal

                // 2. Stamp TTE Box
                if (isset($positions['tte']) && (int)$positions['tte']['page'] === $i) {
                    $pos = $positions['tte'];
                    $x = ($pos['x_percent'] / 100) * $width;
                    $y = ($pos['y_percent'] / 100) * $height;
                    $w = ($pos['width_percent'] / 100) * $width;
                    $h = ($pos['height_percent'] / 100) * $height;

                    // Draw border box
                    $pdf->SetDrawColor(0, 0, 0);
                    $pdf->Rect($x, $y, $w, $h);

                    // Logo Image
                    $logoPath = public_path('images/karawang.png');
                    if (file_exists($logoPath)) {
                        $padding = 2;
                        // Tinggi logo menyesuaikan tinggi kotak dikurangi padding
                        $logoH = $h - ($padding * 2);
                        // Maksimal tinggi logo 20mm agar tidak terlalu besar
                        if ($logoH > 20) $logoH = 20; 
                        
                        $pdf->Image($logoPath, $x + $padding, $y + $padding, 0, $logoH, 'PNG');
                        
                        // Perkiraan lebar logo (aspect ratio ~0.75 - 0.8)
                        $logoW = $logoH * 0.8;
                        $textXOffset = $logoW + ($padding * 3);
                    } else {
                        $textXOffset = 2;
                    }

                    // Add TTE Text inside the box
                    $pdf->SetFont('Helvetica', '', 7);
                    $pdf->SetTextColor(0, 0, 0);
                    
                    $pimpinanName = $surat->pimpinan ? $surat->pimpinan->name : 'Drs. H. WAWAN SETIAWAN NK., M.M.';
                    $pimpinanPangkat = 'Pembina Utama Muda';
                    
                    // Teks atas
                    $pdf->SetXY($x + $textXOffset, $y + 2);
                    $pdf->MultiCell($w - $textXOffset - 2, 3, "Ditandatangani secara elektronik oleh:", 0, 'L');
                    
                    // Teks bawah (Nama dan Jabatan) diletakkan relatif terhadap bawah kotak
                    $nameY = $y + $h - 9; // 9mm dari bawah kotak
                    
                    $pdf->SetXY($x + $textXOffset, $nameY);
                    $pdf->SetFont('Helvetica', 'B', 8);
                    $pdf->Cell($w - $textXOffset - 2, 3, $pimpinanName, 0, 1, 'L');
                    
                    $pdf->SetXY($x + $textXOffset, $nameY + 4);
                    $pdf->SetFont('Helvetica', '', 7);
                    $pdf->Cell($w - $textXOffset - 2, 3, $pimpinanPangkat, 0, 1, 'L');
                }

                // 3. Stamp QR Code Fixed Footer
                if (isset($positions['tte']) && (int)$positions['tte']['page'] === $i) {
                    // Nonaktifkan AutoPageBreak sementara agar teks tidak melompat ke halaman baru
                    $pdf->SetAutoPageBreak(false);

                    $qrSize = 10; // 1x1 cm
                    $qrX = 15; // 15mm dari kiri
                    $qrY = $height - $qrSize - 10; // 10mm margin bawah (di bawah margin A4 standar)
                    
                    $pdf->Image($tempQrFile, $qrX, $qrY, $qrSize, $qrSize, 'PNG');
                    
                    $pdf->SetFont('Helvetica', '', 6);
                    $pdf->SetTextColor(50, 50, 50);
                    $textX = $qrX + $qrSize + 2;
                    $textY = $qrY; // Sejajar dengan atas QR
                    $textW = $width - $textX - 10;
                    
                    $text1 = "- UU ITE No 11 Tahun 2008 Pasal 5 ayat 1 : 'Informasi Elektronik dan/atau Dokumen Elektronik dan/atau hasil cetaknya merupakan alat bukti hukum yang sah.'";
                    $text2 = "- Dokumen ini ditandatangani secara elektronik menggunakan sertifikat elektronik yang diterbitkan BSrE.";
                    $text3 = "- Dokumen ini dapat dibuktikan keasliannya dengan memindai QR Code";
                    
                    $pdf->SetXY($textX, $textY);
                    $pdf->MultiCell($textW, 3, $text1, 0, 'L');
                    
                    $pdf->SetXY($textX, $pdf->GetY());
                    $pdf->MultiCell($textW, 3, $text2, 0, 'L');
                    
                    $pdf->SetXY($textX, $pdf->GetY());
                    $pdf->MultiCell($textW, 3, $text3, 0, 'L');

                    // Kembalikan pengaturan AutoPageBreak jika masih ada loop
                    $pdf->SetAutoPageBreak(true, 15);
                }
            }

            $finalName = 'surat_keluar/final/upload_' . $surat->id . '_' . time() . '.pdf';
            $finalPath = storage_path('app/public/' . $finalName);

            // Pastikan folder tujuan ada
            $dir = dirname($finalPath);
            if (!is_dir($dir)) {
                mkdir($dir, 0755, true);
            }

            $pdf->Output('F', $finalPath);
        } finally {
            if (file_exists($tempQrFile)) {
                unlink($tempQrFile);
            }
        }

        return $finalName;
    }
}
