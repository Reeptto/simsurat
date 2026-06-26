import { useEffect } from "react";
import { useForm } from "@inertiajs/react";
import Swal from "sweetalert2";
import { X } from "lucide-react";

export default function EditBidangModal({
    openModal,
    setOpenModal,
    bidang,
}) {

    const {
        data,
        setData,
        put,
        processing,
        reset,
        errors,
    } = useForm({
        nama_bidang: "",
        kode_bidang: "",
    });

    useEffect(() => {

        if (bidang) {

            setData({
                nama_bidang:
                    bidang.nama_bidang || "",
                kode_bidang:
                    bidang.kode_bidang || ""
            });
        }

    }, [bidang]);

    const submit = (e) => {

        e.preventDefault();

        put(`/bidang/${bidang.id}`, {

            onSuccess: () => {

                reset();
                setOpenModal();

                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Bidang berhasil diupdate",
                    timer: 2000,
                    showConfirmButton: false,
                });
            },

            onError: () => {

                Swal.fire({
                    icon: "error",
                    title: "Gagal!",
                    text: "Gagal mengupdate bidang",
                });
            },
        });
    };

    if (!openModal || !bidang) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">

                {/* HEADER */}
                <div className="flex items-center justify-between px-6 py-4 border-b">

                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Edit Bidang
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Ubah data bidang
                        </p>
                    </div>

                    <button
                        onClick={() => setOpenModal()}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* FORM */}
                <form
                    onSubmit={submit}
                    className="p-6 space-y-5"
                >

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Nama Bidang
                        </label>

                        <input
                            type="text"
                            value={data.nama_bidang}
                            onChange={(e) =>
                                setData(
                                    "nama_bidang",
                                    e.target.value
                                )
                            }
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                        />
                        <label className="block text-sm font-medium mb-2">
                            Kode Bidang
                        </label>

                        <input
                            type="text"
                            value={data.kode_bidang}
                            onChange={(e) =>
                                setData(
                                    "kode_bidang",
                                    e.target.value
                                )
                            }
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                        />

                        {errors.nama_bidang && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.nama_bidang}
                            </p>
                        )}
                    </div>

                    {/* BUTTON */}
                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={() => setOpenModal()}
                            className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg"
                        >
                            {processing
                                ? "Menyimpan..."
                                : "Update"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}