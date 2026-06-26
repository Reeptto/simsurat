import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import Swal from "sweetalert2";
import AddBidangModal from "./Components/AddBidangModal";
import EditBidangModal from "./Components/EditBidangModal";

import AdminLayout from "../Layouts/AdminLayout";

import {
    Plus,
    Pencil,
    Trash2,
    Building2,
    BadgeInfo
} from "lucide-react";

export default function Index({ bidangs, auth }) {

    const [openCreateModal, setOpenCreateModal] =
        useState(false);

    const [openEditModal, setOpenEditModal] =
        useState(false);

    const [selectedBidang, setSelectedBidang] =
        useState(null);

    const closeEditModal = () => {
        setOpenEditModal(false);
        setSelectedBidang(null);
    };

    const deleteBidang = (id) => {

        Swal.fire({
            title: "Yakin?",
            text: "Bidang akan dihapus",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, Hapus",
        }).then((result) => {
            if (result.isConfirmed) {

                router.delete(`/bidang/${id}`, {

                    onSuccess: () => {
                        Swal.fire({
                            icon: "success",
                            title: "Berhasil",
                            text: "Bidang berhasil dihapus",
                            timer: 1500,
                            showConfirmButton: false,
                        });
                    },
                });
            }
        });
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Bidang" />

            <div className="p-6">

                {/* HEADER */}
                <div className="flex items-center justify-between mb-6">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Kelola Bidang
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Manajemen data bidang
                        </p>
                    </div>

                    <button
                        onClick={() =>
                            setOpenCreateModal(true)
                        }
                        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-lg flex items-center gap-2"
                    >
                        <Plus size={18} />
                        Tambah Bidang
                    </button>
                </div>

                {/* TABLE */}
                <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-gray-50">
                            <tr>

                                <th className="px-6 py-4 text-left">
                                    Nama Bidang
                                </th>

                                <th className="px-6 py-4 text-left">
                                    Kode Bidang
                                </th>

                                <th className="px-6 py-4 text-center">
                                    Aksi
                                </th>
                            </tr>
                        </thead>

                        <tbody>

                            {bidangs.length > 0 ? (
                                bidangs.map((bidang) => (
                                    <tr
                                        key={bidang.id}
                                        className="border-t"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                                    <Building2 size={18} />
                                                </div>
                                                <span>
                                                    {bidang.nama_bidang}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                                    <BadgeInfo size={18} />
                                                </div>

                                                <span>
                                                    {bidang.kode_bidang}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">

                                            <div className="flex justify-center gap-2">

                                                <button
                                                    onClick={() => {
                                                        setSelectedBidang(bidang);
                                                        setOpenEditModal(true);
                                                    }}
                                                    className="p-2 rounded-lg bg-yellow-100 text-yellow-600"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        deleteBidang(bidang.id)
                                                    }
                                                    className="p-2 rounded-lg bg-red-100 text-red-600"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan="2"
                                        className="text-center py-16 text-gray-400"
                                    >
                                        <div className="flex flex-col items-center">
                                            <Building2 size={50} />

                                            <p className="mt-3">
                                                Belum ada bidang
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <AddBidangModal
                    openModal={openCreateModal}
                    setOpenModal={setOpenCreateModal}
                />

                <EditBidangModal
                    openModal={openEditModal}
                    setOpenModal={closeEditModal}
                    bidang={selectedBidang}
                />
            </div>
        </AdminLayout>
    );
}