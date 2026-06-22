/**
 * Node Module
 */
import { Schema } from "mongoose";
import mongoose from "mongoose";

export interface IUser{
    name : string,
    email: string,
    password: string,
    role: "admin" | "user",
    isBlocked: boolean,
}

const userSchema = new Schema<IUser>({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role : {
        type: String,
        enum: ["admin", "user"],
        default: "user",
    },
    isBlocked:{
        type: Boolean,
        default: false,
    }
},{
    timestamps: true,
});

export default mongoose.model("User", userSchema);

