import { Request, Response } from 'express';
import { supabaseAdmin as supabase } from '../config/supabase';
import { z } from 'zod';

const SessionSchema = z.object({
    class_id: z.string().uuid(),
    date: z.string(), // ISO date
    start_time: z.string(),
    end_time: z.string(),
    status: z.enum(['scheduled', 'active', 'ended']).default('scheduled'),
});

const MarkAttendanceSchema = z.object({
    session_id: z.string().uuid(),
    student_id: z.string().uuid(),
    status: z.enum(['present', 'absent', 'late']),
    check_in_method: z.enum(['qr', 'manual', 'geolocation']).optional(),
});

export const createSession = async (req: Request, res: Response) => {
    try {
        const validatedData = SessionSchema.parse(req.body);
        const { data, error } = await supabase
            .from('attendance_sessions')
            .insert([validatedData])
            .select()
            .single();

        if (error) throw error;
        res.status(201).json(data);
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ error: error.message });
    }
};

export const getSessions = async (req: Request, res: Response) => {
    try {
        const { class_id } = req.query;
        let query = supabase.from('attendance_sessions').select('*, class:classes(name)');

        if (class_id) query = query.eq('class_id', class_id);

        const { data, error } = await query;
        if (error) throw error;
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const markAttendance = async (req: Request, res: Response) => {
    try {
        const validatedData = MarkAttendanceSchema.parse(req.body);
        const { data, error } = await supabase
            .from('attendance_records')
            .upsert(validatedData, { onConflict: 'session_id,student_id' })
            .select()
            .single();

        if (error) throw error;
        res.json(data);
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ error: error.message });
    }
};
