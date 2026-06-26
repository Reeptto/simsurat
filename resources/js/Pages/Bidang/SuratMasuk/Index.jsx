import AdminLayout from "../../Layouts/AdminLayout";
import { Head, useForm, router, Link } from "@inertiajs/react";
import {
    Plus,
    Inbox,
    Eye,
    Archive,
    FileText,
    Search,
    Calendar,
    Filter,
    CheckCircle,
    User,
    Info
} from "lucide-react";
import { useState } from "react";
import Swal from "sweetalert2";

export default function Index({
    auth,
    surats = [],
    kasi = [],
    filters = {}
}) {
    const { data: filterData, setData: setFilterData, get } = useForm({
        start_date: filters.start_date || "",
        end_date: filters.end_date || "",
        tab: filters.tab || "aktif",
    });

    const [openModal, setOpenModal] = useState(false);
    const [selectedSurat, setSelectedSurat] = useState(null);
    const [openPicModal, setOpenPicModal] = useState(false);

    const handleFilter = (e) => {
        e.preventDefault();
        get(route('bidang.surat-masuk.index'), {
            preserveState: true,
        });
    };

    const handleTabChange = (newTab) => {
        setFilterData("tab", newTab);
        router.get(route('bidang.surat-masuk.index'), { ...filters, tab: newTab }, {
            preserveState: true,
        });
    };

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        surat_masuk_id: "",
        laporan_hasil: "",
        file_lampiran: null,
    });

    const {
        data: picData,
        setData: setPicData,
        post: postPic,
        processing: processingPic,
        errors: picErrors,
    } = useForm({
        pic_user_id: "",
    });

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
            <Head title="Surat Masuk Bidang" />

            <div className="p-6">
                {/* HEADER */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Surat Masuk Bidang
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Monitoring alur kerja surat masuk di {auth.user.bidang?.nama_bidang || "Bidang"}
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
                                    router.get(route('bidang.surat-masuk.index'), { tab: filterData.tab });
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
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">PIC</th>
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
                                            <td className="px-6 py-4 text-gray-600 font-medium">
                                                {surat.nama_pengirim}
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
                                                {surat.pic ? (
                                                    <div className="text-sm">
                                                        <p className="font-bold text-blue-600">{surat.pic.name}</p>
                                                        <p className="text-[10px] text-gray-400">{surat.pic.jabatan}</p>
                                                    </div>
                                                ) : (
                                                    <span className="text-orange-500 text-xs italic font-medium">
                                                        Belum Ditunjuk
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    {/* Lihat Surat */}
                                                    <a
                                                        href={`/storage/${surat.file_surat}`}
                                                        target="_blank"
                                                        className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition"
                                                        title="Lihat Dokumen"
                                                    >
                                                        <Eye size={18} />
                                                    </a>

                                                    {/* Tombol Pilih PIC (Hanya untuk Kabid) */}
                                                    {auth.user.jabatan === "Kepala Bidang" && !surat.pic_user_id && filterData.tab === 'aktif' && (
                                                        <button
                                                            onClick={() => {
                                                                setSelectedSurat(surat);
                                                                setOpenPicModal(true);
                                                            }}
                                                            className="p-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-lg transition"
                                                            title="Tunjuk PIC"
                                                        >
                                                            <User size={18} />
                                                        </button>
                                                    )}

                                                    {/* Tombol Tindak Lanjut (Hanya untuk PIC/Kasi) */}
                                                    {auth.user.id == surat.pic_user_id && surat.status !== 'selesai' && filterData.tab === 'aktif' && (
                                                        <button
                                                            className="p-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-lg transition"
                                                            title="Input Laporan Tindak Lanjut"
                                                            onClick={() => {
                                                                setSelectedSurat(surat);
                                                                setData("surat_masuk_id", surat.id);
                                                                setOpenModal(true);
                                                            }}
                                                        >
                                                            <FileText size={18} />
                                                        </button>
                                                    )}

                                                    {/* Tombol Arsip (Hanya untuk Staff & status Selesai) */}
                                                    {auth.user.role === "Staff" && surat.status === 'selesai' && filterData.tab === 'aktif' && (
                                                        <button
                                                            className="p-2 bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white rounded-lg transition"
                                                            title="Arsipkan"
                                                            onClick={() => {
                                                                Swal.fire({
                                                                    title: "Arsipkan Surat?",
                                                                    text: "Pindahkan surat masuk ini ke tab arsip?",
                                                                    icon: "question",
                                                                    showCancelButton: true,
                                                                    confirmButtonColor: "#f59e0b",
                                                                    cancelButtonColor: "#6b7280",
                                                                    confirmButtonText: "Ya, Arsipkan!",
                                                                    cancelButtonText: "Batal"
                                                                }).then((result) => {
                                                                    if (result.isConfirmed) {
                                                                        router.post(`/arsip/${surat.id}`);
                                                                    }
                                                                });
                                                            }}
                                                        >
                                                            <Archive size={18} />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8" className="py-20 text-center">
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

            {/* MODALS (PIC & TINDAK LANJUT) - Keep original functionality */}
            {openPicModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-800">
                                Tunjuk Penanggung Jawab
                            </h2>
                            <button onClick={() => setOpenPicModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                        </div>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                postPic(route("surat.setPic", selectedSurat.id), {
                                    onSuccess: () => { setOpenPicModal(false); },
                                });
                            }}
                        >
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Kepala Seksi (Kasi)</label>
                                <select
                                    value={picData.pic_user_id}
                                    onChange={(e) => setPicData("pic_user_id", e.target.value)}
                                    className="w-full border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                                >
                                    <option value="">-- Pilih PIC --</option>
                                    {kasi.map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name} - {user.jabatan}
                                        </option>
                                    ))}
                                </select>
                                {picErrors.pic_user_id && <p className="text-red-500 mt-2 text-sm">{picErrors.pic_user_id}</p>}
                            </div>
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={() => setOpenPicModal(false)} className="px-5 py-2.5 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 font-medium">Batal</button>
                                <button type="submit" disabled={processingPic} className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-bold shadow-lg shadow-indigo-100">Simpan Penugasan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {openModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl w-full max-w-xl shadow-xl overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-4 border-b">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800">Laporan Tindak Lanjut</h2>
                                <p className="text-sm text-gray-500">Lengkapi hasil tindak lanjut surat ini.</p>
                            </div>
                            <button onClick={() => { setOpenModal(false); reset(); }} className="p-2 hover:bg-gray-100 rounded-lg">✕</button>
                        </div>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                post("/tindak_lanjut", {
                                    forceFormData: true,
                                    onSuccess: () => { reset(); setOpenModal(false); },
                                });
                            }}
                            className="p-6 space-y-5"
                        >
                            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                <p className="font-bold text-gray-800">{selectedSurat?.no_surat}</p>
                                <p className="text-xs text-gray-500 mt-1">Perihal: {selectedSurat?.perihal}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">Deskripsi Hasil</label>
                                <textarea
                                    rows="5"
                                    value={data.laporan_hasil}
                                    onChange={(e) => setData("laporan_hasil", e.target.value)}
                                    placeholder="Jelaskan ringkasan hasil tindak lanjut..."
                                    className="w-full border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                />
                                {errors.laporan_hasil && <p className="text-red-500 text-sm mt-1">{errors.laporan_hasil}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">Lampiran Bukti (Opsional)</label>
                                <input type="file" onChange={(e) => setData("file_lampiran", e.target.files[0])} className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50" />
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <button type="button" onClick={() => { setOpenModal(false); reset(); }} className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium">Batal</button>
                                <button type="submit" disabled={processing} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-100">Simpan Laporan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
