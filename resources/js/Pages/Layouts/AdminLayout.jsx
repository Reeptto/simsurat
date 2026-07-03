import { useState, useEffect, useRef } from "react";
import { Link, usePage } from "@inertiajs/react";
import { 
    LogOut, 
    Settings, 
    ChevronRight,
    Menu,
    Bell,
    LayoutDashboard,
    Users,
    Briefcase,
    Inbox,
    Send,
    Archive,
    FileText,
    Mail,
    X,
    Search
} from "lucide-react";
import Swal from "sweetalert2";

export default function AdminLayout({ children }) {
    const { auth, flash } = usePage().props;
    const user = auth?.user;

    useEffect(() => {
        if (flash?.success) {
            Swal.fire({
                title: "Berhasil!",
                text: flash.success,
                icon: "success",
                timer: 3000,
                showConfirmButton: false,
                toast: true,
                position: "top-end",
            });
        }

        if (flash?.error) {
            Swal.fire({
                title: "Error!",
                text: flash.error,
                icon: "error",
                timer: 3000,
                showConfirmButton: false,
                toast: true,
                position: "top-end",
            });
        }
    }, [flash]);

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);
    
    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
    const { url } = usePage();

    // Close profile dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setProfileOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const sidebarClasses = `fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-100 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static flex flex-col ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
    }`;

    const menuByRole = {
        "Super Admin": [
            {
                section: "Utama",
                items: [
                    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                ],
            },
            {
                section: "Data Master",
                items: [
                    { title: "Kelola User", href: "/users", icon: Users },
                    { title: "Kelola Bidang", href: "/bidang", icon: Briefcase },
                    { title: "Kelola Nomor Surat", href: "/klasifikasi-surat", icon: FileText },
                ],
            },
            {
                section: "Manajemen Surat",
                items: [
                    { title: "Surat Masuk", href: "/surat_masuk", icon: Inbox },
                    { title: "Surat Keluar", href: "/surat-keluar-bidang", icon: Send },
                ],
            },
            {
                section: "Laporan",
                items: [
                    { title: "Rekapitulasi", href: "/rekapitulasi", icon: FileText },
                ],
            },
        ],
        "Koordinator Bidang": [
            {
                section: "Utama",
                items: [
                    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                ],
            },
            {
                section: "Manajemen Surat",
                items: [
                    { title: "Surat Masuk", href: "/surat_bidang", icon: Inbox },
                    { title: "Surat Keluar", href: "/surat-keluar-bidang", icon: Send },
                ],
            },
            {
                section: "Laporan",
                items: [
                    { title: "Rekapitulasi", href: "/rekapitulasi", icon: FileText },
                ],
            },
        ],
        Staff: [
            {
                section: "Utama",
                items: [
                    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                ],
            },
            {
                section: "Manajemen Surat",
                items: [
                    { title: "Surat Masuk", href: "/surat_bidang", icon: Inbox },
                    { title: "Surat Keluar", href: "/surat-keluar-bidang", icon: Send },
                ],
            },
            {
                section: "Laporan",
                items: [
                    { title: "Rekapitulasi", href: "/rekapitulasi", icon: FileText },
                ],
            },
        ],
        Admin: [
            {
                section: "Utama",
                items: [
                    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                ],
            },
            {
                section: "Manajemen Surat",
                items: [
                    { title: "Surat Masuk", href: "/surat_masuk", icon: Inbox },
                    { title: "Surat Keluar", href: "/surat-keluar-bidang", icon: Send },
                ],
            },
            {
                section: "Laporan",
                items: [
                    { title: "Rekapitulasi", href: "/rekapitulasi", icon: FileText },
                ],
            },
        ],
        Pimpinan: [
            {
                section: "Utama",
                items: [
                    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                ],
            },
            {
                section: "Manajemen Surat",
                items: [
                    { title: "Surat Masuk", href: "/pimpinan/surat_masuk", icon: Inbox },
                    { title: "Surat Keluar", href: "/surat-keluar-bidang", icon: Send },
                ],
            },
            {
                section: "Laporan",
                items: [
                    { title: "Rekapitulasi", href: "/rekapitulasi", icon: FileText },
                ],
            },
        ],
    };

    const menu = user ? (menuByRole[user.role] || []) : [];

    return (
        <div className="flex h-screen bg-[#f8f9fa] overflow-hidden font-sans">
            {/* MOBILE OVERLAY - Show only when sidebar is OPEN on mobile */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
                    onClick={toggleSidebar}
                ></div>
            )}

            {/* SIDEBAR */}
            <aside className={sidebarClasses}>
                {/* BRAND LOGO SECTION - Simplified & Professional */}
                <div className="p-8 border-b border-gray-50 relative">
                    <div className="flex flex-col items-center gap-4">
                        <div className="flex items-center justify-center gap-4 w-full">
                            <img
                                src="/images/karawang.png"
                                alt="Karawang Logo"
                                className="h-12 w-auto object-contain drop-shadow-sm"
                            />
                            <div className="h-10 w-[1.5px] bg-gray-200"></div>
                            <img
                                src="/images/disdikbud.png"
                                alt="Disdikbud Logo"
                                className="h-12 w-auto object-contain drop-shadow-sm"
                            />
                        </div>
                        <div className="text-center">
                            <h1 className="text-sm font-bold text-gray-800 tracking-tight leading-tight uppercase">
                                SimSurat <span className="text-[#0f5f85]">Disdikbud</span>
                            </h1>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                                Kabupaten Karawang
                            </p>
                        </div>
                    </div>
                    {/* Close button for mobile inside sidebar */}
                    <button 
                        onClick={toggleSidebar} 
                        className="absolute top-4 right-4 lg:hidden text-gray-400 hover:text-gray-600 p-2 rounded-lg bg-gray-50 transition"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* NAVIGATION */}
                <div className="flex-1 overflow-y-auto px-4 py-6 custom-scrollbar">
                    {menu.map((group, index) => (
                        <div key={index} className="mb-6">
                            <div className="px-3 mb-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">
                                {group.section}
                            </div>
                            <nav className="space-y-1">
                                {group.items.map((item) => {
                                    const NavIcon = item.icon;
                                    const active = url.startsWith(item.href);
                                    return (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            className={`
                                                flex items-center px-4 py-3 rounded-xl transition-all duration-200 group
                                                ${active 
                                                    ? "bg-[#0f5f85] text-white shadow-lg shadow-blue-900/20" 
                                                    : "text-gray-500 hover:bg-gray-50 hover:text-[#0f5f85]"
                                                }
                                            `}
                                        >
                                            <NavIcon
                                                size={18}
                                                className={`mr-3 transition-colors ${active ? "text-white" : "text-gray-400 group-hover:text-[#0f5f85]"}`}
                                            />
                                            <span className="text-sm font-semibold tracking-tight">
                                                {item.title}
                                            </span>
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>
                    ))}
                </div>

                {/* BOTTOM LOGOUT */}
                <div className="p-4 mt-auto">
                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className="w-full flex items-center justify-center gap-3 px-4 py-3.5 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200 font-bold text-sm border border-transparent hover:border-red-100"
                    >
                        <LogOut size={18} />
                        <span>Keluar Sistem</span>
                    </Link>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* TOPBAR / HEADER */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 flex items-center justify-between sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        {/* Hamburger - Show only on Mobile */}
                        <button 
                            onClick={toggleSidebar}
                            className="p-2 rounded-xl bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors lg:hidden"
                        >
                            <Menu size={22} />
                        </button>
                        
                        {/* Brand Text - Show only on Mobile */}
                        <div className="lg:hidden">
                            <h2 className="text-sm font-bold text-gray-800 tracking-tight">
                                SimSurat <span className="text-[#0f5f85]">Disdikbud</span>
                            </h2>
                            <p className="text-[10px] text-gray-400 font-medium leading-none">Kab. Karawang</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="relative p-2.5 rounded-xl bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
                        </button>

                        <div className="h-8 w-[1px] bg-gray-100 mx-1"></div>

                        <div className="relative" ref={profileRef}>
                            <button 
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center gap-3 pl-1 group focus:outline-none"
                            >
                                <div className="text-right hidden sm:block">
                                    <p className="text-xs font-bold text-gray-800 leading-none mb-1 group-hover:text-[#0f5f85] transition-colors">{user?.name}</p>
                                    <p className="text-[10px] font-medium text-gray-400 leading-none">{user?.jabatan_asn || user?.jabatan || user?.role}</p>
                                </div>
                                <div className={`w-10 h-10 rounded-xl p-0.5 border-2 transition-all duration-200 ${profileOpen ? 'border-[#0f5f85] scale-105 shadow-lg shadow-blue-100' : 'border-blue-50 group-hover:border-blue-200'}`}>
                                    <img
                                        src={user?.profile_photo ? `/storage/profile-photos/${user.profile_photo}` : `https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y`}
                                        alt="User Profile"
                                        className="w-full h-full rounded-lg object-cover"
                                    />
                                </div>
                            </button>

                            {/* BUBBLE MENU */}
                            {profileOpen && (
                                <div className="absolute right-0 mt-3 w-72 bg-white rounded-[2rem] shadow-2xl border border-gray-100 py-4 z-50 animate-in fade-in zoom-in duration-200 origin-top-right">
                                    {/* Arrow */}
                                    <div className="absolute -top-1.5 right-4 w-4 h-4 bg-white border-t border-l border-gray-100 rotate-45"></div>
                                    
                                    <div className="px-6 py-4 border-b border-gray-50 mb-2">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Akun Saya</p>
                                        <p className="text-sm font-bold text-gray-800 truncate">{user?.email}</p>
                                    </div>

                                    <div className="px-2">
                                        <Link 
                                            href={route('profile.edit')}
                                            className="flex items-center justify-between px-4 py-3 hover:bg-blue-50 rounded-2xl transition-colors group"
                                            onClick={() => setProfileOpen(false)}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-blue-100 text-[#0f5f85] rounded-xl group-hover:bg-[#0f5f85] group-hover:text-white transition-colors">
                                                    <Settings size={18} />
                                                </div>
                                                <span className="text-sm font-bold text-gray-700">Pengaturan Profil</span>
                                            </div>
                                            <ChevronRight size={16} className="text-gray-300 group-hover:text-[#0f5f85]" />
                                        </Link>

                                        <Link 
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="w-full flex items-center justify-between px-4 py-3 hover:bg-red-50 rounded-2xl transition-colors group"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-red-100 text-red-600 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-colors">
                                                    <LogOut size={18} />
                                                </div>
                                                <span className="text-sm font-bold text-gray-700">Keluar Sistem</span>
                                            </div>
                                            <ChevronRight size={16} className="text-gray-300 group-hover:text-red-600" />
                                        </Link>
                                    </div>

                                    <div className="mt-4 px-6 py-3 bg-gray-50/50 rounded-b-[2rem]">
                                        <p className="text-[10px] text-gray-400 font-semibold text-center uppercase tracking-tighter">
                                            SimSurat Disdikbud v1.0
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <main className="flex-1 overflow-y-auto p-6 bg-[#f8f9fa] custom-scrollbar">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #cbd5e1;
                }
            `}} />
        </div>
    );
}
