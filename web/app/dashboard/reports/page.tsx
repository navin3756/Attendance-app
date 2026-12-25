"use client";

import React, { useState, useEffect, use } from 'react';
import { BarChart3, Download, Calendar, Filter, FileText, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

export default function ReportsPage({
    params,
    searchParams,
}: {
    params: Promise<{ [key: string]: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const resolvedParams = use(params);
    const resolvedSearchParams = use(searchParams);
    const [stats, setStats] = useState({ present: 0, absent: 0, late: 0, total: 0 });
    const [classReports, setClassReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const orgId = '2bff982b-f542-4f9d-a644-682be144d625'; // Test School ID

    const fetchData = async () => {
        setLoading(true);
        try {
            const [statsRes, classesRes] = await Promise.all([
                fetch(`${API_BASE_URL}/api/reports/stats?org_id=${orgId}`),
                fetch(`${API_BASE_URL}/api/reports/classes?org_id=${orgId}`)
            ]);

            const statsData = await statsRes.json();
            const classesData = await classesRes.json();

            setStats(statsData);
            setClassReports(classesData);
        } catch (error) {
            console.error('Failed to fetch reports:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const attendanceRate = stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Attendance Reports</h1>
                    <p className="text-slate-500 text-sm mt-1">Real-time data and analytics for your organization.</p>
                </div>
                <button
                    onClick={fetchData}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl shadow-sm hover:bg-slate-50 transition-all font-medium whitespace-nowrap active:scale-95 text-sm"
                >
                    <BarChart3 size={18} />
                    Refresh Stats
                </button>
            </div>

            {/* Summary Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 -mr-8 -mt-8 rounded-full blur-2xl opacity-50" />
                    <h3 className="text-slate-500 text-sm font-medium">Overall Attendance</h3>
                    <p className="text-3xl font-bold text-indigo-600 mt-1">{attendanceRate}%</p>
                    <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-400">
                        <span>Based on {stats.total} entries</span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2 text-emerald-600 mb-1">
                        <CheckCircle2 size={16} />
                        <h3 className="text-slate-500 text-sm font-medium">Present</h3>
                    </div>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stats.present}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2 text-rose-600 mb-1">
                        <XCircle size={16} />
                        <h3 className="text-slate-500 text-sm font-medium">Absent</h3>
                    </div>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stats.absent}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2 text-amber-600 mb-1">
                        <Clock size={16} />
                        <h3 className="text-slate-500 text-sm font-medium">Late</h3>
                    </div>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stats.late}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Class Performance Table */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="px-8 py-6 border-b border-slate-50">
                        <h2 className="font-bold text-slate-900">Attendance by Class</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                <tr>
                                    <th className="px-8 py-4">Class Name</th>
                                    <th className="px-8 py-4 text-center">Sessions</th>
                                    <th className="px-8 py-4 text-right">Attendance Rate</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {classReports.map((report: any) => (
                                    <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-8 py-4 font-semibold text-slate-900">{report.name}</td>
                                        <td className="px-8 py-4 text-center text-slate-600">{report.totalSessions}</td>
                                        <td className="px-8 py-4 text-right">
                                            <div className="flex items-center justify-end gap-3">
                                                <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden hidden sm:block">
                                                    <div
                                                        className={`h-full rounded-full ${report.attendanceRate > 90 ? 'bg-emerald-500' : report.attendanceRate > 75 ? 'bg-indigo-500' : 'bg-rose-500'
                                                            }`}
                                                        style={{ width: `${report.attendanceRate}%` }}
                                                    />
                                                </div>
                                                <span className="font-bold text-slate-900">{report.attendanceRate}%</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Reports Card */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-6">Historical Data</h3>
                        <div className="space-y-4">
                            <div
                                onClick={() => alert('Feature coming soon: Monthly Growth Report')}
                                className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-slate-100 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-xl shadow-sm"><Calendar size={18} className="text-indigo-600" /></div>
                                    <span className="text-sm font-semibold text-slate-700">Monthly Growth</span>
                                </div>
                                <Download size={16} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div
                                onClick={() => alert('Feature coming soon: Student Ranking Report')}
                                className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-slate-100 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-xl shadow-sm"><FileText size={18} className="text-emerald-600" /></div>
                                    <span className="text-sm font-semibold text-slate-700">Student Ranking</span>
                                </div>
                                <Download size={16} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-lg shadow-indigo-100 relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                        <h3 className="text-lg font-bold relative z-10">Generate custom Report</h3>
                        <p className="text-indigo-100 text-sm mt-2 relative z-10 leading-relaxed">Need specific data? Create a custom filter and export to CSV or PDF.</p>
                        <button
                            onClick={() => alert('Report Builder will be available in the next update.')}
                            className="mt-6 w-full py-3 bg-white text-indigo-600 rounded-2xl font-bold hover:shadow-xl transition-all active:scale-95 relative z-10"
                        >
                            Open Report Builder
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
