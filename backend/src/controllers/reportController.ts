import { Request, Response } from 'express';
import { supabaseAdmin as supabase } from '../config/supabase';

export const getAttendanceStats = async (req: Request, res: Response) => {
    try {
        const { org_id } = req.query;

        // Get total records
        const { data: records, error } = await supabase
            .from('attendance_records')
            .select('status, session:attendance_sessions!inner(class:classes!inner(org_id))')
            .eq('attendance_sessions.classes.org_id', org_id);

        if (error) throw error;

        const stats = {
            present: records?.filter(r => r.status === 'present').length || 0,
            absent: records?.filter(r => r.status === 'absent').length || 0,
            late: records?.filter(r => r.status === 'late').length || 0,
            total: records?.length || 0,
        };

        res.json(stats);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getClassReports = async (req: Request, res: Response) => {
    try {
        const { org_id } = req.query;

        const { data, error } = await supabase
            .from('classes')
            .select(`
        id,
        name,
        attendance_sessions (
          attendance_records (
            status
          )
        )
      `)
            .eq('org_id', org_id);

        if (error) throw error;

        const reports = data?.map(cls => {
            const allRecords = cls.attendance_sessions.flatMap((s: any) => s.attendance_records);
            const present = allRecords.filter((r: any) => r.status === 'present').length;
            const total = allRecords.length;

            return {
                id: cls.id,
                name: cls.name,
                attendanceRate: total > 0 ? Math.round((present / total) * 100) : 0,
                totalSessions: cls.attendance_sessions.length
            };
        });

        res.json(reports);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
