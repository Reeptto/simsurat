import AdminLayout from "../../Layouts/AdminLayout";
import { Head, useForm, Link } from "@inertiajs/react";
import { ArrowLeft, FileText, CheckCircle } from "lucide-react";

export default function CreateUpload({ auth, klasifikasiSurat, bidangList }) {
    const { data, setData, post, processing, errors } = useForm({
        klasifikasi_surat_id: "",
        bidang_id: auth.user.role === 'Staff' || auth.user.role === 'Koordinator Bidang' ? auth.user.bidang_id : "",
        tujuan_surat: "",
        perihal: "",
        tanggal_surat: new Date().toISOString().split('T')[0],
        sifat_surat: "Biasa",
        asal_surat_kode: "",
        asal_surat_nama: "",
        asal_surat_tipe: "",
    });

    const getAsalSuratOptions = () => {
        let selectedBidang = null;
        if (auth.user.role === 'Staff' || auth.user.role === 'Koordinator Bidang') {
            selectedBidang = auth.user.bidang;
        } else if (data.bidang_id) {
            selectedBidang = bidangList?.find(b => b.id == data.bidang_id);
        }

        if (!selectedBidang) return [];

        return [
            { label: selectedBidang.kode_bidang, value: selectedBidang.kode_bidang, nama: selectedBidang.nama_bidang, tipe: "bidang" },
            { label: "Disdikbud", value: "Disdikbud", nama: "Dinas Pendidikan dan Kebudayaan", tipe: "dinas" }
        ];
    };

    const asalSuratOptions = getAsalSuratOptions();

    const submit = (e) => {
        e.preventDefault();
        post(route('surat-keluar-bidang.upload.reserve-number'));
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Upload Surat Baru" />

            <div className="p-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Upload Surat</h1>
                    <p className="text-gray-500">Reservasi nomor untuk surat yang dibuat di luar sistem.</p>
                </div>

                <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-6 text-blue-700 flex items-start gap-3">
                    <CheckCircle className="shrink-0 mt-0.5" size={20} />
                    <p className="text-sm">
                        Nomor surat akan dibuat dan dikunci setelah tombol "Ambil Nomor Surat" diklik. 
                        Setelah nomor muncul, masukkan nomor tersebut ke dokumen surat yang dibuat di luar sistem.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <form onSubmit={submit} className="space-y-4">
                        <div className={`grid grid-cols-1 ${bidangList ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-4`}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Klasifikasi Surat</label>
                                <select 
                                    value={data.klasifikasi_surat_id} 
                                    onChange={(e) => setData("klasifikasi_surat_id", e.target.value)}
                                    className="w-full rounded-xl border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                >
                                    <option value="">-- Pilih Klasifikasi --</option>
                                    {klasifikasiSurat.map(k => (
                                        <option key={k.id} value={k.id}>{k.kode} - {k.nama}</option>
                                    ))}
                                </select>
                                {errors.klasifikasi_surat_id && <div className="text-red-500 text-xs mt-1">{errors.klasifikasi_surat_id}</div>}
                            </div>

                            {bidangList && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Bidang</label>
                                    <select 
                                        value={data.bidang_id} 
                                        onChange={(e) => setData(d => ({
                                            ...d,
                                            bidang_id: e.target.value,
                                            asal_surat_kode: "",
                                            asal_surat_nama: "",
                                            asal_surat_tipe: ""
                                        }))}
                                        className="w-full rounded-xl border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                                        required
                                    >
                                        <option value="">-- Pilih Bidang --</option>
                                        {bidangList.map(b => (
                                            <option key={b.id} value={b.id}>{b.nama_bidang}</option>
                                        ))}
                                    </select>
                                    {errors.bidang_id && <div className="text-red-500 text-xs mt-1">{errors.bidang_id}</div>}
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Asal Surat</label>
                                <select 
                                    value={data.asal_surat_kode} 
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        const opt = asalSuratOptions.find(o => o.value === val);
                                        if (opt) {
                                            setData(d => ({
                                                ...d,
                                                asal_surat_kode: opt.value,
                                                asal_surat_nama: opt.nama,
                                                asal_surat_tipe: opt.tipe
                                            }));
                                        } else {
                                            setData(d => ({
                                                ...d,
                                                asal_surat_kode: "",
                                                asal_surat_nama: "",
                                                asal_surat_tipe: ""
                                            }));
                                        }
                                    }}
                                    className="w-full rounded-xl border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                    disabled={asalSuratOptions.length === 0}
                                >
                                    <option value="">-- Pilih Asal Surat --</option>
                                    {asalSuratOptions.map(o => (
                                        <option key={o.value} value={o.value}>{o.label}</option>
                                    ))}
                                </select>
                                {errors.asal_surat_kode && <div className="text-red-500 text-xs mt-1">{errors.asal_surat_kode}</div>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tujuan Surat</label>
                            <input type="text" value={data.tujuan_surat} onChange={(e) => setData("tujuan_surat", e.target.value)} className="w-full rounded-xl border-gray-300" required />
                            {errors.tujuan_surat && <div className="text-red-500 text-xs mt-1">{errors.tujuan_surat}</div>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Perihal</label>
                            <input type="text" value={data.perihal} onChange={(e) => setData("perihal", e.target.value)} className="w-full rounded-xl border-gray-300" required />
                            {errors.perihal && <div className="text-red-500 text-xs mt-1">{errors.perihal}</div>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Surat</label>
                                <input type="date" value={data.tanggal_surat} onChange={(e) => setData("tanggal_surat", e.target.value)} className="w-full rounded-xl border-gray-300" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Sifat Surat</label>
                                <select value={data.sifat_surat} onChange={(e) => setData("sifat_surat", e.target.value)} className="w-full rounded-xl border-gray-300">
                                    <option value="Biasa">Biasa</option>
                                    <option value="Penting">Penting</option>
                                    <option value="Segera">Segera</option>
                                    <option value="Rahasia">Rahasia</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 pt-4">
                            <Link href={route('surat-keluar-bidang.index')} className="text-gray-600 hover:text-gray-800 font-medium">Kembali</Link>
                            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold" disabled={processing}>
                                {processing ? 'Memproses...' : 'Ambil Nomor Surat'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
