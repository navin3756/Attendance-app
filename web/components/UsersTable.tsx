"use client";

import React from 'react';
import { MoreVertical, Edit2, Trash2, Shield, User, GraduationCap, Users } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

const roleIcons = {
    admin: { icon: Shield, color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-100' },
    teacher: { icon: User, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100' },
    student: { icon: GraduationCap, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100' },
};

export default function UsersTable({ users, onRefresh }) {
    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete user "${name}"? This action cannot be undone.`)) {
            try {
                const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
                    method: 'DELETE',
                });
                if (response.ok) {
                    onRefresh();
                } else {
                    alert('Failed to delete user');
                }
            } catch (error) {
                console.error('Error deleting user:', error);
                alert('Error connecting to API');
            }
        }
    };

    if (users.length === 0) {
        return (
            <div className="py-20 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                    <Users className="text-slate-400" size={24} />
                </div>
                <h3 className="text-slate-800 font-semibold italic">No users found</h3>
                <p className="text-slate-500 text-sm">Try adjusting your filters or search query.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Created Date</th>
                        <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {users.map((user) => {
                        const RoleIcon = roleIcons[user.role]?.icon || User;
                        const roleStyle = roleIcons[user.role] || roleIcons.student;

                        return (
                            <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-100 to-slate-200 border border-slate-200 flex items-center justify-center text-slate-600 font-medium">
                                            {user.full_name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900 leading-none">{user.full_name}</p>
                                            <p className="text-sm text-slate-500 mt-1">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${roleStyle.bg} ${roleStyle.color} capitalize shadow-sm`}>
                                        <RoleIcon size={12} />
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">
                                    {new Date(user.created_at).toLocaleDateString(undefined, {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric'
                                    })}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(user.id, user.full_name)}
                                            className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
