import AdminLayout from '@/Pages/Layouts/AdminLayout';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Head } from '@inertiajs/react';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AdminLayout>
            <Head title="Pengaturan Profil" />

            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto space-y-10">
                    {/* PROFILE INFO */}
                    <div className="bg-white/80 backdrop-blur-xl shadow-2xl shadow-blue-900/5 rounded-[3rem] border border-white p-8 sm:p-12">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                        />
                    </div>

                    {/* PASSWORD */}
                    <div className="bg-white/80 backdrop-blur-xl shadow-2xl shadow-blue-900/5 rounded-[3rem] border border-white p-8 sm:p-12">
                        <UpdatePasswordForm className="max-w-xl" />
                    </div>

                    {/* DELETE */}
                    <div className="bg-red-50/20 backdrop-blur-xl shadow-xl shadow-red-900/5 rounded-[3rem] border border-red-100/50 p-8 sm:p-12">
                        <DeleteUserForm className="max-w-xl" />
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
