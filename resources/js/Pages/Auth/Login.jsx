import Checkbox from "@/Components/Checkbox";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import { Head, Link, useForm } from "@inertiajs/react";
import { Mail, Lock, LogIn } from "lucide-react";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <>
            <Head title="Login SimSurat" />

            <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* COLORFUL BUBBLES BACKGROUND */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
                    {/* Blue Bubble */}
                    <div className="absolute w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-cyan-400/45 to-blue-500/45 -top-20 -left-20 animate-float-1"></div>
                    
                    {/* Yellow/Gold Bubble */}
                    <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-br from-yellow-300/40 to-amber-400/40 top-10 -right-10 animate-float-2"></div>
                    
                    {/* Green Bubble */}
                    <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-emerald-400/40 to-teal-500/40 -bottom-32 -left-10 animate-float-3"></div>
                    
                    {/* Red/Orange Bubble */}
                    <div className="absolute w-[350px] h-[350px] rounded-full bg-gradient-to-br from-orange-400/35 to-red-500/35 bottom-10 right-20 animate-float-1"></div>

                    {/* Additional Accent Bubble */}
                    <div className="absolute w-[300px] h-[300px] rounded-full bg-blue-400/35 top-1/3 left-1/4 animate-float-2"></div>
                </div>

                <div className="relative z-10 w-full max-w-md px-6 py-12">
                    {/* LOGOS */}
                    <div className="flex justify-center items-center gap-6 mb-10">
                        <img
                            src="/images/karawang.png"
                            alt="Logo Kabupaten Karawang"
                            className="h-16 w-auto object-contain drop-shadow-sm"
                        />
                        <div className="h-12 w-[1px] bg-gray-300/50"></div>
                        <img
                            src="/images/disdikbud.png"
                            alt="Logo Disdikbud"
                            className="h-20 w-auto object-contain drop-shadow-sm"
                        />
                    </div>

                    {/* GLASS CARD */}
                    <div className="bg-white/40 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white/50 p-8 sm:p-10">
                        <div className="text-center mb-8">
                            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
                                SIMSURAT <span className="text-[#176f9a]">DISDIKBUD</span>
                            </h1>
                            <p className="text-gray-500 text-sm mt-1">
                                Silakan masuk ke akun Anda
                            </p>
                        </div>

                        {status && (
                            <div className="mb-6 rounded-xl bg-green-500/10 border border-green-500/20 px-4 py-3 text-xs text-green-700 text-center">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel
                                    htmlFor="email"
                                    value="Email"
                                    className="text-gray-600 font-medium ml-1 mb-1.5"
                                />

                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                        <Mail size={18} />
                                    </div>

                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="block w-full rounded-2xl border-none bg-white/60 pl-12 py-3.5 text-gray-700 shadow-sm ring-1 ring-gray-200/50 focus:ring-2 focus:ring-[#176f9a] transition-all"
                                        autoComplete="username"
                                        isFocused={true}
                                        placeholder="nama@email.com"
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                    />
                                </div>

                                <InputError message={errors.email} className="mt-2 text-xs" />
                            </div>

                            <div>
                                <div className="flex items-center justify-between ml-1 mb-1.5">
                                    <InputLabel
                                        htmlFor="password"
                                        value="Password"
                                        className="text-gray-600 font-medium"
                                    />
                                    {canResetPassword && (
                                        <Link
                                            href={route("password.request")}
                                            className="text-xs text-[#176f9a] hover:underline font-medium"
                                        >
                                            Lupa password?
                                        </Link>
                                    )}
                                </div>

                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                        <Lock size={18} />
                                    </div>

                                    <TextInput
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={data.password}
                                        className="block w-full rounded-2xl border-none bg-white/60 pl-12 py-3.5 text-gray-700 shadow-sm ring-1 ring-gray-200/50 focus:ring-2 focus:ring-[#176f9a] transition-all"
                                        autoComplete="current-password"
                                        placeholder="••••••••"
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                    />
                                </div>

                                <InputError message={errors.password} className="mt-2 text-xs" />
                            </div>

                            <div className="flex items-center ml-1">
                                <label className="flex items-center cursor-pointer group">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData("remember", e.target.checked)
                                        }
                                        className="rounded-md border-gray-300 text-[#176f9a] focus:ring-[#176f9a]"
                                    />

                                    <span className="ms-2 text-sm text-gray-500 group-hover:text-gray-700 transition-colors">
                                        Ingat saya
                                    </span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="
                                    w-full
                                    flex items-center justify-center gap-2
                                    rounded-2xl
                                    bg-gradient-to-r from-[#0f5f85] to-[#1b8dbb]
                                    px-5 py-4
                                    text-white
                                    font-bold
                                    shadow-lg shadow-blue-200/50
                                    hover:shadow-blue-300/60
                                    hover:scale-[1.02]
                                    active:scale-[0.98]
                                    disabled:opacity-60
                                    disabled:scale-100
                                    transition-all duration-200
                                "
                            >
                                {processing ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <LogIn size={20} />
                                )}
                                <span>{processing ? "Memproses..." : "Login"}</span>
                            </button>
                        </form>
                    </div>

                    <p className="text-center text-xs text-gray-400 mt-10 leading-relaxed">
                        &copy; {new Date().getFullYear()} Disdikbud Kabupaten Karawang <br />
                        Sistem Informasi Manajemen Surat
                    </p>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes float-1 {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.05); }
                    66% { transform: translate(-20px, 20px) scale(0.95); }
                }
                @keyframes float-2 {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    50% { transform: translate(-40px, 40px) scale(1.1); }
                }
                @keyframes float-3 {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    40% { transform: translate(50px, 30px) scale(0.9); }
                    70% { transform: translate(-10px, -40px) scale(1.05); }
                }
                .animate-float-1 {
                    animation: float-1 18s infinite ease-in-out;
                }
                .animate-float-2 {
                    animation: float-2 22s infinite ease-in-out;
                }
                .animate-float-3 {
                    animation: float-3 25s infinite ease-in-out;
                }
            `}} />
        </>
    );
}
