const bookingModel = require('../models/Booking');
const carModel = require('../models/Car');

// 🔹 Utility: Check if a car is available
async function checkAvailability(car, pickupDate, returnDate) {
  const bookings = await bookingModel.find({
    car,
    pickupDate: { $lte: returnDate },
    returnDate: { $gte: pickupDate },
  });
  return bookings.length === 0;
}
module.exports.checkAvailability = checkAvailability;

// 🔹 Check available cars for a given location & dates
module.exports.checkAvailabilityOfCar = async (req, res) => {
  try {
    const { location, pickupDate, returnDate } = req.body;

    const cars = await carModel.find({ location, isAvailable: true });

    const availableCarsPromises = cars.map(async (car) => {
      const isAvailable = await checkAvailability(car._id, pickupDate, returnDate);
      return { ...car._doc, isAvailable };
    });

    let availableCars = await Promise.all(availableCarsPromises);
    availableCars = availableCars.filter((car) => car.isAvailable === true);

    res.json({ success: true, availableCars });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// 🔹 Create a new booking
module.exports.createBooking = async (req, res) => {
  try {
    const { _id } = req.user; // logged-in user id
    const { car, pickupDate, returnDate } = req.body;

    const isAvailable = await checkAvailability(car, pickupDate, returnDate);
    if (!isAvailable) {
      return res.json({ success: false, message: 'Car is not available' });
    }

    const carData = await carModel.findById(car);

    const picked = new Date(pickupDate);
    const returned = new Date(returnDate);
    const noOfDays = Math.ceil((returned - picked) / (1000 * 60 * 60 * 24));
    const price = carData.pricePerDay * noOfDays;

    await bookingModel.create({
      car,
      owner: carData.owner,
      user: _id,
      pickupDate,
      returnDate,
      price,
    });

    res.json({ success: true, message: 'Booking Created' });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// 🔹 Get bookings for a logged-in user
module.exports.getUserBookings = async (req, res) => {
  try {
    const { _id } = req.user;

    const bookings = await bookingModel
      .find({ user: _id })
      .populate('car')
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

// 🔹 Get bookings for a car owner
module.exports.getOwnerBookings = async (req, res) => {
  try {
    if (req.user.role !== 'owner') {
      return res.json({ success: false, message: 'Unauthorized' });
    }

    const bookings = await bookingModel
      .find({ owner: req.user._id })
      .populate('car')
      .populate('user', '-password') // exclude password properly
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

// 🔹 Change booking status (only owner can do this)
module.exports.changeBookingStatus = async (req, res) => {
  try {
    const { _id } = req.user; // authenticated owner
    const { bookingId, status } = req.body;

    const booking = await bookingModel.findById(bookingId);

    if (!booking) {
      return res.json({ success: false, message: 'Booking not found' });
    }

    if (booking.owner.toString() !== _id.toString()) {
      return res.json({ success: false, message: 'Unauthorized' });
    }

    booking.status = status;
    await booking.save();

    res.json({ success: true, message: 'Booking status updated', booking });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
