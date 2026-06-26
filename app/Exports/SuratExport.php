<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class SuratExport implements FromCollection, WithHeadings, WithMapping
{
    protected $data;
    protected $tipe;

    public function __construct($data, $tipe)
    {
        $this->data = $data;
        $this->tipe = $tipe;
    }

    public function collection()
    {
        return $this->data;
    }

    public function headings(): array
    {
        if ($this->tipe === 'masuk') {
            return [
                'No',
                'Bidang',
                'Tanggal Surat',
                'No. Surat',
                'Asal Surat',
                'Perihal',
                'PIC',
            ];
        } else {
            return [
                'No',
                'Bidang',
                'Tanggal Dibuat',
                'No. Surat',
                'Tujuan',
                'Perihal',
                'Status',
            ];
        }
    }

    public function map($row): array
    {
        static $no = 0;
        $no++;

        if ($this->tipe === 'masuk') {
            return [
                $no,
                $row->pic?->bidang?->nama_bidang ?? '-',
                $row->tgl_pengirim,
                $row->no_surat,
                $row->asal_pengirim,
                $row->perihal,
                $row->pic?->name ?? '-',
            ];
        } else {
            return [
                $no,
                $row->bidang?->nama_bidang ?? '-',
                $row->created_at->format('Y-m-d'),
                $row->status === 'resmi' ? $row->no_surat_resmi : $row->no_surat,
                $row->tujuan_surat,
                $row->perihal,
                $row->status,
            ];
        }
    }
}
