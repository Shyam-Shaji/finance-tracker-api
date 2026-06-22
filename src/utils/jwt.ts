/**
 * Node Module
 */
import jwt from "jsonwebtoken";

/**
 * Custom Module
 */
import config from "../config/index";


export const generateAccessToken = (payload: object) => {
    return jwt.sign(payload, config.JWT_ACCESS_SECRET!,{expiresIn:"15m"});
}

export const generateRefreshToken = (payload: object) => {
    return jwt.sign(payload, config.JWT_REFRESH_SECRET!,{expiresIn:"7d"});
}

export const verifyAccessToken = (token: string)  => {
    return jwt.verify(
        token,
        config.JWT_ACCESS_SECRET!,
    );
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(
        token,
        config.JWT_REFRESH_SECRET!,
    );
};