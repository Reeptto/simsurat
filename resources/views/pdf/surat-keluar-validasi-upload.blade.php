<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Lembar Validasi Elektronik - {{ $surat->no_surat_resmi }}</title>

    <style>
        @page {
            margin: 2cm 2cm 2.5cm 2cm;
        }

        body {
            font-family: Arial, sans-serif;
            font-size: 11pt;
            line-height: 1.5;
            color: #000;
            margin: 0;
            padding: 0;
        }

        table {
            border-collapse: collapse;
            width: 100%;
        }

        /* =========================
           KOP SURAT
        ========================== */
        .header {
            border-bottom: 2px solid #000;
            padding-bottom: 8px;
            margin-bottom: 22px;
        }

        .header-table td {
            vertical-align: top;
        }

        .logo-cell {
            width: 85px;
        }

        .logo-cell img {
            width: 60px;
            height: auto;
        }

        .header-text {
            text-align: center;
            padding-right: 55px;
        }

        .header-text h1,
        .header-text h2 {
            margin: 0;
            font-size: 14pt;
            font-weight: bold;
            text-transform: uppercase;
        }

        .header-text p {
            margin: 1px 0;
            font-size: 11pt;
        }

        /* =========================
           CONTENT VALIDASI
        ========================== */
        .document-title {
            text-align: center;
            font-weight: bold;
            font-size: 14pt;
            text-transform: uppercase;
            margin-bottom: 24px;
        }

        .data-table {
            width: 100%;
            margin-bottom: 35px;
        }

        .data-table td {
            padding: 4px 0;
            vertical-align: top;
            font-size: 11pt;
        }

        .label {
            font-weight: bold;
            width: 145px;
        }

        .separator {
            width: 12px;
        }

        .description-box {
            border: 1px solid #999;
            padding: 12px;
            margin-top: 20px;
            margin-bottom: 28px;
            text-align: justify;
            font-size: 10.5pt;
            line-height: 1.45;
        }

        /* =========================
           KOTAK TTE
        ========================== */
        .signature-section {
            width: 53%;
            margin-left: auto;
            margin-top: 45px;
            font-size: 9pt;
            line-height: 1.25;
            page-break-inside: avoid;
        }

        .approval-meta {
            margin-bottom: 5px;
        }

        .approval-title {
            text-transform: uppercase;
            margin-bottom: 5px;
            line-height: 1.25;
        }

        .tte-box {
            border: 1px solid #000;
            width: 100%;
            padding: 6px;
            box-sizing: border-box;
        }

        .tte-box-table {
            width: 100%;
            border-collapse: collapse;
        }

        .tte-logo-cell {
            width: 48px;
            vertical-align: middle;
        }

        .tte-logo-cell img {
            width: 48px;
            height: auto;
        }

        .tte-text-cell {
            vertical-align: middle;
            font-size: 7.5pt;
            line-height: 1.15;
            padding-left: 6px;
        }

        .tte-text-cell strong {
            font-size: 7.5pt;
        }

        /* =========================
           FOOTER QR VALIDASI
        ========================== */
        .validation-footer {
            position: fixed;
            left: 0;
            right: 0;
            bottom: -1.9cm;
            height: 1.5cm;
            font-size: 7.2pt;
            line-height: 1.2;
            page-break-inside: avoid;
        }

        .validation-table {
            width: 100%;
            border-collapse: collapse;
        }

        .validation-qr {
            width: 58px;
            vertical-align: top;
        }

        .validation-qr img {
            width: 50px;
            height: 50px;
        }

        .validation-text {
            vertical-align: top;
            padding-left: 6px;
            text-align: left;
        }
    </style>
</head>

