<!DOCTYPE html>
<html>
<head>
    <title>Lembar Pengesahan Surat Keluar</title>
    <style>
        body {
            font-family: 'Times New Roman', Times, serif;
            margin: 0;
            padding: 20px;
            color: #333;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 3px double #000;
            padding-bottom: 10px;
        }
        .header h1 {
            margin: 0;
            font-size: 18pt;
            text-transform: uppercase;
        }
        .header h2 {
            margin: 5px 0;
            font-size: 14pt;
            text-transform: uppercase;
        }
        .header p {
            margin: 0;
            font-size: 10pt;
        }
        .title {
            text-align: center;
            margin-bottom: 20px;
        }
        .title h3 {
            margin: 0;
            text-decoration: underline;
            font-size: 14pt;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }
        table td {
            padding: 8px;
            vertical-align: top;
            font-size: 11pt;
        }
        .label {
            width: 30%;
            font-weight: bold;
        }
        .separator {
            width: 2%;
        }
        .tte-section {
            margin-top: 50px;
            float: right;
            width: 40%;
            text-align: center;
        }
        .tte-box {
            border: 1px solid #ccc;
            padding: 10px;
            margin-top: 10px;
            background-color: #f9f9f9;
        }
        .tte-code {
            font-family: 'Courier New', Courier, monospace;
            font-size: 9pt;
            margin-top: 5px;
            color: #555;
        }
        .footer {
            clear: both;
            margin-top: 50px;
            font-size: 9pt;
            font-style: italic;
            border-top: 1px solid #ddd;
            padding-top: 10px;
            color: #777;
        }
        .qr-code {
            margin-bottom: 10px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h2>PEMERINTAH KABUPATEN KARAWANG</h2>
        <h1>DINAS PENDIDIKAN DAN KEBUDAYAAN</h1>
        <p>Jl. Jend. A. Yani No. 5 Telp. (0267) 402240 Karawang 41315</p>
    </div>

    <div class="title">
        <h3>LEMBAR PENGESAHAN SURAT KELUAR</h3>
    </div>

    <table>
        <tr>
            <td class="label">Nomor Surat Resmi</td>
            <td class="separator">:</td>
            <td><strong>{{ $surat->no_surat_resmi }}</strong></td>
        </tr>
        <tr>
            <td class="label">Kode Klasifikasi</td>
            <td class="separator">:</td>
            <td>{{ $surat->klasifikasi->kode }}</td>
        </tr>
        <tr>
            <td class="label">Nama Klasifikasi</td>
            <td class="separator">:</td>
            <td>{{ $surat->klasifikasi->nama_klasifikasi }}</td>
        </tr>
        <tr>
            <td class="label">Bidang</td>
            <td class="separator">:</td>
            <td>{{ $surat->bidang->nama_bidang }}</td>
        </tr>
        <tr>
            <td class="label">Tujuan Surat</td>
            <td class="separator">:</td>
            <td>{{ $surat->tujuan_surat }}</td>
        </tr>
        <tr>
            <td class="label">Perihal</td>
            <td class="separator">:</td>
            <td>{{ $surat->perihal }}</td>
        </tr>
        <tr>
            <td class="label">Tanggal Persetujuan</td>
            <td class="separator">:</td>
            <td>{{ \Carbon\Carbon::parse($surat->approved_pimpinan_at)->translatedFormat('d F Y') }}</td>
        </tr>
    </table>

    <div class="tte-section">
        <p>Disetujui Secara Digital Oleh:</p>
        <strong>PIMPINAN</strong>
        <div class="tte-box">
            <div class="qr-code">
                <img src="data:image/svg+xml;base64,{{ $qrCode }}" width="100" height="100">
            </div>
            <p style="margin: 0; font-weight: bold;">{{ $surat->pimpinan->name }}</p>
            <div class="tte-code">
                Code: {{ $surat->tte_code }}
            </div>
        </div>
    </div>

    <div class="footer">
        <p>Dokumen ini merupakan lembar pengesahan digital atas surat keluar yang telah melalui proses persetujuan pada aplikasi SimSurat. Keaslian dokumen dapat diverifikasi melalui pemindaian QR Code di atas.</p>
    </div>
</body>
</html>
