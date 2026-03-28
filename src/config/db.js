import mongoose from "mongoose";

// Connect to mongo db
const connectToDB = async(uri)=>{
    try {
        await mongoose.connect(uri);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

export default connectToDB;