<body>
    @php
        $logoPath = public_path('images/karawang.png');
        $logoData = file_exists($logoPath) ? base64_encode(file_get_contents($logoPath)) : '';

        $tanggalSurat = $surat->tanggal_surat
            ? \Carbon\Carbon::parse($surat->tanggal_surat)->translatedFormat('d F Y')
            : '-';

        $tanggalTte = $surat->approved_pimpinan_at
            ? $surat->approved_pimpinan_at->translatedFormat('d F Y')
            : now()->translatedFormat('d F Y');

        $kepalaDinas = \App\Models\User::whereIn('role', ['pimpinan', 'Pimpinan'])
            ->where('jabatan', 'Kepala Dinas')
            ->first();

        $namaKepalaDinas = $kepalaDinas?->name ?? 'KEPALA DINAS';

        $qrContent = "SimSurat | No: {$surat->no_surat_resmi} | Kode TTE: {$surat->tte_code}";
        $qrCode = base64_encode(QrCode::format('svg')->size(100)->generate($qrContent));
    @endphp

    <div class="validation-footer">
        <table class="validation-table">
            <tr>
                <td class="validation-qr">
                    <img src="data:image/svg+xml;base64,{{ $qrCode }}" alt="QR Code">
                </td>

                <td class="validation-text">
                    Dokumen ini ditandatangani secara elektronik melalui Sistem Informasi Manajemen Surat SimSurat.<br>
                    Kode TTE: {{ $surat->tte_code }}<br>
                    Keaslian dokumen dapat diverifikasi dengan memindai QR Code di samping.
                </td>
            </tr>
        </table>
    </div>

    <div class="header">
        <table class="header-table">
            <tr>
                <td class="logo-cell">
                    @if($logoData)
                        <img src="data:image/png;base64,{{ $logoData }}" alt="Logo Karawang">
                    @endif
                </td>

                <td class="header-text">
                    <h1>PEMERINTAH KABUPATEN KARAWANG</h1>
                    <h2>DINAS PENDIDIKAN DAN KEBUDAYAAN</h2>
                    <p>Jl. Jend. A. Yani No. 5 Karawang, Telp. (0267) 402251, 402252</p>
                    <p>Website: disdikbud.karawangkab.go.id - Email: disdikbud@karawangkab.go.id</p>
                </td>
            </tr>
        </table>
    </div>

    <div class="document-title">
        Lembar Validasi Elektronik
    </div>

    <table class="data-table">
        <tr>
            <td class="label">Nomor Surat</td>
            <td class="separator">:</td>
            <td>{{ $surat->no_surat_resmi }}</td>
        </tr>
        <tr>
            <td class="label">Perihal</td>
            <td class="separator">:</td>
            <td>{{ $surat->perihal }}</td>
        </tr>
        <tr>
            <td class="label">Tujuan</td>
            <td class="separator">:</td>
            <td>{{ $surat->tujuan_surat }}</td>
        </tr>
        <tr>
            <td class="label">Tanggal Surat</td>
            <td class="separator">:</td>
            <td>{{ $tanggalSurat }}</td>
        </tr>
        <tr>
            <td class="label">Kode TTE</td>
            <td class="separator">:</td>
            <td>{{ $surat->tte_code }}</td>
        </tr>
    </table>

    <div class="description-box">
        Lembar validasi elektronik ini merupakan bagian dari dokumen surat keluar yang diunggah melalui Sistem Informasi Manajemen Surat SimSurat. Dokumen telah melalui proses persetujuan dan pengesahan elektronik sesuai alur persetujuan surat keluar pada sistem.
    </div>

    <div class="signature-section">
        <div class="approval-meta">
            Dikeluarkan di&nbsp;&nbsp;: KARAWANG<br>
            Pada Tanggal&nbsp;&nbsp;: {{ strtoupper($tanggalTte) }}
        </div>

        <div class="approval-title">
            KEPALA DINAS PENDIDIKAN DAN<br>
            KEBUDAYAAN KABUPATEN KARAWANG
        </div>

        <div class="tte-box">
            <table class="tte-box-table">
                <tr>
                    <td class="tte-logo-cell">
                        @if($logoData)
                            <img src="data:image/png;base64,{{ $logoData }}" alt="Logo">
                        @endif
                    </td>

                    <td class="tte-text-cell">
                        Ditandatangani secara elektronik oleh:<br><br>
                        <strong>{{ strtoupper($namaKepalaDinas) }}</strong>
                    </td>
                </tr>
            </table>
        </div>
    </div>
</body>
</html>