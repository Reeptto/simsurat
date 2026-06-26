import { Head } from "@inertiajs/react";
import { useState } from "react";
import { router } from "@inertiajs/react";
import Swal from "sweetalert2";
import AdminLayout from "../Layouts/AdminLayout";
import CreateUserModal from "./Components/AddUserModal";
import EditUserModal from "./Components/EditUserModal";


import {
    Users,
    Plus,
    Pencil,
    Trash2,
} from "lucide-react";

export default function Index({ users, bidangs, auth }) {

    const [openModal, setOpenModal] = useState(false);
    const [openEditModal, setOpenEditModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const deleteUser = (id) => {

        Swal.fire({
            title: "Yakin?",
            text: "User akan dihapus permanen",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Ya, Hapus",
            cancelButtonText: "Batal",
        }).then((result) => {

            if (result.isConfirmed) {

                router.delete(`/users/${id}`, {

                    onSuccess: () => {
                        Swal.fire({
                            icon: "success",
                            title: "Berhasil!",
                            text: "User berhasil dihapus",
                            timer: 2000,
                            showConfirmButton: false,
                        });
                    },

                    onError: () => {
                        Swal.fire({
                            icon: "error",
                            title: "Gagal!",
                            text: "Gagal menghapus user",
                        });
                    },
                });
            }
        });
    };

    const closeEditModal = () => {
        setOpenEditModal(false)
        setSelectedUser(null)
    }

    return (
        <AdminLayout auth={auth}>
            <Head title="Kelola User" />
            <div className="p-6">
                {/* HEADER */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Kelola User
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Manajemen seluruh pengguna sistem
                        </p>
                    </div>

                    <button
                        onClick={() => setOpenModal(true)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-lg flex items-center gap-2 shadow-sm transition"
                    >
                        <Plus size={18} />
                        Tambah User
                    </button>
                </div>

                {/* TABLE */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                                        NIP
                                    </th>

                                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                                        Nama
                                    </th>

                                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                                        Email
                                    </th>

                                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                                        Jabatan
                                    </th>

                                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                                        Bidang
                                    </th>

                                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                                        Role
                                    </th>

                                    <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.length > 0 ? (
                                    users.map((user) => (
                                        <tr
                                            key={user.id}
                                            className="border-t hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {user.nip}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
                                                        {user.name.charAt(0)}
                                                    </div>

                                                    <div>
                                                        <p className="font-medium text-gray-800">
                                                            {user.name}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {user.email}
                                            </td>

                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {user.jabatan}
                                            </td>

                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {user.bidang?.nama_bidang ??
                                                    "-"}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-600">
                                                    {user.role}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button className="p-2 rounded-lg bg-yellow-100 text-yellow-600 hover:bg-yellow-200 transition" onClick={() => {
                                                        setSelectedUser(user)
                                                        setOpenEditModal(true)
                                                    }}>
                                                        <Pencil size={16} />
                                                    </button>

                                                    <button
                                                    onClick={() => deleteUser(user.id)}
                                                    className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition">
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center py-16"
                                        >
                                            <div className="flex flex-col items-center text-gray-400">
                                                <Users size={50} />

                                                <p className="mt-3">
                                                    Belum ada data user
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* MODAL */}
               
            </div>
            <CreateUserModal
                openModal={openModal}
                setOpenModal={setOpenModal}
                bidangs={bidangs}
            />
            <EditUserModal
                openModal={openEditModal}
                setOpenModal={closeEditModal}
                user={selectedUser}
                bidangs={bidangs}
            />
        </AdminLayout>
    );
}