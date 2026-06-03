import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // Event listener for successful connection
    mongoose.connection.on("connected", () => {
      console.log("✅ MongoDB connected successfully.");
    });

    // Event listener for errors
    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB connection error:", err);
    });

    // Connect to the database
    await mongoose.connect(`${process.env.MONGODB_URI}/quickblog`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error.message);
  }
};
