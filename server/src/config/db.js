
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.MONGODB_DB_NAME
        });

        console.log("Povezivanje sa MongoDB bazom je uspelo!");
    } catch (error) {
        console.error("Greška pri povezivanju sa MongoDB bazom:", error.message);
        process.exit(1);
    }
};

export default connectDB;
