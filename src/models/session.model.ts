/**
 * Node Modules
 */
import mongoose,{Schema} from "mongoose";

export interface ISession{
    userId: mongoose.Types.ObjectId,
    refreshToken: string,
    userAgent: string,
    ipAddress: string,
    deviceName: string,
    expiresAt: Date,
    isRevoked: boolean,
}

const sessionSchema = new Schema<ISession>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true,
    },
    refreshToken: {
        type: String,
        required: true,
    },
    userAgent: String,
    ipAddress: String,
    deviceName: String,
    expiresAt: {
        type: Date,
        required: true,
    },
    isRevoked: {
        type: Boolean,
        default: false,
    },
},{
    timestamps: true,
})

export default mongoose.model("Session",sessionSchema);