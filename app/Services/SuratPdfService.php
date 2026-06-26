<?php

namespace App\Services;

use App\Models\SuratKeluar;
use Illuminate\Support\Facades\Storage;
use setasign\Fpdi\Fpdi;
use Exception;

class SuratPdfService
{
    /**
     * Generate PDF untuk metode form (tetap menggunakan flow lama).
     */
    public function generateFormPdf(SuratKeluar $surat): string
    {
        // Implementasi lama (diasumsikan sudah ada di service existing)
        // ...
        return 'surat_keluar/final/form_' . $surat->id . '.pdf';
    }

    /**
     * Generate PDF untuk metode upload (Merge PDF upload + Halaman Validasi).
     */
    public function generateUploadFinalPdf(SuratKeluar $surat): string
    {
        $uploadPath = storage_path('app/public/' . $surat->file_surat_upload);
        
        if (!file_exists($uploadPath)) {
            throw new Exception("File surat tidak ditemukan.");
        }

        // 1. Generate Halaman Validasi (menggunakan dompdf atau FPDF)
        // Disini kita generate sementara ke temporary
        $validasiPath = storage_path('app/temp_validasi_' . $surat->id . '.pdf');
        $html = view('pdf.surat-keluar-validasi-upload', ['surat' => $surat])->render();
        
        $dompdf = new \Barryvdh\DomPDF\Facade\Pdf();
        \Barryvdh\DomPDF\Facade\Pdf::loadHtml($html)->save($validasiPath);

        // 2. Merge PDF menggunakan FPDI
        $pdf = new Fpdi();
        
        // Import PDF Upload
        $pageCount = $pdf->setSourceFile($uploadPath);
        for ($i = 1; $i <= $pageCount; $i++) {
            $tpl = $pdf->importPage($i);
            $pdf->addPage();
            $pdf->useTemplate($tpl);
        }

        // Import Halaman Validasi
        $pageCountValidasi = $pdf->setSourceFile($validasiPath);
        for ($i = 1; $i <= $pageCountValidasi; $i++) {
            $tpl = $pdf->importPage($i);
            $pdf->addPage();
            $pdf->useTemplate($tpl);
        }

        $finalName = 'surat_keluar/final/upload_' . $surat->id . '_' . time() . '.pdf';
        $pdf->Output('F', storage_path('app/public/' . $finalName));

        // Cleanup
        unlink($validasiPath);

        return $finalName;
    }
}
