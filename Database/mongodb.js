import { DB_URI, NODE_ENV } from "../config/env.js";
import mongoose from "mongoose";
if(!DB_URI){
    throw new Error('please define the MONGODB_URI environment variable inside .env.<devleopment/production>.local');
} 
const connectToDatabase = async () =>{
  try{
    await mongoose.connect(DB_URI);
    console.log(`connected to database in ${NODE_ENV} mode`);
  }
  catch(error){
    console.log("error connecting to database: ", error);
  }

}
export default connectToDatabase;