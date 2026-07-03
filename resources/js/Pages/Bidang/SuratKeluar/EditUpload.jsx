import AdminLayout from "../../Layouts/AdminLayout";
import { Head, useForm, Link, router } from "@inertiajs/react";
import { Copy, AlertCircle, Send, Trash2 } from "lucide-react";
import Swal from "sweetalert2";

export default function EditUpload({ auth, surat }) {
    const { data, setData, post, put, processing, errors } = useForm({
        file_surat: null,
    });

    const copyToClipboard = () => {
        navigator.clipboard.writeText(surat.no_surat_resmi);
        alert("Nomor surat berhasil disalin!");
    };

    const handleUpload = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('file_surat', data.file_surat);
        router.post(route('surat-keluar-bidang.upload.update', surat.id), formData);
    };

    const handleAjukan = () => {
        Swal.fire({
            title: "Ajukan Surat?",
            text: "Ajukan surat ini untuk diproses?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Ya, Ajukan!",
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('surat-keluar-bidang.ajukan', surat.id));
            }
        });
    };

    const handleBatal = () => {
        Swal.fire({
            title: "Batalkan Surat?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, Batalkan!",
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('surat-keluar-bidang.batal', surat.id));
            }
        });
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Edit Upload Surat" />

            <div className="p-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Edit Upload Surat</h1>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-gray-500 font-bold uppercase">No Surat Resmi</label>
                                <div className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
                                    {surat.no_surat_resmi}
                                    <button onClick={copyToClipboard} className="text-gray-400 hover:text-gray-600"><Copy size={16}/></button>
                                </div>
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 font-bold uppercase">Asal Surat</label>
                                <div className="text-gray-800 font-semibold">{surat.asal_surat_kode ? `${surat.asal_surat_kode} (${surat.asal_surat_nama})` : '-'}</div>
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 font-bold uppercase">Perihal</label>
                                <div className="text-gray-800">{surat.perihal}</div>
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 font-bold uppercase">Tujuan</label>
                                <div className="text-gray-800">{surat.tujuan_surat}</div>
                            </div>
                        </div>

                        <div className="bg-amber-50 p-4 rounded-xl text-amber-800 flex gap-3">
                            <AlertCircle className="shrink-0" size={20} />
                            <div>
                                <h4 className="font-bold text-sm">Instruksi</h4>
                                <p className="text-sm">
                                    Masukkan nomor surat ini ke dokumen surat yang dibuat di luar sistem, 
                                    lalu upload file surat dalam format PDF.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-lg mb-4">Upload File PDF</h3>
                    
                    {surat.file_surat_upload && (
                        <div className="mb-4 text-sm text-green-700 font-medium">
                            File sudah diupload: {surat.file_upload_original_name}
                        </div>
                    )}

                    <form onSubmit={handleUpload} className="space-y-4">
                        <input 
                            type="file" 
                            accept="application/pdf"
                            onChange={(e) => setData("file_surat", e.target.files[0])}
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            required={!surat.file_surat_upload}
                        />
                        {errors.file_surat && <div className="text-red-500 text-xs">{errors.file_surat}</div>}
                        
                        <div className="flex flex-wrap gap-3">
                            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold" disabled={processing}>
                                Simpan Upload
                            </button>
                            
                            {surat.file_surat_upload && (
                                <>
                                    <Link 
                                        href={route('surat-keluar-bidang.stamp-layout', surat.id)} 
                                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
                                    >
                                        Atur Posisi TTE/QR
                                    </Link>
                                    
                                    <button 
                                        type="button" 
                                        onClick={handleAjukan} 
                                        disabled={!surat.stamp_positions}
                                        className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 text-white ${surat.stamp_positions ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}
                                        title={!surat.stamp_positions ? "Harap atur posisi TTE/QR terlebih dahulu" : ""}
                                    >
                                        <Send size={16}/> Ajukan
                                    </button>
                                </>
                            )}

                            <button type="button" onClick={handleBatal} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2">
                                <Trash2 size={16}/> Batalkan
                            </button>
                            
                            <Link href={route('surat-keluar-bidang.index')} className="text-gray-600 hover:text-gray-800 px-4 py-2 font-medium">Kembali</Link>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
