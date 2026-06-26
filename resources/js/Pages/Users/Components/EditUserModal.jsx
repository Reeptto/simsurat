import { useEffect } from "react";
import { useForm } from "@inertiajs/react";
import { X } from "lucide-react";
import Swal from "sweetalert2";

export default function EditUserModal({
    openModal,
    setOpenModal,
    user,
    bidangs,
}) {

    const {
        data,
        setData,
        put,
        processing,
        reset,
        errors,
    } = useForm({
        nip: "",
        name: "",
        email: "",
        jabatan: "",
        role: "",
        bidang_id: "",
        password: "",
    });

    useEffect(() => {
        if (user) {
            setData({
                nip: user.nip || "",
                name: user.name || "",
                email: user.email || "",
                jabatan: user.jabatan || "",
                role: user.role || "",
                bidang_id: user.bidang_id || "",
                password: "",
            });
        }
    }, [user]);

    const submit = (e) => {
        e.preventDefault();

        put(`/users/${user.id}`, {
            onSuccess: () => {
                reset();
                setOpenModal();
           
                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "User berhasil diupdate",
                    timer: 2000,
                    showConfirmButton: false,
                });
            },

            onError: () => {
                Swal.fire({
                    icon: "error",
                    title: "Gagal!",
                    text: "Gagal mengupdate user",
                });
            }
        });
    };

    if (!openModal || !user) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">

                {/* HEADER */}
                <div className="flex items-center justify-between px-6 py-4 border-b">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Edit User
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Ubah data user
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
                                className="w-full border border-gray-300 rounded-lg px-4 py-2"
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
                                className="w-full border border-gray-300 rounded-lg px-4 py-2"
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
                                className="w-full border border-gray-300 rounded-lg px-4 py-2"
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
                                className="w-full border border-gray-300 rounded-lg px-4 py-2"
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
                                    setData(
                                        "bidang_id",
                                        e.target.value
                                    )
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2"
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
                                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                            >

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
                                Password Baru
                            </label>

                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData(
                                        "password",
                                        e.target.value
                                    )
                                }
                                placeholder="Kosongkan jika tidak diubah"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                            />
                        </div>
                    </div>

                    {/* BUTTON */}
                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={() => setOpenModal()}
                            className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg transition"
                        >
                            {processing
                                ? "Menyimpan..."
                                : "Update User"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}