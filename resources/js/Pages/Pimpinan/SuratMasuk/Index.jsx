import AdminLayout from "../../Layouts/AdminLayout";
import { Head, useForm, router, Link } from "@inertiajs/react";
import { useState } from "react";
import {
    Inbox,
    Eye,
    Send,
    FileText,
    Archive,
    Calendar,
    Search,
    Filter
} from "lucide-react";

export default function Index({
    auth,
    surats = [],
    bidangs = [],
    filters = {}
}) {
    const { data: filterData, setData: setFilterData, get } = useForm({
        start_date: filters.start_date || "",
        end_date: filters.end_date || "",
        tab: filters.tab || "aktif",
    });

    const {
        data,
        setData,
        post,
        processing,
        reset,
        errors,
    } = useForm({
        surat_masuk_id: "",
        bidang_id: "",
        catatan_arahan: "",
    });
    
    const [openModal, setOpenModal] = useState(false);
    const [selectedSurat, setSelectedSurat] = useState(null);

    const handleFilter = (e) => {
        e.preventDefault();
        get(route('pimpinan.surat-masuk.index'), {
            preserveState: true,
        });
    };

    const handleTabChange = (newTab) => {
        setFilterData("tab", newTab);
        router.get(route('pimpinan.surat-masuk.index'), { ...filters, tab: newTab }, {
            preserveState: true,
        });
    };

    const getStatusBadge = (status) => {
        const statusMap = {
            baru: "bg-blue-100 text-blue-700",
            didisposisi: "bg-indigo-100 text-indigo-700",
            diproses: "bg-yellow-100 text-yellow-700",
            selesai: "bg-green-100 text-green-700",
            diarsipkan: "bg-amber-100 text-amber-700",
        };
        return statusMap[status] || "bg-gray-100 text-gray-700";
    };

    const formatStatus = (status) => {
        return status.charAt(0).toUpperCase() + status.slice(1);
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Surat Masuk Pimpinan" />
                
            <div className="p-6">
                {/* HEADER */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Surat Masuk
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Daftar surat masuk dan disposisi untuk pimpinan.
                    </p>
                </div>

                {/* TABS & FILTERS */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex bg-gray-100 p-1 rounded-xl w-fit">
                        <button
                            onClick={() => handleTabChange('aktif')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition ${filterData.tab === 'aktif' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <FileText size={16} />
                            Surat Aktif
                        </button>
                        <button
                            onClick={() => handleTabChange('arsip')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition ${filterData.tab === 'arsip' ? 'bg-white text-amber-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <Archive size={16} />
                            Arsip
                        </button>
                    </div>

                    <form onSubmit={handleFilter} className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="date"
                                    value={filterData.start_date}
                                    onChange={(e) => setFilterData("start_date", e.target.value)}
                                    className="pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <span className="text-gray-400 text-xs">s/d</span>
                            <div className="relative">
                                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="date"
                                    value={filterData.end_date}
                                    onChange={(e) => setFilterData("end_date", e.target.value)}
                                    className="pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="bg-gray-800 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-700 transition"
                        >
                            Filter
                        </button>
                        {(filterData.start_date || filterData.end_date) && (
                            <button
                                type="button"
                                onClick={() => {
                                    setFilterData({ ...filterData, start_date: "", end_date: "" });
                                    router.get(route('pimpinan.surat-masuk.index'), { tab: filterData.tab });
                                }}
                                className="text-red-500 text-xs font-bold hover:underline"
                            >
                                Reset
                            </button>
                        )}
                    </form>
                </div>

                {/* TABLE CARD */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">No</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Tanggal Surat</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Nomor Surat</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Pengirim</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Perihal</th>
                                    <th className="px-6 py-4 text-center font-semibold text-gray-600">Status</th>
                                    <th className="px-6 py-4 text-center font-semibold text-gray-600">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {surats.length > 0 ? (
                                    surats.map((surat, index) => (
                                        <tr key={surat.id} className="hover:bg-gray-50/50 transition">
                                            <td className="px-6 py-4 text-gray-500">{index + 1}</td>
                                            <td className="px-6 py-4 text-gray-600">
                                                {new Date(surat.tgl_pengirim).toLocaleDateString("id-ID")}
                                            </td>
                                            <td className="px-6 py-4 font-bold text-gray-800">
                                                {surat.no_surat}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-gray-800">{surat.nama_pengirim}</div>
                                                <div className="text-[10px] text-gray-500 uppercase">{surat.asal_pengirim}</div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 max-w-xs truncate">
                                                {surat.perihal}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(surat.status)}`}>
                                                    {formatStatus(surat.status)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    {/* VIEW PDF */}
                                                    <a
                                                        href={`/storage/${surat.file_surat}`}
                                                        target="_blank"
                                                        className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition"
                                                        title="Lihat PDF"
                                                    >
                                                        <Eye size={18} />
                                                    </a>

                                                    {/* DISPOSISI (Hanya jika belum disposisi/arsip/selesai) */}
                                                    {surat.status === 'baru' && (
                                                        <button
                                                            onClick={() => {
                                                                setSelectedSurat(surat);
                                                                setData({
                                                                    surat_masuk_id: surat.id,
                                                                    bidang_id: "",
                                                                    catatan_arahan: "",
                                                                });
                                                                setOpenModal(true);
                                                            }}
                                                            className="p-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-lg transition"
                                                            title="Disposisi Surat"
                                                        >
                                                            <Send size={18} />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="py-20 text-center">
                                            <div className="flex flex-col items-center text-gray-400">
                                                <Inbox size={48} className="opacity-20 mb-2" />
                                                <p className="text-lg font-medium">Tidak ada data surat masuk {filterData.tab === 'arsip' ? 'di arsip' : 'aktif'}</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* MODAL DISPOSISI */}
            {openModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl w-full max-w-xl shadow-xl overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-4 border-b">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800">Form Disposisi</h2>
                                <p className="text-sm text-gray-500">Kirim arahan disposisi surat ke Bidang.</p>
                            </div>
                            <button onClick={() => setOpenModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">✕</button>
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                post("/disposisi", {
                                    onSuccess: () => { setOpenModal(false); reset(); },
                                });
                            }}
                            className="p-6 space-y-5"
                        >
                            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                <p className="font-bold text-gray-800">{selectedSurat?.no_surat}</p>
                                <p className="text-xs text-gray-500 mt-1">Perihal: {selectedSurat?.perihal}</p>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-medium mb-2 text-gray-700">Tujuan Bidang <span className="text-red-500">*</span></label>
                                <select
                                    value={data.bidang_id}
                                    onChange={(e) => setData("bidang_id", e.target.value)}
                                    className="w-full border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                >
                                    <option value="">-- Pilih Bidang --</option>
                                    {bidangs.map((bidang) => (
                                        <option key={bidang.id} value={bidang.id}>
                                            {bidang.nama_bidang}
                                        </option>
                                    ))}
                                </select>
                                {errors.bidang_id && <p className="text-red-500 text-sm mt-1">{errors.bidang_id}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">Catatan Arahan</label>
                                <textarea
                                    rows="4"
                                    value={data.catatan_arahan}
                                    onChange={(e) => setData("catatan_arahan", e.target.value)}
                                    className="w-full border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="Masukkan arahan disposisi..."
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <button type="button" onClick={() => setOpenModal(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium">Batal</button>
                                <button type="submit" disabled={processing} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-100">Kirim Disposisi</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
