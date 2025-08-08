import Booking from '../models/Booking.js';

export const bookSlot = async (req, res) => {
  try {
    const { slot, date } = req.body;

    if (!slot || !date) {
      return res.status(400).json({
        error: {
          code: "MISSING_FIELDS",
          message: "Both slot and date are required.",
        },
      });
    }

    const alreadyBooked = await Booking.findOne({ slot, date });

    if (alreadyBooked) {
      return res.status(409).json({
        error: {
          code: "SLOT_TAKEN",
          message: `The slot ${slot} on ${date} is already booked.`,
        },
      });
    }

    const booking = await Booking.create({
      slot,
      date,
      patientId: req.user._id,
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error("Booking Error:", error.message);
    res.status(500).json({
      error: {
        code: "SERVER_ERROR",
        message: "Something went wrong while booking the slot.",
      },
    });
  }
};

export const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ patientId: req.user._id });
  res.json(bookings);
};

 export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find().sort({ createdAt: -1 }).populate('patientId', 'name email');
  res.json(bookings);
};


