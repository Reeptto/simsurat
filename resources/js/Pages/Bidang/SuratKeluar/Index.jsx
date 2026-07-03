import AdminLayout from "../../Layouts/AdminLayout";
import { Head, Link, router, useForm } from "@inertiajs/react";
import {
    Plus,
    FileText,
    CheckCircle,
    Trash2,
    Download,
    Eye,
    Inbox,
    Search,
    Filter,
    Edit,
    Send,
    AlertCircle,
    Archive,
    History,
    Calendar
} from "lucide-react";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";

export default function Index({ auth, suratKeluar = [], filters = {} }) {
    const { data, setData, get, processing } = useForm({
        start_date: filters.start_date || "",
        end_date: filters.end_date || "",
        tab: filters.tab || "aktif",
    });

    const handleFilter = (e) => {
        e.preventDefault();
        get(route('surat-keluar-bidang.index'), {
            preserveState: true,
        });
    };

    const handleTabChange = (newTab) => {
        setData("tab", newTab);
        router.get(route('surat-keluar-bidang.index'), { ...filters, tab: newTab }, {
            preserveState: true,
        });
    };

    const handleArsip = (id) => {
        Swal.fire({
            title: "Arsipkan Surat?",
            text: "Surat akan dipindahkan ke tab Arsip.",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#f59e0b",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, Arsipkan!",
            cancelButtonText: "Batal"
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('surat-keluar-bidang.arsip', id));
            }
        });
    };

    const getStatusBadge = (status) => {
        const statusMap = {
            draft: "bg-gray-100 text-gray-700",
            diajukan: "bg-blue-100 text-blue-700",
            disetujui_koordinator: "bg-purple-100 text-purple-700",
            revisi: "bg-red-100 text-red-700",
            resmi: "bg-green-100 text-green-700",
            diterbitkan: "bg-teal-100 text-teal-700",
            diarsipkan: "bg-amber-100 text-amber-700",
        };
        return statusMap[status] || "bg-gray-100 text-gray-700";
    };

    const formatStatus = (status) => {
        return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    const handleAjukan = (id) => {
        Swal.fire({
            title: "Ajukan Surat?",
            text: "Ajukan surat ini untuk diproses?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3b82f6",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, Ajukan!",
            cancelButtonText: "Batal"
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('surat-keluar-bidang.ajukan', id));
            }
        });
    };

    const handleSetujuiKoordinator = (id) => {
        Swal.fire({
            title: "Setujui Surat?",
            text: "Setujui surat ini sebagai Koordinator Bidang?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#8b5cf6",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, Setujui!",
            cancelButtonText: "Batal"
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('surat-keluar-bidang.setujui-koordinator', id));
            }
        });
    };

    const handleSetujuiDanTTE = (id) => {
        Swal.fire({
            title: "Setujui & Beri TTE?",
            text: "Nomor surat resmi akan digenerate secara otomatis.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#4f46e5",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, Setujui & TTE!",
            cancelButtonText: "Batal"
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('surat-keluar-bidang.setujui-tte', id));
            }
        });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: "Apakah Anda yakin?",
            text: "Data surat ini akan dihapus secara permanen!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal"
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('surat-keluar-bidang.destroy', id));
            }
        });
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Surat Keluar" />

            <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Surat Keluar</h1>
                        <p className="text-gray-500 mt-1">Kelola pengajuan dan penerbitan surat keluar resmi.</p>
                    </div>

                    <div className="flex items-center gap-2">
                        {(auth.user.role === 'Staff' || auth.user.role === 'Admin' || auth.user.role === 'Super Admin') && (
                            <Link
                                href={route('surat-keluar-bidang.upload.create')}
                                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition shadow-sm font-semibold"
                            >
                                <FileText size={18} />
                                Upload Surat
                            </Link>
                        )}
                    </div>
                </div>

                {/* TABS & FILTERS */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex bg-gray-100 p-1 rounded-xl w-fit">
                        <button
                            onClick={() => handleTabChange('aktif')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition ${data.tab === 'aktif' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <FileText size={16} />
                            Surat Aktif
                        </button>
                        <button
                            onClick={() => handleTabChange('arsip')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition ${data.tab === 'arsip' ? 'bg-white text-amber-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <Archive size={16} />
                            Arsip
                        </button>
                        <button
                            onClick={() => handleTabChange('batal')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition ${data.tab === 'batal' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <Trash2 size={16} />
                            Batal
                        </button>
                    </div>

                    <form onSubmit={handleFilter} className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="date"
                                    value={data.start_date}
                                    onChange={(e) => setData("start_date", e.target.value)}
                                    className="pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <span className="text-gray-400">s/d</span>
                            <div className="relative">
                                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="date"
                                    value={data.end_date}
                                    onChange={(e) => setData("end_date", e.target.value)}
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
                        {(data.start_date || data.end_date) && (
                            <button
                                type="button"
                                onClick={() => {
                                    setData({ ...data, start_date: "", end_date: "" });
                                    router.get(route('surat-keluar-bidang.index'), { tab: data.tab });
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
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Metode</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Tanggal</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">No Surat Resmi</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Tujuan & Perihal</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Bidang</th>
                                    <th className="px-6 py-4 text-center font-semibold text-gray-600">Status</th>
                                    <th className="px-6 py-4 text-center font-semibold text-gray-600">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {suratKeluar.length > 0 ? (
                                    suratKeluar.map((surat, index) => (
                                        <tr key={surat.id} className="hover:bg-gray-50/50 transition">
                                            <td className="px-6 py-4 text-gray-500">{index + 1}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded text-[10px] font-bold ${surat.metode_pembuatan === 'upload' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-700'}`}>
                                                    {surat.metode_pembuatan === 'upload' ? 'Upload Surat' : 'Form Sistem'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-700">
                                                {new Date(surat.created_at).toLocaleDateString('id-ID')}
                                            </td>
                                            <td className="px-6 py-4 font-medium text-gray-800">
                                                {surat.no_surat_resmi || <span className="text-gray-400 italic text-xs">Belum diterbitkan</span>}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-gray-800 font-semibold">{surat.tujuan_surat}</div>
                                                <div className="text-gray-500 text-xs truncate max-w-xs">{surat.perihal}</div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">
                                                <div>{surat.bidang?.nama_bidang || '-'}</div>
                                                {surat.asal_surat_kode && (
                                                    <div className="text-[10px] text-gray-400 mt-1 font-semibold">
                                                        Asal: {surat.asal_surat_kode}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(surat.status)}`}>
                                                    {formatStatus(surat.status)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Link
                                                        href={route('surat-keluar-bidang.show', surat.id)}
                                                        className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition"
                                                        title="Detail & Approval"
                                                    >
                                                        <Eye size={16} />
                                                    </Link>

                                                    {/* Edit Action (Form & Upload) */}
                                                    {(surat.status === 'draft' || surat.status === 'revisi') && (surat.creator_id === auth.user.id || auth.user.role === 'Admin' || auth.user.role === 'Super Admin') && (
                                                        <Link
                                                            href={surat.metode_pembuatan === 'upload' ? route('surat-keluar-bidang.upload.edit', surat.id) : route('surat-keluar-bidang.edit', surat.id)}
                                                            className="p-2 bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white rounded-lg transition"
                                                            title="Edit"
                                                        >
                                                            <Edit size={16} />
                                                        </Link>
                                                    )}

                                                    {/* Ajukan Action */}
                                                    {(surat.status === 'draft' || surat.status === 'revisi') && (surat.creator_id === auth.user.id || auth.user.role === 'Admin' || auth.user.role === 'Super Admin') && (
                                                        surat.metode_pembuatan === 'upload' ? (
                                                            <Link
                                                                href={route('surat-keluar-bidang.stamp-layout', surat.id)}
                                                                className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition flex items-center justify-center"
                                                                title="Atur Posisi TTE & Ajukan"
                                                            >
                                                                <Send size={16} />
                                                            </Link>
                                                        ) : (
                                                            <button
                                                                onClick={() => handleAjukan(surat.id)}
                                                                className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition"
                                                                title="Ajukan Surat"
                                                            >
                                                                <Send size={16} />
                                                            </button>
                                                        )
                                                    )}

                                                    {/* Koordinator Approval Action */}
                                                    {surat.status === 'diajukan' && auth.user.role === 'Koordinator Bidang' && (
                                                        <button
                                                            onClick={() => handleSetujuiKoordinator(surat.id)}
                                                            className="p-2 bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white rounded-lg transition"
                                                            title="Setujui Koordinator"
                                                        >
                                                            <CheckCircle size={16} />
                                                        </button>
                                                    )}

                                                    {/* Pimpinan Approval Action */}
                                                    {surat.status === 'disetujui_koordinator' && auth.user.role === 'Pimpinan' && (
                                                        <button
                                                            onClick={() => handleSetujuiDanTTE(surat.id)}
                                                            className="p-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-lg transition"
                                                            title="Setujui & Beri TTE"
                                                        >
                                                            <CheckCircle size={16} />
                                                        </button>
                                                    )}

                                                    {/* Arsip Action */}
                                                    {surat.status === 'resmi' && (auth.user.role === 'Staff' || auth.user.role === 'Admin' || auth.user.role === 'Super Admin') && (
                                                        <button
                                                            onClick={() => handleArsip(surat.id)}
                                                            className="p-2 bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white rounded-lg transition"
                                                            title="Arsipkan"
                                                        >
                                                            <Archive size={16} />
                                                        </button>
                                                    )}

                                                    {surat.file_final && (
                                                        <a
                                                            href={route('surat-keluar-bidang.download-final', surat.id)}
                                                            className="p-2 bg-green-50 text-green-600 hover:bg-green-600 hover:text-white rounded-lg transition"
                                                            title="Unduh PDF Resmi"
                                                        >
                                                            <Download size={16} />
                                                        </a>
                                                    )}

                                                    {/* Hapus / Batal Action */}
                                                    {(surat.status === 'draft' || surat.status === 'revisi') && (surat.creator_id === auth.user.id || auth.user.role === 'Admin' || auth.user.role === 'Super Admin') && (
                                                        surat.metode_pembuatan === 'upload' ? (
                                                            <button
                                                                onClick={() => {
                                                                    Swal.fire({ title: 'Batalkan Surat?', icon: 'warning', showCancelButton: true, confirmButtonText: 'Ya, Batalkan!' }).then((res) => { if (res.isConfirmed) router.post(route('surat-keluar-bidang.batal', surat.id)); });
                                                                }}
                                                                className="p-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition"
                                                                title="Batalkan"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        ) : (
                                                            <button
                                                                onClick={() => handleDelete(surat.id)}
                                                                className="p-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition"
                                                                title="Hapus"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        )
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8" className="px-6 py-20 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <Inbox size={48} className="mb-2 opacity-20" />
                                                <p className="text-lg font-medium">Tidak ada data surat keluar {data.tab === 'arsip' ? 'di arsip' : (data.tab === 'batal' ? 'yang dibatalkan' : '')}</p>
                                                {(auth.user.role === 'Staff' && data.tab === 'aktif') && (
                                                    <p className="text-sm">Klik tombol "Buat Surat Baru" atau "Upload Surat" untuk memulai.</p>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
