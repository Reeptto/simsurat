import { Head, Link, router, useForm } from "@inertiajs/react";
import AdminLayout from "../Layouts/AdminLayout";
import {
    Plus,
    Inbox,
    Send,
    Eye,
    Archive,
    Calendar,
    FileText,
    History,
    Search,
    Filter,
    Trash2
} from "lucide-react";
import Swal from "sweetalert2";

export default function Index({ auth, suratMasuk = [], filters = {} }) {
    const { data, setData, get, processing } = useForm({
        start_date: filters.start_date || "",
        end_date: filters.end_date || "",
        tab: filters.tab || "aktif",
    });

    const handleFilter = (e) => {
        e.preventDefault();
        get(route('surat_masuk.index'), {
            preserveState: true,
        });
    };

    const handleTabChange = (newTab) => {
        setData("tab", newTab);
        router.get(route('surat_masuk.index'), { ...filters, tab: newTab }, {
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
                router.post(`/arsip/${id}`);
            }
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "baru":
                return "bg-blue-100 text-blue-700";
            case "diproses":
                return "bg-yellow-100 text-yellow-700";
            case "selesai":
                return "bg-green-100 text-green-700";
            case "diarsipkan":
                return "bg-amber-100 text-amber-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    const formatStatus = (status) => {
        return status.charAt(0).toUpperCase() + status.slice(1);
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: "Apakah Anda yakin?",
            text: "Data surat masuk ini akan dihapus secara permanen!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal"
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('surat_masuk.destroy', id));
            }
        });
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Surat Masuk" />

            <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Surat Masuk</h1>
                        <p className="text-gray-500 mt-1">Registrasi dan manajemen surat masuk resmi.</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            href={route('surat_masuk.create')}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition shadow-sm font-semibold"
                        >
                            <Plus size={18} />
                            Registrasi Surat Baru
                        </Link>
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
                                    router.get(route('surat_masuk.index'), { tab: data.tab });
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
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Pengirim</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">No Surat</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Perihal</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Tanggal</th>
                                    <th className="px-6 py-4 text-center font-semibold text-gray-600">Status</th>
                                    <th className="px-6 py-4 text-center font-semibold text-gray-600">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {suratMasuk.length > 0 ? (
                                    suratMasuk.map((surat, index) => (
                                        <tr key={surat.id} className="hover:bg-gray-50/50 transition">
                                            <td className="px-6 py-4 text-gray-500">{index + 1}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                                                        <Inbox size={14} />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-800">{surat.nama_pengirim}</p>
                                                        <p className="text-[10px] text-gray-500 uppercase">{surat.asal_pengirim}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-medium text-gray-700">
                                                {surat.no_surat}
                                            </td>
                                            <td className="px-6 py-4 text-gray-600 truncate max-w-xs">
                                                {surat.perihal}
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">
                                                {new Date(surat.tgl_pengirim).toLocaleDateString('id-ID')}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(surat.status)}`}>
                                                    {formatStatus(surat.status)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Link
                                                        href={route('surat_masuk.show', surat.id)}
                                                        className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition"
                                                        title="Detail"
                                                    >
                                                        <Eye size={16} />
                                                    </Link>

                                                    <a
                                                        href={`/storage/${surat.file_surat}`}
                                                        target="_blank"
                                                        className="p-2 bg-green-50 text-green-600 hover:bg-green-600 hover:text-white rounded-lg transition"
                                                        title="Lihat PDF"
                                                    >
                                                        <FileText size={16} />
                                                    </a>

                                                    {/* Arsip Action */}
                                                    {surat.status === 'selesai' && data.tab === 'aktif' && (
                                                        <button
                                                            onClick={() => handleArsip(surat.id)}
                                                            className="p-2 bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white rounded-lg transition"
                                                            title="Arsipkan"
                                                        >
                                                            <Archive size={16} />
                                                        </button>
                                                    )}

                                                    {data.tab === 'aktif' && (auth.user.role === 'Admin' || auth.user.role === 'Super Admin') && (
                                                        <button
                                                            onClick={() => handleDelete(surat.id)}
                                                            className="p-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition"
                                                            title="Hapus"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="px-6 py-20 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <Inbox size={48} className="mb-2 opacity-20" />
                                                <p className="text-lg font-medium">Tidak ada data surat masuk {data.tab === 'arsip' ? 'di arsip' : ''}</p>
                                                {data.tab === 'aktif' && (
                                                    <p className="text-sm">Klik tombol "Registrasi Surat Baru" untuk memulai.</p>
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
