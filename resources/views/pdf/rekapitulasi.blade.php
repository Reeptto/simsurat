<!DOCTYPE html>
<html>
<head>
    <title>{{ $title }}</title>
    <style>
        body { font-family: Arial, sans-serif; font-size: 12px;}
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th, td { border: 1px solid #000; padding: 6px; text-align: left; font-size: 10px; }
        th { background-color: #e2e8f0; text-align: center; }
        
        .header-table { width: 100%; border: none; border-bottom: 3px double #000; margin-bottom: 20px; padding-bottom: 5px; }
        .header-table td { border: none; padding: 0; vertical-align: middle; text-align: center; }
        .header-table img { width: 70px; }
        
        .header-text h1 { font-size: 14pt; margin: 0; text-transform: uppercase; }
        .header-text h2 { font-size: 16pt; margin: 3px 0; text-transform: uppercase; }
        .header-text p { font-size: 10pt; margin: 0; }
        
        .report-title { text-align: center; margin-bottom: 15px; text-transform: uppercase; font-weight: bold; font-size: 14px;}
        .info { margin-bottom: 15px; font-size: 11px; }
        .info table { border: none; width: auto; margin-top: 0; }
        .info td { border: none; padding: 2px 5px 2px 0; font-size: 11px; }

        .footer-table { width: 100%; border: none; margin-top: 40px; page-break-inside: avoid; }
        .footer-table td { border: none; text-align: center; width: 50%; vertical-align: top; }
        .signature-space { height: 70px; }
    </style>
</head>
<body>
    <table class="header-table">
        <tr>
            <td style="width: 15%; text-align: left;">
                @php
                    $logoLeft = public_path('images/disdikbud.webp');
                    $logoLeftData = '';
                    if (file_exists($logoLeft)) {
                        $logoLeftData = base64_encode(file_get_contents($logoLeft));
                    }
                @endphp
                @if($logoLeftData)
                    <img src="data:image/webp;base64,{{ $logoLeftData }}" alt="Logo Kiri">
                @endif
            </td>
            <td style="width: 70%;" class="header-text">
                <h1>Pemerintah Kabupaten Karawang</h1>
                <h2>Dinas Pendidikan dan Kebudayaan</h2>
                <p>Jl. Jend. A. Yani No. 5 Karawang, Telp. (0267) 402251, 402252</p>
                <p>Website: disdikbud.karawangkab.go.id - Email: disdikbud@karawangkab.go.id</p>
            </td>
            <td style="width: 15%; text-align: right;">
                @php
                    $logoRight = public_path('images/karawang.png');
                    $logoRightData = '';
                    if (file_exists($logoRight)) {
                        $logoRightData = base64_encode(file_get_contents($logoRight));
                    }
                @endphp
                @if($logoRightData)
                    <img src="data:image/png;base64,{{ $logoRightData }}" alt="Logo Kanan">
                @endif
            </td>
        </tr>
    </table>

    <div class="report-title">
        <u>{{ $title }}</u>
    </div>

    <div class="info">
        <table>
            <tr>
                <td>Unit Kerja</td>
                <td>:</td>
                <td><strong>{{ $bidang }}</strong></td>
            </tr>
            <tr>
                <td>Periode</td>
                <td>:</td>
                <td>{{ \Carbon\Carbon::parse($startDate)->translatedFormat('d F Y') }} s.d. {{ \Carbon\Carbon::parse($endDate)->translatedFormat('d F Y') }}</td>
            </tr>
        </table>
    </div>

    <table>
        <thead>
            @if($tipe === 'masuk')
                <tr>
                    <th style="width: 5%">No</th>
                    <th style="width: 15%">Bidang/PIC</th>
                    <th style="width: 12%">Tanggal Surat</th>
                    <th style="width: 18%">No. Surat</th>
                    <th style="width: 20%">Pengirim</th>
                    <th style="width: 30%">Perihal</th>
                </tr>
            @else
                <tr>
                    <th style="width: 5%">No</th>
                    <th style="width: 12%">Tgl Diterbitkan</th>
                    <th style="width: 18%">Asal Bidang</th>
                    <th style="width: 18%">No. Surat Resmi</th>
                    <th style="width: 10%">Asal</th>
                    <th style="width: 25%">Tujuan</th>
                    <th style="width: 30%">Perihal</th>
                </tr>
            @endif
        </thead>
        <tbody>
            @forelse($data as $index => $row)
                @if($tipe === 'masuk')
                    <tr>
                        <td style="text-align: center;">{{ $index + 1 }}</td>
                        <td>{{ $row->pic?->bidang?->nama_bidang ?? '-' }}<br><span style="color: #666; font-size: 9px;">PIC: {{ $row->pic?->name ?? '-' }}</span></td>
                        <td style="text-align: center;">{{ \Carbon\Carbon::parse($row->tgl_pengirim)->format('d/m/Y') }}</td>
                        <td>{{ $row->no_surat }}</td>
                        <td>{{ $row->nama_pengirim }}<br><span style="color: #666; font-size: 9px;">{{ $row->asal_pengirim }}</span></td>
                        <td>{{ $row->perihal }}</td>
                    </tr>
                @else
                    <tr>
                        <td style="text-align: center;">{{ $index + 1 }}</td>
                        <td style="text-align: center;">{{ $row->approved_pimpinan_at ? \Carbon\Carbon::parse($row->approved_pimpinan_at)->format('d/m/Y') : '-' }}</td>
                        <td>{{ $row->bidang?->nama_bidang ?? '-' }}</td>
                        <td>{{ $row->no_surat_resmi ?? 'Draft/Belum Resmi' }}</td>
                        <td style="text-align: center;">{{ $row->asal_surat === 'disdikbud' ? 'Disdikbud' : 'Bidang' }}</td>
                        <td>{{ $row->tujuan_surat }}</td>
                        <td>{{ $row->perihal }}</td>
                    </tr>
                @endif
            @empty
                <tr>
                    <td colspan="6" style="text-align: center; padding: 15px;">Tidak ada data surat untuk periode ini.</td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <table class="footer-table">
        <tr>
            <td>
                <!-- Kosong untuk sebelah kiri -->
            </td>
            <td>
                Karawang, {{ now()->translatedFormat('d F Y') }}<br>
                @if($bidang === 'Semua Bidang')
                    Mengetahui,<br>
                    <strong>Kepala Sub Bagian Umum dan Kepegawaian</strong>
                    <div class="signature-space"></div>
                    ( .................................................... )
                @else
                    Mengetahui,<br>
                    <strong>Koordinator {{ $bidang }}</strong>
                    <div class="signature-space"></div>
                    ( .................................................... )
                @endif
            </td>
        </tr>
    </table>
</body>
</html>