import AdminLayout from "../Pages/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import {
    LayoutDashboard,
    Mail,
    Send,
    ShieldCheck,
    Clock,
    TrendingUp,
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

export default function Dashboard({ auth, stats, chartData }) {
    return (
        <AdminLayout auth={auth}>
            <Head title="Dashboard" />
            <div className="flex-1 overflow-auto bg-gray-50/50">
                <div className="bg-[#2c3e50] pt-10 pb-24 px-6 lg:px-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rotate-45 translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-10 w-32 h-32 bg-white opacity-5 rotate-45 translate-y-1/2"></div>

                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-white tracking-tight">
                                Dashboard {in_array(auth.user.role, ['Admin', 'Super Admin']) ? "Utama" : "Bidang"}
                            </h1>

                            <p className="text-blue-200 mt-2 text-sm flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                Selamat datang kembali, <span className="font-bold text-white">{auth.user.name}</span>
                            </p>
                        </div>

                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-white border border-white/10 text-xs font-medium uppercase tracking-wider">
                            <LayoutDashboard size={14} className="text-blue-300" />
                            <span>/ Dashboard</span>
                        </div>
                    </div>
                </div>

                {/* DASHBOARD CONTENT */}
                <div className="px-6 lg:px-8 -mt-12 relative z-20 pb-10">
                    {/* STATS CARDS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* TOTAL MASUK */}
                        <Link href={route('surat_masuk.index')} className="bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col justify-between hover:scale-[1.02] transition-all duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                                    <Mail size={24} />
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Surat Masuk</p>
                                    <h3 className="text-3xl font-black text-gray-800">{stats.totalMasuk}</h3>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                                <TrendingUp size={14} className="text-blue-500" />
                                <span>Total akumulasi data</span>
                            </div>
                        </Link>

                        {/* TOTAL KELUAR */}
                        <Link href={route('surat-keluar-bidang.index')} className="bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col justify-between hover:scale-[1.02] transition-all duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl">
                                    <Send size={24} />
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Surat Keluar</p>
                                    <h3 className="text-3xl font-black text-gray-800">{stats.totalKeluar}</h3>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                                <TrendingUp size={14} className="text-teal-500" />
                                <span>Total akumulasi data</span>
                            </div>
                        </Link>

                        {/* PENDING / PROGRESS */}
                        <div className="bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col justify-between hover:scale-[1.02] transition-all duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl">
                                    <Clock size={24} />
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Dalam Proses</p>
                                    <h3 className="text-3xl font-black text-gray-800">{stats.totalPending}</h3>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                                <Clock size={14} className="text-orange-500" />
                                <span>Menunggu tindak lanjut</span>
                            </div>
                        </div>

                        {/* ARSIP SELESAI */}
                        <Link href={route('rekapitulasi.index')} className="bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col justify-between hover:scale-[1.02] transition-all duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                                    <ShieldCheck size={24} />
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Arsip Selesai</p>
                                    <h3 className="text-3xl font-black text-gray-800">{stats.totalArsip}</h3>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-emerald-600 font-bold uppercase tracking-tighter">
                                <ShieldCheck size={14} />
                                <span>Data Terlindungi</span>
                            </div>
                        </Link>
                    </div>

                    {/* CHART AREA */}
                    <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                            <div>
                                <h4 className="text-xl font-bold text-gray-800">Index Flow Surat</h4>
                                <p className="text-sm text-gray-400 mt-1">
                                    Grafik perbandingan surat masuk dan keluar 7 hari terakhir
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-[#3b82f6] rounded-full"></div>
                                    <span className="text-xs font-bold text-gray-500 uppercase">Masuk</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-[#10b981] rounded-full"></div>
                                    <span className="text-xs font-bold text-gray-500 uppercase">Keluar</span>
                                </div>
                            </div>
                        </div>

                        <div className="h-[400px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                    <XAxis 
                                        dataKey="name" 
                                        axisLine={false} 
                                        tickLine={false} 
                                        tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 600}} 
                                        dy={10}
                                    />
                                    <YAxis 
                                        axisLine={false} 
                                        tickLine={false} 
                                        tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 600}} 
                                    />
                                    <Tooltip 
                                        cursor={{fill: '#f9fafb'}}
                                        contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}}
                                    />
                                    <Bar 
                                        dataKey="masuk" 
                                        fill="#3b82f6" 
                                        radius={[4, 4, 0, 0]} 
                                        barSize={32}
                                    />
                                    <Bar 
                                        dataKey="keluar" 
                                        fill="#10b981" 
                                        radius={[4, 4, 0, 0]} 
                                        barSize={32}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

// Helper function for roles check in JS
function in_array(needle, haystack) {
    return haystack.indexOf(needle) !== -1;
}
