"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    BookOpen,
    CheckSquare,
    BarChart3,
    LogOut,
    Menu,
    X,
    User as UserIcon,
    Bell
} from 'lucide-react';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Users', href: '/dashboard/users', icon: Users },
    { name: 'Classes', href: '/dashboard/classes', icon: BookOpen },
    { name: 'Attendance', href: '/dashboard/attendance', icon: CheckSquare },
    { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out
        lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
                <div className="h-full flex flex-col">
                    {/* Logo */}
                    <div className="h-16 flex items-center px-6 border-bottom border-slate-100">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
                            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                                Attendance
                            </span>
                        </div>
                    </div>

                    {/* Nav Links */}
                    <nav className="flex-1 px-4 py-6 space-y-1">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${isActive
                                            ? 'bg-indigo-50 text-indigo-700'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'}
                  `}
                                >
                                    <item.icon size={20} className={isActive ? 'text-indigo-600' : ''} />
                                    <span className="font-medium">{item.name}</span>
                                    {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600" />}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Profile Summary */}
                    <div className="p-4 border-t border-slate-100">
                        <button className="flex items-center gap-3 w-full p-2 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors">
                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center border-2 border-slate-100">
                                <UserIcon size={20} />
                            </div>
                            <div className="text-left overflow-hidden">
                                <p className="text-sm font-semibold truncate">Admin User</p>
                                <p className="text-xs text-slate-500 truncate">admin@example.com</p>
                            </div>
                            <LogOut size={18} className="ml-auto flex-shrink-0" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8">
                    <button
                        className="p-2 lg:hidden text-slate-600 hover:bg-slate-50 rounded-lg"
                        onClick={() => setIsSidebarOpen(true)}
                    >
                        <Menu size={24} />
                    </button>

                    <div className="hidden lg:flex items-center gap-2 text-sm text-slate-500">
                        <span className="text-slate-400 capitalize">{pathname.split('/').filter(Boolean).slice(-1)[0] || 'Overview'}</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                        </button>
                        <div className="h-8 w-px bg-slate-200 mx-1" />
                        <button className="flex items-center gap-2 p-1.5 pr-3 hover:bg-slate-50 rounded-full transition-colors">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                                AD
                            </div>
                            <span className="text-sm font-medium text-slate-700 hidden sm:block">Admin</span>
                        </button>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
