import AdminLayout from "../Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { ArrowLeft, FileText, User, Calendar, MessageSquare, Info } from "lucide-react";

export default function Show({ auth, suratMasuk }) {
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

    return (
        <AdminLayout auth={auth}>
            <Head title={`Detail Surat Masuk - ${suratMasuk.no_surat}`} />

            <div className="p-6 max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-6">
                    <Link
                        href={route('surat_masuk.index')}
                        className="p-2 hover:bg-gray-100 rounded-full transition"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Detail Surat Masuk</h1>
                        <p className="text-gray-500">Informasi lengkap data surat masuk.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50/50 px-6 py-4 border-b">
                                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                                    <FileText size={18} className="text-blue-600" /> Informasi Surat
                                </h2>
                            </div>
                            <div className="p-6 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Nomor Surat</p>
                                        <p className="text-lg font-bold text-gray-800">{suratMasuk.no_surat}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Tanggal Surat</p>
                                        <p className="font-semibold text-gray-800">
                                            {new Date(suratMasuk.tgl_pengirim).toLocaleDateString('id-ID', {
                                                day: '2-digit',
                                                month: 'long',
                                                year: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                    <div className="space-y-1 md:col-span-2">
                                        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Perihal</p>
                                        <p className="font-semibold text-gray-800">{suratMasuk.perihal}</p>
                                    </div>
                                </div>

                                <div className="border-t pt-6">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="space-y-1">
                                            <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">File Lampiran</p>
                                            <div className="flex items-center gap-2 text-blue-600 font-semibold italic underline">
                                                <FileText size={16} />
                                                <a href={`/storage/${suratMasuk.file_surat}`} target="_blank">Lihat Dokumen PDF</a>
                                            </div>
                                        </div>
                                        <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${getStatusColor(suratMasuk.status)}`}>
                                            {formatStatus(suratMasuk.status)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50/50 px-6 py-4 border-b">
                                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                                    <User size={18} className="text-blue-600" /> Informasi Pengirim
                                </h2>
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Nama Pengirim</p>
                                    <p className="font-bold text-gray-800">{suratMasuk.nama_pengirim}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Instansi/Asal</p>
                                    <p className="text-sm font-semibold text-gray-600">{suratMasuk.asal_pengirim}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50/50 px-6 py-4 border-b">
                                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                                    <Info size={18} className="text-blue-600" /> Log Sistem
                                </h2>
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Diregistrasi Pada</p>
                                    <p className="text-xs font-semibold text-gray-600">
                                        {new Date(suratMasuk.created_at).toLocaleString('id-ID')}
                                    </p>
                                </div>
                                {suratMasuk.current_handler && (
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Handler Saat Ini</p>
                                        <p className="text-xs font-semibold text-gray-600">{suratMasuk.current_handler.name}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
