import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  slot: String,
  date: String,
},{ timestamps: true });

export default mongoose.model('Booking', bookingSchema);
