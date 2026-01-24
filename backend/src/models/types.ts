export type UserRole = 'admin' | 'teacher' | 'student';

export interface Organization {
    id: string;
    name: string;
    subdomain?: string;
    created_at: string;
}

export interface User {
    id: string;
    org_id: string;
    email: string;
    full_name: string;
    role: UserRole;
    photo_url?: string;
    qr_code?: string;
    created_at: string;
}

export interface Class {
    id: string;
    org_id: string;
    teacher_id: string;
    name: string;
    schedule?: string;
    created_at: string;
}

export interface AttendanceSession {
    id: string;
    class_id: string;
    date: string;
    start_time: string;
    end_time: string;
    qr_code: string;
    status: 'scheduled' | 'active' | 'ended';
    created_at: string;
}

export interface AttendanceRecord {
    id: string;
    session_id: string;
    student_id: string;
    status: 'present' | 'absent' | 'late';
    check_in_method?: 'qr' | 'manual' | 'geolocation';
    check_in_time?: string;
    created_at: string;
}
