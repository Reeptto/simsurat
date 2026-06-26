<?php

namespace App\Services;

use App\Models\SuratKeluar;
use setasign\Fpdi\Fpdi;
use chillerlan\QRCode\QRCode;
use chillerlan\QRCode\QROptions;
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;

class SuratStampingService
{
    public function stamp(SuratKeluar $surat)
    {
        // Load with pimpinan for dynamic name
        $surat->load('pimpinan', 'bidang', 'klasifikasi');

        $sourcePath = storage_path('app/public/' . $surat->file_draft);
        if (!file_exists($sourcePath)) {
            throw new \Exception('File draft tidak ditemukan.');
        }

        $pdf = new Fpdi();
        $pageCount = $pdf->setSourceFile($sourcePath);
        $config = config('surat_keluar');
        $stamping = $config['stamping'];

        for ($pageNo = 1; $pageNo <= $pageCount; $pageNo++) {
            $templateId = $pdf->importPage($pageNo);
            $size = $pdf->getTemplateSize($templateId);

            $pdf->AddPage($size['orientation'], [$size['width'], $size['height']]);
            $pdf->useTemplate($templateId);

            if ($pageNo == $stamping['nomor']['page']) {
                $pdf->SetFont($stamping['nomor']['font'], '', $stamping['nomor']['size']);
                $pdf->SetXY($stamping['nomor']['x'], $stamping['nomor']['y']);
                $pdf->Cell(0, 0, $surat->no_surat_resmi);
            }

            $targetTtePage = $stamping['tte']['page'] === 'last' ? $pageCount : $stamping['tte']['page'];
            if ($pageNo == $targetTtePage) {
                $this->drawOfficialTteBlock($pdf, $surat, $config);
            }
        }

        $finalPath = 'surat_keluar/final/FINAL-' . time() . '-' . basename($surat->file_draft);
        Storage::disk('public')->put($finalPath, $pdf->Output('S'));

        return $finalPath;
    }

    private function drawOfficialTteBlock($pdf, $surat, $config)
    {
        $conf = $config['stamping']['tte'];
        
        // --- A. BAGIAN TANDA TANGAN (SISI KANAN) ---
        
        // Date
        $pdf->SetFont('Arial', '', 11);
        $pdf->SetXY($conf['date_x'], $conf['date_y']);
        $date = Carbon::parse($surat->approved_pimpinan_at)->translatedFormat('d F Y');
        $pdf->Cell(0, 0, 'Karawang, ' . $date, 0, 0, 'L');

        // Official Title (Bold, Uppercase)
        $pdf->SetFont('Arial', 'B', 11);
        $pdf->SetXY($conf['title_x'], $conf['title_y']);
        $pdf->MultiCell($conf['title_width'], 5, $config['fixed_title'], 0, 'L');

        // Box TTE
        $pdf->SetLineWidth(0.2);
        $pdf->Rect($conf['box_x'], $conf['box_y'], $conf['box_width'], $conf['box_height']);
        
        // Box Content (Dynamic Signatory Name)
        $pdf->SetFont('Arial', '', 8);
        $pdf->SetXY($conf['box_x'] + 2, $conf['box_y'] + 2);
        
        $pimpinanName = $surat->pimpinan ? strtoupper($surat->pimpinan->name) : '...';
        $boxText = "Ditandatangani secara elektronik oleh:\n\n" . $pimpinanName . "\n\n" . $config['fixed_dept_only'];
        
        $pdf->MultiCell($conf['box_width'] - 4, 3.8, $boxText, 0, 'L');


        // --- B. BAGIAN FOOTER VALIDASI (SISI KIRI - RATA KIRI) ---
        
        $pdf->SetDrawColor(200, 200, 200);
        $pdf->Line(20, $conf['line_y'], 190, $conf['line_y']);

        $qrOptions = new QROptions([
            'outputInterface' => \chillerlan\QRCode\Output\QRGdImagePNG::class,
            'eccLevel'        => \chillerlan\QRCode\Common\EccLevel::L,
            'scale'           => 5,
        ]);
        $qrData = (new QRCode($qrOptions))->render(url("/verifikasi-surat/{$surat->tte_code}"));
        $pdf->Image($qrData, $conf['qr_x'], $conf['qr_y'], $conf['qr_size'], $conf['qr_size'], 'png');

        $pdf->SetFont('Arial', '', 7);
        $pdf->SetTextColor(50, 50, 50);
        $pdf->SetXY($conf['footer_text_x'], $conf['footer_text_y']);
        
        $validationText = "Dokumen ini ditandatangani secara elektronik melalui Sistem Informasi Manajemen Surat (SimSurat).\n" .
                          "Kode TTE: " . $surat->tte_code . "\n" .
                          "Keaslian dokumen dapat diverifikasi dengan memindai QR Code di samping.";
        
        $pdf->MultiCell($conf['footer_text_width'], 3.5, $validationText, 0, 'L');
        
        $pdf->SetTextColor(0, 0, 0);
    }
}
