import { Router } from 'express';
import * as classController from '../controllers/classController';
import * as attendanceController from '../controllers/attendanceController';
import * as reportController from '../controllers/reportController';

const router = Router();

// Classes
router.get('/classes', classController.getAllClasses);
router.post('/classes', classController.createClass);
router.get('/classes/:id', classController.getClassById);

// Attendance
router.get('/sessions', attendanceController.getSessions);
router.post('/sessions', attendanceController.createSession);
router.post('/attendance/mark', attendanceController.markAttendance);

// Reports
router.get('/reports/stats', reportController.getAttendanceStats);
router.get('/reports/classes', reportController.getClassReports);

export default router;
