import AdminLayout from "../Layouts/AdminLayout";
import { Head, useForm, router } from "@inertiajs/react";
import { FileText, Download, Search, Inbox, Calendar } from "lucide-react";

export default function Index({ auth, initialData = [], filters = {}, bidangs = [] }) {
    const { data, setData, get, processing, errors } = useForm({
        tipe_surat: filters.tipe_surat || "masuk",
        format: "pdf",
        start_date: filters.start_date || "",
        end_date: filters.end_date || "",
        bidang_id: filters.bidang_id || "",
    });

    const isAdmin = ["Admin", "Super Admin"].includes(auth.user.role);

    const handleFilter = (e) => {
        e.preventDefault();
        router.get(route("rekapitulasi.index"), {
            tipe_surat: data.tipe_surat,
            start_date: data.start_date,
            end_date: data.end_date,
            bidang_id: data.bidang_id,
        }, {
            preserveState: true,
            replace: true
        });
    };

    const handleExport = (e) => {
        e.preventDefault();
        const queryParams = new URLSearchParams({
            tipe_surat: data.tipe_surat,
            format: data.format,
            start_date: data.start_date,
            end_date: data.end_date,
            bidang_id: data.bidang_id,
        }).toString();
        
        window.open(`${route("rekapitulasi.export")}?${queryParams}`, "_blank");
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Rekapitulasi Data Surat" />

            <div className="p-6">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Rekapitulasi Data Surat
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Monitoring dan buat laporan rekapitulasi data surat masuk dan keluar
                    </p>
                </div>

                {/* FILTER CARD */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                    <form onSubmit={handleFilter} className="flex flex-wrap items-end gap-4">
                        <div className="flex-1 min-w-[200px]">
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                Tipe Surat
                            </label>
                            <select
                                value={data.tipe_surat}
                                onChange={(e) => setData("tipe_surat", e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 transition"
                            >
                                <option value="masuk">Surat Masuk</option>
                                <option value="keluar">Surat Keluar</option>
                            </select>
                        </div>

                        {isAdmin && (
                            <div className="flex-1 min-w-[200px]">
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Filter Bidang
                                </label>
                                <select
                                    value={data.bidang_id}
                                    onChange={(e) => setData("bidang_id", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 transition"
                                >
                                    <option value="">Semua Bidang</option>
                                    {bidangs.map((b) => (
                                        <option key={b.id} value={b.id}>
                                            {b.nama_bidang}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="flex-1 min-w-[200px]">
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                Tanggal Mulai
                            </label>
                            <input
                                type="date"
                                value={data.start_date}
                                onChange={(e) => setData("start_date", e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 transition"
                                required
                            />
                        </div>

                        <div className="flex-1 min-w-[200px]">
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                Tanggal Selesai
                            </label>
                            <input
                                type="date"
                                value={data.end_date}
                                onChange={(e) => setData("end_date", e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 transition"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 transition shadow-lg shadow-blue-100"
                        >
                            <Search size={18} />
                            Filter Data
                        </button>
                    </form>
                </div>

                {/* EXPORT OPTIONS */}
                {initialData.length > 0 && (
                    <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 mb-6 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-500 rounded-lg text-white">
                                <FileText size={20} />
                            </div>
                            <div>
                                <p className="font-semibold text-emerald-900">Data Terfilter Ditemukan</p>
                                <p className="text-sm text-emerald-700">Terdapat {initialData.length} data surat yang siap diekspor.</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <select
                                value={data.format}
                                onChange={(e) => setData("format", e.target.value)}
                                className="border border-emerald-200 rounded-xl px-4 py-2 bg-white text-sm focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="pdf">Format PDF</option>
                                <option value="excel">Format Excel</option>
                            </select>
                            
                            <button
                                onClick={handleExport}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-xl flex items-center gap-2 transition shadow-md"
                            >
                                <Download size={18} />
                                Unduh Laporan
                            </button>
                        </div>
                    </div>
                )}

                {/* DATA TABLE */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">No</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Bidang</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tanggal</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">No. Surat</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        {data.tipe_surat === "masuk" ? "Asal Pengirim" : "Tujuan Surat"}
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Perihal</th>
                                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">File</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {initialData.length > 0 ? (
                                    initialData.map((item, index) => (
                                        <tr key={item.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                {index + 1}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-[10px] font-bold uppercase">
                                                    {data.tipe_surat === "masuk" 
                                                        ? (item.pic?.bidang?.nama_bidang || "-")
                                                        : (item.bidang?.nama_bidang || "-")
                                                    }
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                <div className="flex items-center gap-2">
                                                    <Calendar size={14} className="text-gray-400" />
                                                    {data.tipe_surat === "masuk" 
                                                        ? new Date(item.tgl_pengirim).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
                                                        : new Date(item.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
                                                    }
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                                                {data.tipe_surat === "masuk" 
                                                    ? item.no_surat 
                                                    : (item.no_surat_resmi || <span className="text-gray-400 italic font-normal text-xs">Belum Resmi</span>)
                                                }
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                {data.tipe_surat === "masuk" ? item.asal_pengirim : item.tujuan_surat}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                                                {item.perihal}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <a
                                                    href={`/storage/${data.tipe_surat === "masuk" ? item.file_surat : item.file_final}`}
                                                    target="_blank"
                                                    className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-medium"
                                                >
                                                    <FileText size={16} />
                                                    <span className="text-xs uppercase">Lihat</span>
                                                </a>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="py-20 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <Inbox size={48} className="mb-4 stroke-[1.5]" />
                                                <p className="text-lg font-medium">Belum ada data ditampilkan</p>
                                                <p className="text-sm">Pilih tipe surat dan rentang tanggal untuk memulai pencarian.</p>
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
