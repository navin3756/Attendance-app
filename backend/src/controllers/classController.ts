import { Request, Response } from 'express';
import { supabaseAdmin as supabase } from '../config/supabase';
import { z } from 'zod';

const ClassSchema = z.object({
    name: z.string().min(1, 'Class name is required'),
    org_id: z.string().uuid('Invalid organization ID'),
    teacher_id: z.string().uuid('Invalid teacher ID').optional().nullable(),
    schedule: z.string().optional(),
    category: z.string().optional(), // Added for frontend compatibility
});

export const getAllClasses = async (req: Request, res: Response) => {
    try {
        const { org_id } = req.query;
        let query = supabase.from('classes').select('*, teacher:users(full_name)');

        if (org_id) query = query.eq('org_id', org_id);

        const { data, error } = await query;
        if (error) throw error;

        // Map 'schedule' back to 'category' for frontend display
        const mappedData = data?.map(item => ({
            ...item,
            category: item.category || item.schedule
        }));

        res.json(mappedData);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const createClass = async (req: Request, res: Response) => {
    try {
        const validatedData = ClassSchema.parse(req.body);

        // Map 'category' to 'schedule' column if category is provided
        const insertData = {
            name: validatedData.name,
            org_id: validatedData.org_id,
            teacher_id: validatedData.teacher_id,
            schedule: validatedData.category || validatedData.schedule,
        };

        const { data, error } = await supabase
            .from('classes')
            .insert([insertData])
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

export const getClassById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { data, error } = await supabase
            .from('classes')
            .select('*, teacher:users(full_name)')
            .eq('id', id)
            .single();

        if (error) throw error;
        if (!data) return res.status(404).json({ error: 'Class not found' });
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
