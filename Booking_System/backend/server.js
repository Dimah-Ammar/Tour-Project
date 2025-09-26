import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import cors from "cors"
import path from "path"
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

const connect = async()=>
{
    try
    {
        await mongoose.connect("mongodb://localhost:27017/",
            {
                dbName: "TourSystem",
                useNewUrlParser: true,
                useUnifiedTopology: true,
            }
        );
        console.log("Connected to 'TourSystem' database")
    }
    catch (error)
    {
        console.error("MongoDB connection error:", error.message);
        process.exit(1);
    }
};

connect().then(()=>
{
    app.listen(5000, '0.0.0.0', ()=>
    {
        console.log("Server running on port 5000");
    })
});
app.use("/assets", express.static(path.join(process.cwd(), "assets")));const TourSchema = new mongoose.Schema({
name: 
{
    type:String,
    required:true
},
city: 
{
    type:String,
    required:true
},
date: 
{
    type:String,
    required:true
},
price: 
{
    type:String,
    required:true
},
description: 
{
    type:String,
},
duration:
{
    type:String
},
image:
{
    type:String
},
});

export const Tour = mongoose.model("Tour", TourSchema)



//seed tours
/*app.post("/api/tours/seed", async (req, res) => {
  try {
    await Tour.deleteMany({});
    const createdTours = await Tour.insertMany(tours);
    res.json({ message: "✅ Tours seeded successfully", createdTours });
  } catch (err) {
    console.error("Error seeding tours:", err);
    res.status(500).json({ message: err.message });
  }
});*/

/*create a tour not compulsory
app.post("/api/tours", async(req, res)=>
{
    try{
        const tour= new TourSchema(req.body);
        await tour.save();
        res.status(201).json(
            {
                message:"Tour added successfully", tour
            }
        )
    }
        catch (err)
        {
            console.error("Error adding tour:", err);
            res.status(400).json(
                {
                    message: err.message
                }
            )
        }
    }
)*/

//get all tours
// GET tours with optional filters
app.get("/api/tours", async (req, res) => {
  try {
    const { city, date, priceRange } = req.query;    /*req.query is used to read parameters from url api/tours*/
    let query = {};

    if (city) {
      query.city = new RegExp(city, "i"); // case-insensitive match
    }
    if (date) {
      query.date = date; // exact date match 
    }
    if (priceRange) {
      if (priceRange === "$0-$100") {
        query.price = { $lte: 100 };
      } else if (priceRange === "$100-$500") {
        query.price = { $gte: 100, $lte: 500 };
      } else if (priceRange === "$500+") {
        query.price = { $gte: 500 };
      }
    }

    const tours = await Tour.find(query);
    res.json(tours);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
//tour by id
app.get("/api/tours/:id", async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) return res.status(404).json({ message: "Tour not found" });
    res.json(tour);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


const BookingSchema = new mongoose.Schema(
    {
name:
{
    type: String,
    required: true,
    maxlength: 50,
    match: /^[a-zA-Z\s]+$/,       
},
image:
{
     type: String
},
alt:
{
  type: String 
},
bookedBy: 
{ 
    type: String, 
    required: true
},
email: 
{
    type: String,
    required: true,
    match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    ],
    index: true,
},
phone: 
{
    type: String,
    required: true,
    match: /^\d{11}$/, // Exactly 11 digits
    index: true,
},
adults: 
{
    type: Number,
    required: true,
    min: 1,
    max: 9,
},
children:
{
    type: Number,
    default: 0,
    min: 0,
    max: 9,
},
payment: 
{
    type: String,
    required: true,
    enum: ["mastercard", "visa"], // Only these two values allowed
},
tourId: 
{
    type: String,
    required: true,
    enum: ["perez", "hardrock", "matheson"], // Only these three values allowed
    index: true,
},
});
BookingSchema.index({email:1});
BookingSchema.index({phone:1});
BookingSchema.index({tourId:1});
const Booking= mongoose.model("Booking", BookingSchema);

//create a booking
app.post("/api/bookings", async(req, res)=>
{
    try{
        const booking = new Booking(req.body);
        await booking.save();
        res.status(201).json({message: "Booking successful", booking});
    }
    catch (error){
        console.error("Booking error:", error.message);
        res.status(400).json({message: error.message});
    }
})

//reading a booking
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings", error });
  }
});

//update a booking

app.put("/api/bookings/:id", async (req, res) => {
  try {
    const { id } = req.params;  // this must not be undefined
    if (!id) {
      return res.status(400).json({ message: "Booking ID missing" });
    }

    const updatedBooking = await Booking.findByIdAndUpdate(id, req.body, 
        { new: true, 
            runValidators: true,
        });
    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({message: "Booking updated successfully",updatedBooking});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//delete a booking
app.delete("/api/bookings/:id", async(req, res)=>
{
   try {
    const { id } = req.params;
    const deletedBooking = await Booking.findByIdAndDelete(id);
    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json({ message: "Booking deleted successfully", deletedBooking });
  } catch (error) {
    console.error("Error deleting booking:", error);
    res.status(500).json({ message: "Server error" });
  }
})



