import { Request, Response } from 'express';
import { supabaseAdmin as supabase } from '../config/supabase';
import { z } from 'zod';
import { UserRole } from '../models/types';

// Validation schemas
const UserSchema = z.object({
    email: z.string().email('Invalid email format'),
    full_name: z.string().min(1, 'Full name is required'),
    role: z.enum(['admin', 'teacher', 'student'], {
        errorMap: () => ({ message: 'Role must be admin, teacher, or student' }),
    }),
    org_id: z.string().uuid('Organization ID must be a valid UUID'),
    photo_url: z.string().url().optional().or(z.literal('')),
});

const UpdateUserSchema = UserSchema.partial();

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const { org_id, role } = req.query;
        let query = supabase.from('users').select('*');

        if (org_id) query = query.eq('org_id', org_id);
        if (role) query = query.eq('role', role);

        const { data, error } = await query;

        if (error) throw error;
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        if (!data) return res.status(404).json({ error: 'User not found' });

        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const validatedData = UserSchema.parse(req.body);

        // Check if user already exists
        const { data: existingUser } = await supabase
            .from('users')
            .select('id')
            .eq('email', validatedData.email)
            .maybeSingle();

        if (existingUser) {
            return res.status(400).json({ error: 'User with this email already exists' });
        }

        const { data, error } = await supabase
            .from('users')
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

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const validatedData = UpdateUserSchema.parse(req.body);

        const { data, error } = await supabase
            .from('users')
            .update(validatedData)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        if (!data) return res.status(404).json({ error: 'User not found' });

        res.json(data);
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ error: error.message });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // Note: Schema doesn't have a 'deleted' flag, so this is a hard delete
        // If soft delete is required, we'd need to add a 'deleted_at' column
        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', id);

        if (error) throw error;
        res.status(204).send();
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
