import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { setAuthCookies } from "../utils/cookies";
import { ApiError } from "../utils/ApiError";

const authSerivce = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    const user = await authSerivce.register(req.body);

    res.status(201).json({
      success: true,
      data: user,
    });
  }

  async login(req: Request, res: Response) {
    const result = await authSerivce.login(
      req.body.email,
      req.body.password,
      {
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      }
    );

    setAuthCookies(
      res,
      result.accessToken,
      result.refreshToken
    );

    const { password, ...user } = result.user.toObject();

    res.json({
      success: true,
      data: user,
    });
  }

  async refresh(req: Request, res: Response) {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      throw new ApiError(401, 'No refresh token');
    }

    const result = await authSerivce.refresh(refreshToken);

    setAuthCookies(
      res,
      result.accessToken,
      result.refreshToken
    );

    res.status(200).json({
      success: true,
    });
  }

  async logout(req: Request, res: Response) {
    const refreshToken = req.cookies.refreshToken;

    if(!refreshToken) {
      throw new ApiError(400,'No refresh token');
    }

    await authSerivce.logout(refreshToken);

    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');

    res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  }

  async getMe(req: Request, res: Response) {
    const userId = (req as any).user?.userId;

    if (!userId) {
      throw new ApiError(401, 'Unauthorized');
    }

    const user = await authSerivce.getMe(userId);

    res.status(200).json({
      success: true,
      data: user,
    });
  }

  async updateMe(req: Request, res: Response){
    const userId = (req as any).user?.userId;

    if(!userId){
      throw new ApiError(401, 'Unauthorized');
    }

    const updateUser = await authSerivce.updateMe(userId, req.body);

    res.status(200).json({
      success: true,
      data: updateUser,
    });
  }
}

// export const logout = async (req: Request, res: Response) => {};
// export const logoutAll = async (req: Request, res: Response) => {};



