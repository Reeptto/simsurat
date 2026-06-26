import AdminLayout from "../../Layouts/AdminLayout";
import { Head, useForm, router } from "@inertiajs/react";
import { useState } from "react";
import { Plus, Edit, Trash2, FileText, Check, X, CheckCircle, XCircle } from "lucide-react";
import Swal from "sweetalert2";

export default function Index({ auth, klasifikasiSurat }) {
    const [openModal, setOpenModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: "",
        kode: "",
        nama_klasifikasi: "",
        keterangan: "",
        is_active: true,
    });

    const openCreateModal = () => {
        setIsEdit(false);
        reset();
        setOpenModal(true);
    };

    const openEditModal = (item) => {
        setIsEdit(true);
        setData({
            id: item.id,
            kode: item.kode,
            nama_klasifikasi: item.nama_klasifikasi,
            keterangan: item.keterangan || "",
            is_active: item.is_active,
        });
        setOpenModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            put(route("klasifikasi-surat.update", data.id), {
                onSuccess: () => {
                    setOpenModal(false);
                    reset();
                },
            });
        } else {
            post(route("klasifikasi-surat.store"), {
                onSuccess: () => {
                    setOpenModal(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: "Apakah Anda yakin?",
            text: "Data klasifikasi surat ini akan dihapus secara permanen!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal"
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route("klasifikasi-surat.destroy", id));
            }
        });
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Kelola Nomor Surat (Klasifikasi)" />

            <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Kelola Nomor Surat
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Manajemen data klasifikasi kode nomor surat.
                        </p>
                    </div>

                    <button
                        onClick={openCreateModal}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl transition shadow-sm font-semibold"
                    >
                        <Plus size={18} />
                        Tambah Klasifikasi
                    </button>
                </div>

                {/* TABLE CARD */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">No</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Kode</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Nama Klasifikasi</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-600">Keterangan</th>
                                    <th className="px-6 py-4 text-center font-semibold text-gray-600">Status</th>
                                    <th className="px-6 py-4 text-center font-semibold text-gray-600">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {klasifikasiSurat.length > 0 ? (
                                    klasifikasiSurat.map((item, index) => (
                                        <tr key={item.id} className="hover:bg-gray-50/50 transition">
                                            <td className="px-6 py-4 text-gray-500">{index + 1}</td>
                                            <td className="px-6 py-4">
                                                <span className="font-bold text-gray-800 bg-gray-100 px-2 py-1 rounded-md">{item.kode}</span>
                                            </td>
                                            <td className="px-6 py-4 font-semibold text-gray-700">
                                                {item.nama_klasifikasi}
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">
                                                {item.keterangan || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                {item.is_active ? (
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                                                        <CheckCircle size={12} /> Aktif
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                                                        <XCircle size={12} /> Nonaktif
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        onClick={() => openEditModal(item)}
                                                        className="p-2 bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white rounded-lg transition"
                                                        title="Edit"
                                                    >
                                                        <Edit size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(item.id)}
                                                        className="p-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition"
                                                        title="Hapus"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="py-20 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <FileText size={48} className="opacity-20 mb-2" />
                                                <p className="text-lg font-medium">Belum ada data klasifikasi</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* MODAL */}
            {openModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50/50">
                            <h2 className="text-lg font-bold text-gray-800">
                                {isEdit ? "Edit Klasifikasi Surat" : "Tambah Klasifikasi Surat"}
                            </h2>
                            <button onClick={() => setOpenModal(false)} className="text-gray-400 hover:text-gray-600 transition">
                                <X size={20} />
                            </button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Kode Klasifikasi <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={data.kode}
                                    onChange={(e) => setData("kode", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                    placeholder="Contoh: 800.1.1"
                                    required
                                />
                                {errors.kode && <p className="text-red-500 text-xs mt-1">{errors.kode}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Klasifikasi <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={data.nama_klasifikasi}
                                    onChange={(e) => setData("nama_klasifikasi", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                    placeholder="Contoh: Kepegawaian Umum"
                                    required
                                />
                                {errors.nama_klasifikasi && <p className="text-red-500 text-xs mt-1">{errors.nama_klasifikasi}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Keterangan (Opsional)</label>
                                <textarea
                                    value={data.keterangan}
                                    onChange={(e) => setData("keterangan", e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                    placeholder="Deskripsi singkat mengenai klasifikasi ini..."
                                    rows="3"
                                />
                                {errors.keterangan && <p className="text-red-500 text-xs mt-1">{errors.keterangan}</p>}
                            </div>

                            <div className="flex items-center gap-2 pt-2">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    checked={data.is_active}
                                    onChange={(e) => setData("is_active", e.target.checked)}
                                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                                <label htmlFor="is_active" className="text-sm font-medium text-gray-700 cursor-pointer">
                                    Klasifikasi Aktif
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t mt-6">
                                <button
                                    type="button"
                                    onClick={() => setOpenModal(false)}
                                    className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition font-medium"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl transition font-semibold shadow-md disabled:opacity-50 flex items-center gap-2"
                                >
                                    <Check size={18} />
                                    {processing ? "Menyimpan..." : "Simpan"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
