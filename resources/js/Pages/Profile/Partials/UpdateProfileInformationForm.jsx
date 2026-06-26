import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { useForm, usePage } from '@inertiajs/react';
import { Camera, User, Mail, Briefcase } from 'lucide-react';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}) {
    const user = usePage().props.auth.user;

    const { data, setData, post, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
            jabatan: user.jabatan || '',
            jabatan_asn: user.jabatan_asn || '',
            profile_photo: null,
            _method: 'PATCH',
        });

    const submit = (e) => {
        e.preventDefault();
        post(route('profile.update'), {
            forceFormData: true,
            onSuccess: () => {
                // Clear photo from form state after success to use the updated user.profile_photo
                setData('profile_photo', null);
            }
        });
    };

    return (
        <section className={className}>
            <header className="mb-8">
                <h2 className="text-xl font-bold text-gray-800">
                    Informasi Profil
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Perbarui informasi profil akun, jabatan, dan foto profil Anda.
                </p>
            </header>

            <form onSubmit={submit} className="space-y-8 max-w-4xl">
                {/* PHOTO UPLOAD SECTION */}
                <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center gap-8">
                    <div className="relative group">
                        <div className="w-32 h-32 rounded-[2.5rem] bg-blue-50 border-2 border-dashed border-blue-200 flex items-center justify-center overflow-hidden relative shadow-inner">
                            {data.profile_photo ? (
                                <img 
                                    src={URL.createObjectURL(data.profile_photo)} 
                                    className="w-full h-full object-cover"
                                    alt="Preview Baru"
                                />
                            ) : user.profile_photo ? (
                                <img 
                                    src={`/storage/profile-photos/${user.profile_photo}`} 
                                    className="w-full h-full object-cover"
                                    alt="Profile Sekarang"
                                />
                            ) : (
                                <User className="text-blue-200" size={50} />
                            )}
                            
                            <label className="absolute inset-0 bg-[#0f5f85]/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center cursor-pointer backdrop-blur-sm">
                                <div className="text-center">
                                    <Camera className="text-white mx-auto mb-1" size={24} />
                                    <span className="text-[10px] text-white font-bold uppercase tracking-wider">Ubah Foto</span>
                                </div>
                                <input 
                                    type="file" 
                                    className="hidden" 
                                    onChange={(e) => setData('profile_photo', e.target.files[0])}
                                    accept="image/*"
                                />
                            </label>
                        </div>
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                        <h4 className="text-base font-bold text-gray-800">Foto Profil Pegawai</h4>
                        <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                            Gunakan foto resmi untuk identitas sistem. <br />
                            Format yang didukung: JPG, PNG (Maks 2MB).
                        </p>
                        <InputError className="mt-2" message={errors.profile_photo} />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Nama */}
                    <div className="space-y-1.5">
                        <InputLabel htmlFor="name" value="Nama Lengkap" className="ml-1 font-bold text-gray-700" />
                        <div className="relative group">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0f5f85] transition-colors" size={18} />
                            <TextInput
                                id="name"
                                className="block w-full rounded-2xl border-gray-200 bg-gray-50/30 pl-11 py-3.5 focus:ring-[#0f5f85] focus:border-[#0f5f85] transition-all"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                                autoComplete="name"
                            />
                        </div>
                        <InputError className="mt-2" message={errors.name} />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                        <InputLabel htmlFor="email" value="Alamat Email" className="ml-1 font-bold text-gray-700" />
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0f5f85] transition-colors" size={18} />
                            <TextInput
                                id="email"
                                type="email"
                                className="block w-full rounded-2xl border-gray-200 bg-gray-50/30 pl-11 py-3.5 focus:ring-[#0f5f85] focus:border-[#0f5f85] transition-all"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                required
                                autoComplete="username"
                            />
                        </div>
                        <InputError className="mt-2" message={errors.email} />
                    </div>

                    {/* Jabatan Internal */}
                    <div className="space-y-1.5">
                        <InputLabel htmlFor="jabatan" value="Jabatan Sistem" className="ml-1 font-bold text-gray-700" />
                        <div className="relative group">
                            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0f5f85] transition-colors" size={18} />
                            <TextInput
                                id="jabatan"
                                className="block w-full rounded-2xl border-gray-200 bg-gray-50/30 pl-11 py-3.5 focus:ring-[#0f5f85] focus:border-[#0f5f85] transition-all"
                                value={data.jabatan}
                                onChange={(e) => setData('jabatan', e.target.value)}
                                placeholder="Contoh: Admin Bidang"
                            />
                        </div>
                        <InputError className="mt-2" message={errors.jabatan} />
                    </div>

                    {/* Jabatan ASN */}
                    <div className="space-y-1.5">
                        <InputLabel htmlFor="jabatan_asn" value="Jabatan ASN (Resmi)" className="ml-1 font-bold text-gray-700" />
                        <div className="relative group">
                            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-[#176f9a] group-focus-within:text-[#0f5f85] transition-colors" size={18} />
                            <TextInput
                                id="jabatan_asn"
                                className="block w-full rounded-2xl border-gray-200 bg-gray-50/30 pl-11 py-3.5 focus:ring-[#0f5f85] focus:border-[#0f5f85] transition-all"
                                value={data.jabatan_asn}
                                onChange={(e) => setData('jabatan_asn', e.target.value)}
                                placeholder="Contoh: Pembina Utama Muda"
                            />
                        </div>
                        <InputError className="mt-2" message={errors.jabatan_asn} />
                    </div>
                </div>

                <div className="flex items-center gap-4 pt-2">
                    <PrimaryButton 
                        disabled={processing}
                        className="bg-[#0f5f85] hover:bg-[#0b4d6c] rounded-xl px-8 py-3 transition-all active:scale-95"
                    >
                        Simpan Perubahan
                    </PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm font-semibold text-green-600">
                            Berhasil disimpan.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
