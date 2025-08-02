import mongoose from "mongoose";
import dotenv from "dotenv";

const connectDB=async function main(){
  try{
    await  mongoose.connect(process.env.MONGO_URL)
   console.log("Mongodb connected successfully")
  }
  catch(error)
  {
    console.error(" MongoDB connection error:", error.message);
  }
}
export default connectDB