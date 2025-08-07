import express from 'express';
const router = express.Router();
import { bookSlot, getMyBookings, getAllBookings } from '../controllers/bookingController.js';
import { protect, isAdmin } from '../middleware/auth.js';

router.post('/', protect, bookSlot);
router.get('/me', protect, getMyBookings);
router.get('/all', protect, isAdmin, getAllBookings);

export default router;
