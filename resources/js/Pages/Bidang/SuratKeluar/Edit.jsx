import AdminLayout from "../../Layouts/AdminLayout";
import { Head, useForm, Link } from "@inertiajs/react";
import { ArrowLeft, Save } from "lucide-react";

export default function Edit({ auth, surat, klasifikasiSurat, bidangList }) {
    const { data, setData, put, processing, errors } = useForm({
        klasifikasi_surat_id: surat.klasifikasi_surat_id || "",
        bidang_id: surat.bidang_id || "",
        asal_surat: surat.asal_surat || "bidang",
        tujuan_surat: surat.tujuan_surat || "",
        alamat_tujuan: surat.alamat_tujuan || "",
        perihal: surat.perihal || "",
        tanggal_surat: surat.tanggal_surat ? surat.tanggal_surat.split('T')[0] : "",
        sifat_surat: surat.sifat_surat || "Biasa",
        nomor_lampiran: surat.nomor_lampiran || "",
        salam_pembuka: surat.salam_pembuka || "Assalamualaikum Wr. Wb,",
        isi_surat: surat.isi_surat || "",
        salam_penutup: surat.salam_penutup || "Demikian surat ini disampaikan, atas perhatian dan kerja samanya kami ucapkan terima kasih.",
        tembusan: surat.tembusan || "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('surat-keluar-bidang.update', surat.id));
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Edit Surat Keluar" />

            <div className="p-6 max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-6">
                    <Link
                        href={route('surat-keluar-bidang.index')}
                        className="p-2 hover:bg-gray-100 rounded-full transition"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Edit Surat Keluar</h1>
                        <p className="text-gray-500">Perbarui detail surat untuk diajukan kembali.</p>
                    </div>
                </div>

                {surat.catatan_revisi && (
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
                        <h3 className="text-red-800 font-bold flex items-center gap-2 mb-1">
                            Catatan Revisi:
                        </h3>
                        <p className="text-red-700 text-sm">{surat.catatan_revisi}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Klasifikasi Surat <span className="text-red-500">*</span></label>
                                <select
                                    value={data.klasifikasi_surat_id}
                                    onChange={(e) => setData("klasifikasi_surat_id", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                >
                                    <option value="">-- Pilih Klasifikasi --</option>
                                    {klasifikasiSurat.map(item => (
                                        <option key={item.id} value={item.id}>
                                            {item.kode} - {item.nama_klasifikasi}
                                        </option>
                                    ))}
                                </select>
                                {errors.klasifikasi_surat_id && <p className="text-red-500 text-xs mt-1 font-medium">{errors.klasifikasi_surat_id}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Asal Surat (Format Nomor) <span className="text-red-500">*</span></label>
                                <select
                                    value={data.asal_surat}
                                    onChange={(e) => setData("asal_surat", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                >
                                    <option value="bidang">{auth.user.bidang?.nama_bidang || 'Internal Bidang'}</option>
                                    <option value="disdikbud">Dinas Pendidikan (Disdikbud)</option>
                                </select>
                                {errors.asal_surat && <p className="text-red-500 text-xs mt-1 font-medium">{errors.asal_surat}</p>}
                            </div>
                        </div>

                        {bidangList && (
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Pilih Bidang (Admin Only) <span className="text-red-500">*</span></label>
                                    <select
                                        value={data.bidang_id}
                                        onChange={(e) => setData("bidang_id", e.target.value)}
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                    >
                                        <option value="">-- Pilih Bidang --</option>
                                        {bidangList.map(item => (
                                            <option key={item.id} value={item.id}>
                                                {item.nama_bidang}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.bidang_id && <p className="text-red-500 text-xs mt-1 font-medium">{errors.bidang_id}</p>}
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Tujuan Surat (Nama/Jabatan) <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={data.tujuan_surat}
                                    onChange={(e) => setData("tujuan_surat", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                />
                                {errors.tujuan_surat && <p className="text-red-500 text-xs mt-1 font-medium">{errors.tujuan_surat}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Perihal <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={data.perihal}
                                    onChange={(e) => setData("perihal", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                />
                                {errors.perihal && <p className="text-red-500 text-xs mt-1 font-medium">{errors.perihal}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Alamat Tujuan</label>
                            <textarea
                                value={data.alamat_tujuan}
                                onChange={(e) => setData("alamat_tujuan", e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                rows="2"
                            />
                            {errors.alamat_tujuan && <p className="text-red-500 text-xs mt-1 font-medium">{errors.alamat_tujuan}</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Tanggal Surat</label>
                                <input
                                    type="date"
                                    value={data.tanggal_surat}
                                    onChange={(e) => setData("tanggal_surat", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                />
                                {errors.tanggal_surat && <p className="text-red-500 text-xs mt-1 font-medium">{errors.tanggal_surat}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Sifat Surat</label>
                                <select
                                    value={data.sifat_surat}
                                    onChange={(e) => setData("sifat_surat", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                >
                                    <option value="Biasa">Biasa</option>
                                    <option value="Penting">Penting</option>
                                    <option value="Segera">Segera</option>
                                    <option value="Rahasia">Rahasia</option>
                                </select>
                                {errors.sifat_surat && <p className="text-red-500 text-xs mt-1 font-medium">{errors.sifat_surat}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Lampiran</label>
                                <input
                                    type="text"
                                    value={data.nomor_lampiran}
                                    onChange={(e) => setData("nomor_lampiran", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                />
                                {errors.nomor_lampiran && <p className="text-red-500 text-xs mt-1 font-medium">{errors.nomor_lampiran}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Salam Pembuka</label>
                            <input
                                type="text"
                                value={data.salam_pembuka}
                                onChange={(e) => setData("salam_pembuka", e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                            />
                            {errors.salam_pembuka && <p className="text-red-500 text-xs mt-1 font-medium">{errors.salam_pembuka}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Isi Surat <span className="text-red-500">*</span></label>
                            <textarea
                                value={data.isi_surat}
                                onChange={(e) => setData("isi_surat", e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                rows="10"
                            />
                            {errors.isi_surat && <p className="text-red-500 text-xs mt-1 font-medium">{errors.isi_surat}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Salam Penutup</label>
                            <textarea
                                value={data.salam_penutup}
                                onChange={(e) => setData("salam_penutup", e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                rows="2"
                            />
                            {errors.salam_penutup && <p className="text-red-500 text-xs mt-1 font-medium">{errors.salam_penutup}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Tembusan (Opsional)</label>
                            <textarea
                                value={data.tembusan}
                                onChange={(e) => setData("tembusan", e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                rows="3"
                            />
                            {errors.tembusan && <p className="text-red-500 text-xs mt-1 font-medium">{errors.tembusan}</p>}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3">
                        <Link
                            href={route('surat-keluar-bidang.index')}
                            className="px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition font-medium"
                        >
                            Batal
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-xl transition font-semibold shadow-md disabled:opacity-50 flex items-center gap-2"
                        >
                            <Save size={18} />
                            {processing ? "Memperbarui..." : "Simpan Perubahan"}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
