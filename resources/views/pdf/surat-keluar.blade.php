@php
    $contentLength = strlen($surat->isi_surat ?? '')
        + strlen($surat->tujuan_surat ?? '')
        + strlen($surat->tembusan ?? '');

    $baseFontSize = '11pt';
    $lineHeight = '1.5';

    $signatureMarginTop = '70px';
    $tteWidth = '53%';
    $tteFontSize = '7.5pt';
    $tteLogoSize = '48px';
    $ttePadding = '6px';

    if ($contentLength > 1800) {
        $baseFontSize = '9pt';
        $lineHeight = '1.3';

        $signatureMarginTop = '25px';
        $tteWidth = '45%';
        $tteFontSize = '6.2pt';
        $tteLogoSize = '34px';
        $ttePadding = '4px';
    } elseif ($contentLength > 1200) {
        $baseFontSize = '10pt';
        $lineHeight = '1.4';

        $signatureMarginTop = '40px';
        $tteWidth = '49%';
        $tteFontSize = '6.8pt';
        $tteLogoSize = '40px';
        $ttePadding = '5px';
    }
@endphp

<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Surat Keluar - {{ $surat->no_surat_resmi }}</title>

    <style>
        @page {
            margin: 2cm 2cm 2.5cm 2cm;
        }

        body {
            font-family: Arial, sans-serif;
            font-size: {{ $baseFontSize }};
            line-height: {{ $lineHeight }};
            color: #000;
            margin: 0;
            padding: 0;
        }

        table {
            border-collapse: collapse;
            width: 100%;
        }

        .header {
            border-bottom: 2px solid #000;
            padding-bottom: 8px;
            margin-bottom: 18px;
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

        .date-section {
            text-align: right;
            margin-bottom: 16px;
        }

        .info-section {
            margin-bottom: 18px;
        }

        .info-table td {
            padding: 1px 0;
            vertical-align: top;
        }

        .recipient-section {
            margin-bottom: 18px;
        }

        .opening-section {
            margin-bottom: 14px;
        }

        .body-section {
            text-align: justify;
            margin-bottom: 14px;
        }

        .body-section p {
            margin: 0 0 10px 0;
            text-align: justify;
        }

        .closing-section {
            text-align: justify;
            margin-bottom: 10px;
        }

        .signature-section {
            width: {{ $tteWidth }};
            margin-left: auto;
            margin-top: {{ $signatureMarginTop }};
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
            padding: {{ $ttePadding }};
            box-sizing: border-box;
        }

        .tte-box-table {
            width: 100%;
            border-collapse: collapse;
        }

        .tte-logo-cell {
            width: {{ $tteLogoSize }};
            vertical-align: middle;
        }

        .tte-logo-cell img {
            width: {{ $tteLogoSize }};
            height: auto;
        }

        .tte-text-cell {
            vertical-align: middle;
            font-size: {{ $tteFontSize }};
            line-height: 1.15;
            padding-left: 6px;
        }

        .tte-text-cell strong {
            font-size: {{ $tteFontSize }};
        }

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
        }
    </style>
</head>

<body>
    @php
        $logoPath = public_path('images/karawang.png');
        $logoData = file_exists($logoPath) ? base64_encode(file_get_contents($logoPath)) : '';

        $tanggalSurat = $surat->approved_pimpinan_at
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

    <div class="content">
        <div class="date-section">
            Karawang, {{ $tanggalSurat }}
        </div>

        <div class="info-section">
            <table class="info-table">
                <tr>
                    <td style="width: 90px;">Nomor</td>
                    <td style="width: 10px;">:</td>
                    <td>{{ $surat->no_surat_resmi }}</td>
                </tr>
                <tr>
                    <td>Sifat</td>
                    <td>:</td>
                    <td>{{ $surat->sifat_surat ?: 'Biasa' }}</td>
                </tr>
                <tr>
                    <td>Lampiran</td>
                    <td>:</td>
                    <td>{{ $surat->nomor_lampiran ?: '-' }}</td>
                </tr>
                <tr>
                    <td>Hal</td>
                    <td>:</td>
                    <td><strong>{{ $surat->perihal }}</strong></td>
                </tr>
            </table>
        </div>

        <div class="recipient-section">
            Yth. {{ $surat->tujuan_surat }}<br>
            @if($surat->alamat_tujuan)
                {!! nl2br(e($surat->alamat_tujuan)) !!}<br>
            @endif
            di<br>
            &nbsp;&nbsp;&nbsp;&nbsp;Tempat
        </div>

        <div class="opening-section">
            {{ $surat->salam_pembuka ?: 'Assalamualaikum Wr. Wb,' }}
        </div>

        <div class="body-section">
            @foreach(explode("\n", $surat->isi_surat) as $paragraph)
                @if(trim($paragraph) !== '')
                    <p>{{ $paragraph }}</p>
                @endif
            @endforeach
        </div>

        <div class="closing-section">
            {{ $surat->salam_penutup ?: 'Demikian surat ini disampaikan, atas perhatian dan kerja samanya kami ucapkan terima kasih.' }}
        </div>

        @if($surat->tembusan)
            <div style="margin-top: 20px;">
                <strong>Tembusan:</strong><br>
                {!! nl2br(e($surat->tembusan)) !!}
            </div>
        @endif

        <div class="signature-section">
            <div class="approval-meta">
                Dikeluarkan di&nbsp;&nbsp;: KARAWANG<br>
                Pada Tanggal&nbsp;&nbsp;: {{ strtoupper($tanggalSurat) }}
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
    </div>
</body>
</html>