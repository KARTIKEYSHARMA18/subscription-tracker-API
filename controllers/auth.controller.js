
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js"
import jwt from 'jsonwebtoken'
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";
export const signup = async(req, res, next) =>{
    //implement sign up logic here

    const session = await mongoose.startSession();
    session.startTransaction();
    try{
        //logic to create a new user
        const {name, email, password} = req.body;
        //check if user already exits.
        const exisitingUser = await User.findOne({email});
        if(exisitingUser){
            const error = new Error('user already exists');
            error.statusCode = 409;
            throw error;
        }
        //hash password
        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = await User.create([{name, email, password: hashedPassword}], {session});
        
        const token = jwt.sign({userId: newUser[0]._id}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN})



        await session.commitTransaction();
        session.endSession();
        res.status(201).json({
            success: true, 
            message: 'User created successfully', 
            data: {
                token, 
                User: newUser[0]
            }
        })
    }
    catch(error){
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
}

export const signin = async(req, res, next) =>{
    try{
        const{email, password} = req.body;
        const user = await User.findOne({email });
        if(!user){
            const error = new Error("User not found.");
            error.statusCode = 404;
            throw error;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            const error = new Error("invalid password");
            error.statusCode = 401;
            throw error;
        }
        const token = jwt.sign({userId: user._id}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});
        res.status(200).json({
            success: true, 
            message: 'User signed in successfully',
            data: {
                token, user
            }
        });
    }
    catch(error){
        next(error);
    }
}
// export const signout = async(req, res, next) =>{
                          
// }
//what is a req body? a req.body is an object containing data from the client(POST request); 
