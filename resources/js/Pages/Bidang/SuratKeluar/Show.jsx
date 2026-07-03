import AdminLayout from "../../Layouts/AdminLayout";
import { Head, Link, useForm, router } from "@inertiajs/react";
import { 
    ArrowLeft, 
    Download, 
    Send, 
    CheckCircle, 
    AlertCircle, 
    Edit,
    User,
    Calendar,
    FileText,
    MapPin,
    MessageSquare
} from "lucide-react";
import { useState } from "react";
import Swal from "sweetalert2";

export default function Show({ auth, surat }) {
    const [showRevisiModal, setShowRevisiModal] = useState(false);
    const [revisiRole, setRevisiRole] = useState(null); // 'koordinator' or 'pimpinan'
    
    const { data, setData, post, processing, reset } = useForm({
        catatan_revisi: "",
        catatan_koordinator: "",
        catatan_pimpinan: "",
    });

    const handleAjukan = () => {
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
                router.post(route('surat-keluar-bidang.ajukan', surat.id));
            }
        });
    };

    const handleSetujuiKoordinator = () => {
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
                router.post(route('surat-keluar-bidang.setujui-koordinator', surat.id), {
                    catatan_koordinator: data.catatan_koordinator
                });
            }
        });
    };

    const handleSetujuiTte = () => {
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
                router.post(route('surat-keluar-bidang.setujui-tte', surat.id), {
                    catatan_pimpinan: data.catatan_pimpinan
                });
            }
        });
    };

    const handleRevisi = (e) => {
        e.preventDefault();
        const routeName = revisiRole === 'koordinator' 
            ? 'surat-keluar-bidang.revisi-koordinator' 
            : 'surat-keluar-bidang.revisi-pimpinan';
            
        post(route(routeName, surat.id), {
            onSuccess: () => {
                setShowRevisiModal(false);
                reset();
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
        };
        return statusMap[status] || "bg-gray-100 text-gray-700";
    };

    const formatStatus = (status) => {
        return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    return (
        <AdminLayout auth={auth}>
            <Head title={`Detail Surat - ${surat.perihal}`} />

            <div className="p-6 max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('surat-keluar-bidang.index')}
                            className="p-2 hover:bg-gray-100 rounded-full transition"
                        >
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">Detail Surat Keluar</h1>
                            <div className="flex items-center gap-2 mt-1">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(surat.status)}`}>
                                    {formatStatus(surat.status)}
                                </span>
                                <span className="text-gray-400 text-xs">•</span>
                                <span className="text-gray-500 text-xs">{surat.klasifikasi_surat?.kode} - {surat.klasifikasi_surat?.nama_klasifikasi}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {/* STAFF ACTIONS */}
                        {(surat.status === 'draft' || surat.status === 'revisi') && auth.user.role === 'Staff' && (
                            <>
                                <Link
                                    href={route('surat-keluar-bidang.edit', surat.id)}
                                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
                                >
                                    <Edit size={18} /> Edit
                                </Link>
                                <button
                                    onClick={handleAjukan}
                                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-sm"
                                >
                                    <Send size={18} /> Ajukan
                                </button>
                            </>
                        )}

                        {/* KOORDINATOR ACTIONS */}
                        {surat.status === 'diajukan' && auth.user.role === 'Koordinator Bidang' && (
                            <>
                                <button
                                    onClick={() => { setRevisiRole('koordinator'); setShowRevisiModal(true); }}
                                    className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition font-medium"
                                >
                                    <AlertCircle size={18} /> Revisi
                                </button>
                                <button
                                    onClick={handleSetujuiKoordinator}
                                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium shadow-sm"
                                >
                                    <CheckCircle size={18} /> Setujui
                                </button>
                            </>
                        )}

                        {/* PIMPINAN ACTIONS */}
                        {surat.status === 'disetujui_koordinator' && auth.user.role === 'Pimpinan' && (
                            <>
                                <button
                                    onClick={() => { setRevisiRole('pimpinan'); setShowRevisiModal(true); }}
                                    className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition font-medium"
                                >
                                    <AlertCircle size={18} /> Revisi
                                </button>
                                <button
                                    onClick={handleSetujuiTte}
                                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium shadow-sm"
                                >
                                    <CheckCircle size={18} /> Setujui & Beri TTE
                                </button>
                            </>
                        )}

                        {/* DOWNLOAD FINAL */}
                        {surat.file_final && (
                            <a
                                href={route('surat-keluar-bidang.download-final', surat.id)}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium shadow-sm"
                            >
                                <Download size={18} /> Download PDF
                            </a>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* MAIN CONTENT */}
                    <div className="lg:col-span-2 space-y-6">
                        {surat.catatan_revisi && (
                            <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
                                <h3 className="text-red-800 font-bold flex items-center gap-2 mb-2">
                                    <AlertCircle size={18} /> Catatan Revisi
                                </h3>
                                <p className="text-red-700 text-sm">{surat.catatan_revisi}</p>
                            </div>
                        )}

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50/50 px-6 py-4 border-b">
                                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                                    <FileText size={18} className="text-blue-600" /> Konten Surat
                                </h2>
                            </div>
                            <div className="p-6 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div className="space-y-1">
                                        <p className="text-gray-400">Metode Pembuatan</p>
                                        <p className="font-semibold text-gray-800">{surat.metode_pembuatan === 'upload' ? 'Upload Surat' : 'Form Sistem'}</p>
                                    </div>
                                    {surat.asal_surat_kode && (
                                        <div className="space-y-1">
                                            <p className="text-gray-400">Asal Surat</p>
                                            <p className="font-semibold text-gray-800">{surat.asal_surat_kode} ({surat.asal_surat_nama})</p>
                                        </div>
                                    )}
                                    <div className="space-y-1">
                                        <p className="text-gray-400">Tujuan Surat</p>
                                        <p className="font-semibold text-gray-800">{surat.tujuan_surat}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-gray-400">Sifat Surat</p>
                                        <p className="font-semibold text-gray-800">{surat.sifat_surat || '-'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-gray-400">Perihal</p>
                                        <p className="font-semibold text-gray-800">{surat.perihal}</p>
                                    </div>
                                    {surat.metode_pembuatan === 'upload' && surat.file_surat_upload && (
                                        <div className="space-y-1">
                                            <p className="text-gray-400">File Upload</p>
                                            <a href={`/storage/${surat.file_surat_upload}`} target="_blank" className="font-semibold text-blue-600 underline">
                                                {surat.file_upload_original_name}
                                            </a>
                                        </div>
                                    )}
                                </div>

                                {surat.metode_pembuatan !== 'upload' && (
                                    <>
                                        <div className="border-t pt-4">
                                            <p className="text-gray-400 text-sm mb-2 italic">Salam Pembuka:</p>
                                            <p className="text-gray-800 font-medium">{surat.salam_pembuka}</p>
                                        </div>

                                        <div className="border-t pt-4">
                                            <p className="text-gray-400 text-sm mb-2 italic">Isi Surat:</p>
                                            <div className="text-gray-800 leading-relaxed whitespace-pre-wrap bg-gray-50 p-4 rounded-xl border border-gray-100">
                                                {surat.isi_surat}
                                            </div>
                                        </div>

                                        <div className="border-t pt-4">
                                            <p className="text-gray-400 text-sm mb-2 italic">Salam Penutup:</p>
                                            <p className="text-gray-800 font-medium">{surat.salam_penutup}</p>
                                        </div>

                                        {surat.tembusan && (
                                            <div className="border-t pt-4">
                                                <p className="text-gray-400 text-sm mb-2 italic">Tembusan:</p>
                                                <div className="text-gray-800 whitespace-pre-wrap text-sm">
                                                    {surat.tembusan}
                                                </div>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* SIDEBAR INFO */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50/50 px-6 py-4 border-b">
                                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                                    <MessageSquare size={18} className="text-blue-600" /> Informasi Metadata
                                </h2>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex gap-3">
                                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg h-fit">
                                        <User size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400">Pembuat</p>
                                        <p className="text-sm font-semibold text-gray-800">{surat.creator?.name}</p>
                                        <p className="text-[10px] text-gray-500">{surat.bidang?.nama_bidang}</p>
                                    </div>
                                </div>

                                {surat.asal_surat_kode && (
                                    <div className="flex gap-3">
                                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg h-fit">
                                            <MapPin size={18} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Asal Surat</p>
                                            <p className="text-sm font-semibold text-gray-800">{surat.asal_surat_kode}</p>
                                            <p className="text-[10px] text-gray-500">{surat.asal_surat_nama}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="flex gap-3">
                                    <div className="p-2 bg-orange-50 text-orange-600 rounded-lg h-fit">
                                        <Calendar size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400">Tanggal Pengajuan</p>
                                        <p className="text-sm font-semibold text-gray-800">
                                            {new Date(surat.created_at).toLocaleDateString('id-ID', {
                                                day: '2-digit',
                                                month: 'long',
                                                year: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                </div>

                                {surat.no_surat_resmi && (
                                    <div className="flex gap-3">
                                        <div className="p-2 bg-green-50 text-green-600 rounded-lg h-fit">
                                            <FileText size={18} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Nomor Surat Resmi</p>
                                            <p className="text-sm font-bold text-green-700">{surat.no_surat_resmi}</p>
                                        </div>
                                    </div>
                                )}

                                {surat.tte_code && (
                                    <div className="flex gap-3">
                                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg h-fit">
                                            <CheckCircle size={18} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Kode TTE</p>
                                            <p className="text-[10px] font-mono bg-gray-50 p-1 border rounded">{surat.tte_code}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* FLOW APPROVAL */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50/50 px-6 py-4 border-b">
                                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                                    <CheckCircle size={18} className="text-blue-600" /> Riwayat Persetujuan
                                </h2>
                            </div>
                            <div className="p-6 space-y-6 relative">
                                <div className="absolute left-9 top-10 bottom-10 w-0.5 bg-gray-100"></div>

                                {/* Step 1: Draft */}
                                <div className="flex gap-4 relative">
                                    <div className={`z-10 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${surat.status !== 'revisi' ? 'bg-green-500 text-white' : 'bg-gray-300 text-white'}`}>
                                        1
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-800">Draft Dibuat</p>
                                        <p className="text-[10px] text-gray-400">{surat.creator?.name}</p>
                                    </div>
                                </div>

                                {/* Step 2: Koordinator */}
                                <div className="flex gap-4 relative">
                                    <div className={`z-10 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${surat.approved_koordinator_at ? 'bg-green-500 text-white' : (surat.status === 'diajukan' ? 'bg-blue-500 text-white animate-pulse' : 'bg-gray-200 text-gray-400')}`}>
                                        2
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-800">Persetujuan Koordinator</p>
                                        {surat.approved_koordinator_at ? (
                                            <p className="text-[10px] text-gray-400">Disetujui oleh {surat.pic?.name} pada {new Date(surat.approved_koordinator_at).toLocaleString('id-ID')}</p>
                                        ) : (
                                            <p className="text-[10px] text-gray-400 italic">Menunggu persetujuan...</p>
                                        )}
                                    </div>
                                </div>

                                {/* Step 3: Pimpinan */}
                                <div className="flex gap-4 relative">
                                    <div className={`z-10 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${surat.approved_pimpinan_at ? 'bg-green-500 text-white' : (surat.status === 'disetujui_koordinator' ? 'bg-blue-500 text-white animate-pulse' : 'bg-gray-200 text-gray-400')}`}>
                                        3
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-800">Persetujuan Pimpinan & TTE</p>
                                        {surat.approved_pimpinan_at ? (
                                            <p className="text-[10px] text-gray-400">Disetujui oleh {surat.pimpinan?.name} pada {new Date(surat.approved_pimpinan_at).toLocaleString('id-ID')}</p>
                                        ) : (
                                            <p className="text-[10px] text-gray-400 italic">Menunggu TTE...</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* MODAL REVISI */}
            {showRevisiModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="px-6 py-4 border-b flex items-center justify-between bg-red-50/50">
                            <div>
                                <h2 className="text-lg font-bold text-red-800">Minta Revisi Surat</h2>
                                <p className="text-xs text-red-600">Berikan catatan apa yang perlu diperbaiki oleh staff.</p>
                            </div>
                            <button
                                onClick={() => setShowRevisiModal(false)}
                                className="p-2 hover:bg-gray-200 rounded-full transition text-gray-400"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleRevisi} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Catatan Revisi <span className="text-red-500">*</span></label>
                                <textarea
                                    required
                                    value={data.catatan_revisi}
                                    onChange={(e) => setData("catatan_revisi", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-red-500 outline-none transition"
                                    placeholder="Jelaskan bagian mana yang harus diperbaiki..."
                                    rows="5"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <button
                                    type="button"
                                    onClick={() => setShowRevisiModal(false)}
                                    className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition font-medium"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl transition font-semibold shadow-md disabled:opacity-50"
                                >
                                    {processing ? "Mengirim..." : "Kirim Revisi"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
