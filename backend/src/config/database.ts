import mongoose from "mongoose";


export const connectDB = async (): Promise<void> => {
    try {

        const mongoURI = process.env.MONGODB_URL;

        if (!mongoURI) {
        throw new Error("MONGODB_URL is missing in .env");
        }

        await mongoose.connect(mongoURI);
        console.log("MongoDB connected successfully!")
    } catch (error) {
        console.error("MongoDB connection error", error);
        process.exit(1) //exit failure
    }
}