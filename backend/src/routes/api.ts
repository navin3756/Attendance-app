import { Router } from 'express';
import * as classController from '../controllers/classController';
import * as attendanceController from '../controllers/attendanceController';
import * as reportController from '../controllers/reportController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

// Classes
router.get('/classes', authMiddleware, classController.getAllClasses);
router.post('/classes', authMiddleware, classController.createClass);
router.get('/classes/:id', authMiddleware, classController.getClassById);

// Attendance
router.get('/sessions', authMiddleware, attendanceController.getSessions);
router.post('/sessions', authMiddleware, attendanceController.createSession);
router.post('/attendance/mark', authMiddleware, attendanceController.markAttendance);

// Reports
router.get('/reports/stats', authMiddleware, reportController.getAttendanceStats);
router.get('/reports/classes', authMiddleware, reportController.getClassReports);

export default router;
