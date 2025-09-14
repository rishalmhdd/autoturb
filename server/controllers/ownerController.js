const Imagekit = require("../configs/imageKit");
const userModel = require("../models/User")
const carModel = require("../models/Car")
const bookingModel = require("../models/Booking")
const fs= require('fs')




module.exports.changeRoleToOwner = async(req,res)=>{
    try{
        const {_id} =req.user;
        await userModel.findByIdAndUpdate(_id,{role:"owner"})
        res.json({success:true,message:"Now you can list cars"})
        
    }catch(error){
        console.log(error.message);
         res.json({success:false,message:error.message})
        

    }
} 

module.exports.addCar = async (req, res) => {
  try {
    const _id = req.user; // ⚠️ careful: req.user should be `req.user._id`
    let car = JSON.parse(req.body.carData);

    const imageFile = req.file;
    const fileBuffer = fs.readFileSync(imageFile.path);

    const response = await Imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/cars"
    });

    const optimizedImageURL = Imagekit.url({
      path: response.filePath,
      transformation: [
        { width: "1280" },
        { quality: "auto" },
        { format: "webp" }
      ]
    });

    await carModel.create({ ...car, owner: _id, image: optimizedImageURL });

    res.json({ success: true, message: "Car Added" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

module.exports.listOwnerCar = async (req,res) =>{
    try{
        const {id} =req.user;
        const cars = await carModel.find({ owner: id }).lean();
        res.json({ success: true, cars });
        
    }catch(error){
    console.log(error.message);
    res.json({ success: false, message: error.message });

    }
}

module.exports.toggleCarAvailability = async (req, res) => {
  try {
    const { id } = req.user;
    const { carId } = req.body;

    const car = await carModel.findById(carId);
    if (!car) return res.json({ success: false, message: "Car not found" });

    if (car.owner.toString() !== id.toString()) {
      return res.json({ success: false, message: "Unauthorized" });
    }

    car.isAvailable = !car.isAvailable;
    await car.save();

    res.json({ success: true, message: "Availability toggled" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

module.exports.deleteCar = async (req, res) => {
  try {
    const { id } = req.user;
    const { carId } = req.body;

    const car = await carModel.findById(carId);
    if (!car) return res.json({ success: false, message: "Car not found" });

    if (car.owner.toString() !== id.toString()) {
      return res.json({ success: false, message: "Unauthorized" });
    }

    await car.deleteOne();

    res.json({ success: true, message: "Car Removed!!" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

module.exports.getDashBoardData = async (req, res) => {
  try {
    const { _id, role } = req.user;

    if (role !== "owner") {
      return res.json({ success: false, message: "Unauthorized" });
    }

    const cars = await carModel.find({ owner: _id });
    const bookings = await bookingModel
      .find({ owner: _id })
      .populate("car")
      .sort({ createdAt: -1 });

    const pendingBookings = await bookingModel.find({ owner: _id, status: "pending" });
    const completedBookings = await bookingModel.find({ owner: _id, status: "confirmed" });

    const monthlyRevenue = bookings
      .filter((b) => b.status === "confirmed")
      .reduce((acc, b) => acc + b.price, 0);

    const dashboardData = {
      totalCars: cars.length,
      totalBookings: bookings.length,
      pendingBookings: pendingBookings.length,
      completedBookings: completedBookings.length,
      recentBookings: bookings.slice(0, 3), // ✅ fixed spelling
      monthlyRevenue, // ✅ include this
    };

    res.json({ success: true, dashboardData });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

module.exports.updateUserImage= async(req,res)=>{
    try{
        const {_id} = req.user;
         const imageFile = req.file;
    const fileBuffer = fs.readFileSync(imageFile.path);

    const response = await Imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/users"
    });

    const optimizedImageURL = Imagekit.url({
      path: response.filePath,
      transformation: [
        { width: "1280" },
        { quality: "auto" },
        { format: "webp" }
      ]
    });

    const image =optimizedImageURL

    await userModel.findById(_id,{image})
    res.json({success:true})


        
    }catch(error) {
         console.log(error.message);
         res.json({ success: false, message: error.message });

    }
}