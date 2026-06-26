import { useForm } from "@inertiajs/react";
import Swal from "sweetalert2";
import { X } from "lucide-react";

export default function AddBidangModal({
    openModal,
    setOpenModal,
}) {

    const {
        data,
        setData,
        post,
        processing,
        reset,
        errors,
    } = useForm({
        nama_bidang: "",
        kode_bidang: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post("/bidang", {

            onSuccess: () => {

                reset();
                setOpenModal(false);

                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Bidang berhasil ditambahkan",
                    timer: 2000,
                    showConfirmButton: false,
                });
            },

            onError: () => {

                Swal.fire({
                    icon: "error",
                    title: "Gagal!",
                    text: "Terjadi kesalahan",
                });
            },
        });
    };

    if (!openModal) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">

                {/* HEADER */}
                <div className="flex items-center justify-between px-6 py-4 border-b">

                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Tambah Bidang
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Tambahkan bidang baru
                        </p>
                    </div>

                    <button
                        onClick={() => setOpenModal(false)}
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
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            placeholder="Contoh: Keuangan"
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
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            placeholder="Contoh: PENDAS-003"
                        />

                        {errors.kode_bidang && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.kode_bidang}
                            </p>
                        )}
                    </div>

                    {/* BUTTON */}
                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={() => setOpenModal(false)}
                            className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
                        >
                            {processing
                                ? "Menyimpan..."
                                : "Simpan"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}