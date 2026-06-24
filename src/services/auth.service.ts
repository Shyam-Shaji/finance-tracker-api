/**
 * Custom Module
 */
import { UserRepository } from "../repositories/user.repository";
import { SessionRepository } from "../repositories/session.repository";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt";
import { compareValue, hashValue } from "../utils/hash";
import { ApiError } from "../utils/ApiError";

export  class AuthService {
    
    private userRepository = new UserRepository();
    private sessionRepository = new SessionRepository();

    async register(data: any){
        const existingUser = await this.userRepository.findByEmail(data.email);

        if(existingUser){
            throw new ApiError(
                400, 'Email already exists'
            );
        }

        // Hashing Password
        const hashedPassword = await hashValue(data.password);

        const user = await this.userRepository.create({
            ...data,
            password: hashedPassword,
        });
        return user;
    }

    async login(
        email: string,
        password: string,
        meta: any,
    ){
        const user = await this.userRepository.findByEmail(email);

        if(!user){
            throw new ApiError(
                401, 'Invalid credentials',
            )
        }

        const isMatch = await compareValue(password, user.password);

        if(!isMatch){
            throw new ApiError(
                401, 'Invalid credentials',
            );
        }

        const payload = {
            userId: user._id,
            role: user.role,
        };

        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        const hashedRefreshToken = await hashValue(refreshToken);

        await this.sessionRepository.create({
            userId: user._id,
            refreshToken: hashedRefreshToken,
            userAgent: meta.userAgent,
            ipAddress: meta.ipAddress,
            deviceName: meta.deviceName,
            expiresAt: new Date(
                Date.now()  + 7 * 24 * 60 * 60 * 1000,
            ),
        });

        return {
            accessToken,
            refreshToken,
            user,
        };
    }

    async refresh(refreshToken: string) {
        const decoded: any = verifyRefreshToken(refreshToken);

        const sessions = await this.sessionRepository.findByUserId(decoded.userId);
        
        let session = null;
        for (const s of sessions) {
            const isMatch = await compareValue(refreshToken, s.refreshToken);
            if (isMatch) {
                session = s;
                break;
            }
        }

        if(!session){
            throw new ApiError(
                401, 'Invalid session'
            );
        }

        if(session.isRevoked){
            throw new ApiError(
                401,
                'Session revoked',
            );
        }

        const newAccessToken = generateAccessToken({
            userId: decoded.userId,
            role: decoded.role,
        });

        const newRefreshToken = generateRefreshToken({
            userId: decoded.userId,
            role: decoded.role,
        });

        await this.sessionRepository.revokeSession(
            session._id.toString()
        );

        const hashedRefreshToken = await hashValue(newRefreshToken);

        await this.sessionRepository.create({
            userId: decoded.userId,
            refreshToken: hashedRefreshToken,
            expiresAt: new Date(
                Date.now() + 7 * 24 * 60 * 60 * 1000,
            ),
        });

        return {
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        };
    }

    async logout(refreshToken : string) {
        const decoded: any = verifyRefreshToken(refreshToken);
        const sessions = await this.sessionRepository.findByUserId(decoded.userId);

        let matchedSession = null;

        for(const session of sessions){
            const isMatch = await compareValue(
                refreshToken,
                session.refreshToken,
            );

            if(isMatch){
                matchedSession = session;
                break;
            }
        }

        if(!matchedSession){
            throw new ApiError(
                401,
                'Session not found'
            );
        }

        await this.sessionRepository.revokeSession(
            matchedSession._id.toString()
        );

        return true;
        
    }

    async getMe(userId: string) {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return user;
    }

    async updateMe(userId: string, data: any) {
        const user = await this.userRepository.findByIdAndUpdate(userId, data);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return user;
    }
}
