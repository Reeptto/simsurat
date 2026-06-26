import { useForm } from "@inertiajs/react";
import { X } from "lucide-react";
import Swal from "sweetalert2";

export default function CreateUserModal({
    openModal,
    setOpenModal,
    bidangs,
}) {
    const { data, setData, post, processing, reset, errors } = useForm({
        nip: "",
        name: "",
        email: "",
        jabatan: "",
        role: "",
        bidang_id: "",
        password: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post("/users", {
            onSuccess: () => {
                reset();
                setOpenModal(false);

                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "User berhasil ditambahkan",
                    timer: 2000,
                    showConfirmButton: false,
                });
            },

            onError: () => {
                Swal.fire({
                    icon: "error",
                    title: "Gagal!",
                    text: "Terjadi kesalahan saat menambah user",
                });
            }
        });
    };

    if (!openModal) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
                
                {/* HEADER */}
                <div className="flex items-center justify-between px-6 py-4 border-b">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Tambah User
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Tambahkan user baru ke sistem
                        </p>
                    </div>

                    <button
                        onClick={() => setOpenModal(false)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* FORM */}
                <form
                    onSubmit={submit}
                    className="p-6 space-y-5"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* NIP */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                NIP
                            </label>

                            <input
                                type="text"
                                value={data.nip}
                                onChange={(e) =>
                                    setData("nip", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            />

                            {errors.nip && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.nip}
                                </p>
                            )}
                        </div>

                        {/* Nama */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Nama
                            </label>

                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Email
                            </label>

                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData("email", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            />
                        </div>

                        {/* Jabatan */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Jabatan
                            </label>

                            <input
                                type="text"
                                value={data.jabatan}
                                onChange={(e) =>
                                    setData("jabatan", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            />
                        </div>

                        {/* Bidang */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Bidang
                            </label>

                            <select
                                value={data.bidang_id}
                                onChange={(e) =>
                                    setData("bidang_id", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            >
                                <option value="">
                                    Pilih Bidang
                                </option>

                                {bidangs?.map((bidang) => (
                                    <option
                                        key={bidang.id}
                                        value={bidang.id}
                                    >
                                        {bidang.nama_bidang}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Role */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Role
                            </label>

                            <select
                                value={data.role}
                                onChange={(e) =>
                                    setData("role", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            >
                                <option value="">
                                    Pilih Role
                                </option>

                                <option value="Admin">
                                    Admin
                                </option>

                                <option value="Staff">
                                    Staff
                                </option>

                                <option value="Pimpinan">
                                    Pimpinan
                                </option>

                                <option value="Koordinator Bidang">
                                    Koordinator Bidang
                                </option>
                            </select>
                        </div>

                        {/* Password */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* BUTTON */}
                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => setOpenModal(false)}
                            className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition"
                        >
                            {processing
                                ? "Menyimpan..."
                                : "Simpan User"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}