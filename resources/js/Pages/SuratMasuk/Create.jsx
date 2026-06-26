import { Head, router, useForm } from "@inertiajs/react";
import Swal from "sweetalert2";
import { useRef, useState } from "react";

import AdminLayout from "../Layouts/AdminLayout";

import {
        UploadCloud,
        FileText,
        X,
} from "lucide-react";

export default function Create({ auth, users }) {

    const {
        data,
        setData,    
        post,
        processing,
        errors,
 
        progress,
    } = useForm({
        current_handler_id: "",
        nama_pengirim: "",
        asal_pengirim: "",
        tgl_pengirim: "",
        no_surat: "",
        perihal: "",
        file_surat: null,
    });

    const fileInputRef = useRef(null);
    const [dragActive, setDragActive] = useState(false);

    const submit = (e) => {

        e.preventDefault();

        post("/surat_masuk", {

            forceFormData: true,

            onSuccess: () => {

                Swal.fire({
                    icon: "success",
                    title: "Berhasil",
                    text: "Surat berhasil diregistrasi",
                    timer: 2000,
                    showConfirmButton: false,
                });

                setTimeout(() => {
                    router.visit('/surat_masuk')
                }, 1500)

            },

            onError: () => {

                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Terjadi kesalahan",
                });
            },
        });
    };

    return (
        <AdminLayout auth={auth}>

            <Head title="Registrasi Surat Masuk" />

            <div className="p-6">

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                    {/* HEADER */}
                    <div className="mb-6">

                        <h1 className="text-2xl font-bold text-gray-800">
                            Registrasi Surat Masuk
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Input data surat masuk ke sistem
                        </p>
                    </div>

                    {/* FORM */}
                    <form
                        onSubmit={submit}
                        className="space-y-5" 
                    >

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            {/* NAMA PENGIRIM */}
                            <div>

                                <label className="block mb-1.5 text-sm font-medium text-gray-700">
                                    Nama Pengirim
                                </label>

                                <input
                                    type="text"
                                    value={data.nama_pengirim}
                                    onChange={(e) =>
                                        setData(
                                            "nama_pengirim",
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full border border-gray-300
                                        rounded-lg px-3 py-2.5 text-sm
                                        focus:ring-2 focus:ring-blue-400
                                        focus:border-blue-400
                                        focus:outline-none
                                    "
                                />

                                {errors.nama_pengirim && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.nama_pengirim}
                                    </p>
                                )}
                            </div>

                            {/* ASAL PENGIRIM */}
                            <div>

                                <label className="block mb-1.5 text-sm font-medium text-gray-700">
                                    Asal Pengirim
                                </label>

                                <input
                                    type="text"
                                    value={data.asal_pengirim}
                                    onChange={(e) =>
                                        setData(
                                            "asal_pengirim",
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full border border-gray-300
                                        rounded-lg px-3 py-2.5 text-sm
                                        focus:ring-2 focus:ring-blue-400
                                        focus:border-blue-400
                                        focus:outline-none
                                    "
                                />
                            </div>

                            {/* TANGGAL */}
                            <div>

                                <label className="block mb-1.5 text-sm font-medium text-gray-700">
                                    Tanggal Pengirim
                                </label>

                                <input
                                    type="date"
                                    value={data.tgl_pengirim}
                                    onChange={(e) =>
                                        setData(
                                            "tgl_pengirim",
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full border border-gray-300
                                        rounded-lg px-3 py-2.5 text-sm
                                        focus:ring-2 focus:ring-blue-400
                                        focus:border-blue-400
                                        focus:outline-none
                                    "
                                />
                            </div>

                            {/* NOMOR SURAT */}
                            <div>

                                <label className="block mb-1.5 text-sm font-medium text-gray-700">
                                    Nomor Surat
                                </label>

                                <input
                                    type="text"
                                    value={data.no_surat}
                                    onChange={(e) =>
                                        setData(
                                            "no_surat",
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full border border-gray-300
                                        rounded-lg px-3 py-2.5 text-sm
                                        focus:ring-2 focus:ring-blue-400
                                        focus:border-blue-400
                                        focus:outline-none
                                    "
                                />
                            </div>


                            {/* PERIHAL */}
                            <div className="md:col-span-2">

                                <label className="block mb-1.5 text-sm font-medium text-gray-700">
                                    Perihal
                                </label>

                                <textarea
                                    rows="3"
                                    value={data.perihal}
                                    onChange={(e) =>
                                        setData(
                                            "perihal",
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full border border-gray-300
                                        rounded-lg px-3 py-2.5 text-sm
                                        resize-none
                                        focus:ring-2 focus:ring-blue-400
                                        focus:border-blue-400
                                        focus:outline-none
                                    "
                                />

                                {errors.perihal && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.perihal}
                                    </p>
                                )}
                            </div>

    

                            {/* FILE UPLOAD */}
                            <div className="md:col-span-2">

                                <label className="block mb-2 text-sm font-medium text-gray-700">
                                    Upload Surat PDF
                                </label>

                                <div
                                    onClick={() => fileInputRef.current.click()}
                                    onDragOver={(e) => {
                                        e.preventDefault();
                                        setDragActive(true);
                                    }}
                                    onDragLeave={() => setDragActive(false)}
                                    onDrop={(e) => {

                                        e.preventDefault();

                                        setDragActive(false);

                                        const file = e.dataTransfer.files[0];

                                        if (file) {
                                            setData("file_surat", file);
                                        }
                                    }}
                                    className={`
                                        border-2 border-dashed
                                        rounded-2xl p-8
                                        text-center cursor-pointer
                                        transition

                                        ${
                                            dragActive
                                                ? "border-blue-500 bg-blue-50"
                                                : "border-gray-300 hover:border-blue-400"
                                        }
                                    `}
                                >

                                    <input
                                        type="file"
                                        accept=".pdf"
                                        ref={fileInputRef}
                                        className="hidden"
                                        onChange={(e) =>
                                            setData(
                                                "file_surat",
                                                e.target.files[0]
                                            )
                                        }
                                    />

                                    <div className="flex justify-center mb-3">

                                        <div
                                            className="
                                                w-14 h-14 rounded-full
                                                bg-blue-100 text-blue-600
                                                flex items-center justify-center
                                            "
                                        >
                                            <UploadCloud size={26} />
                                        </div>
                                    </div>

                                    <h3 className="font-semibold text-gray-700">
                                        Drag files here
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1">
                                        atau klik untuk upload file PDF
                                    </p>

                                    {data.file_surat && (

                                        <div
                                            className="
                                                mt-5 bg-gray-50 border
                                                rounded-xl px-4 py-3
                                                flex items-center gap-3">

                                            <div
                                                className="
                                                    w-10 h-10 rounded-lg
                                                    bg-red-100 text-red-500
                                                    flex items-center justify-center">
                                            
                                                <FileText size={18} />
                                            </div>

                                            <div className="text-left">

                                                <p className="text-sm font-medium text-gray-700">
                                                    {data.file_surat.name}
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    {(
                                                        data.file_surat.size /
                                                        1024 /
                                                        1024
                                                    ).toFixed(2)} MB
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* PROGRESS */}
                                {progress && (

                                    <div className="mt-3">

                                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">

                                            <div
                                                className="
                                                    bg-blue-500 h-full
                                                    transition-all duration-300
                                                "
                                                style={{
                                                    width: `${progress.percentage}%`,
                                                }}
                                            />
                                        </div>

                                        <p className="text-xs text-gray-500 mt-1">
                                            Uploading {progress.percentage}%
                                        </p>
                                    </div>
                                )}

                                {errors.file_surat && (
                                    <p className="text-red-500 text-xs mt-2">
                                        {errors.file_surat}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* BUTTON */}
                        <div className="flex justify-end pt-2">

                            <button
                                type="submit"
                                disabled={processing}
                                className="
                                    bg-blue-500 hover:bg-blue-600
                                    text-white px-5 py-2.5
                                    rounded-lg text-sm font-medium
                                    transition
                                "
                            >
                                {processing
                                    ? "Menyimpan..."
                                    : "Registrasi Surat"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}