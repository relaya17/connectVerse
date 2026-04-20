import { Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { config } from '../config';
import { AppError } from '../middleware/errorHandler';
import type { AuthRequest } from '../middleware/auth';
import type { RegisterDto, LoginDto, AuthResponse } from '@connectverse/shared';

export const register = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, email, password, role }: RegisterDto = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError('User already exists', 409, 'USER_EXISTS');
    }

    // Create user
    const user = new User({
      name,
      email,
      passwordHash: password, // Will be hashed by pre-save hook
      role,
    });

    await user.save();

    // Generate tokens
    const token = jwt.sign(
      { userId: user._id.toString(), role: user.role },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn } as any
    );

    const refreshToken = jwt.sign(
      { userId: user._id.toString(), role: user.role },
      config.jwt.refreshSecret,
      { expiresIn: config.jwt.refreshExpiresIn } as any
    );

    // Remove password from response
    const userResponse: any = user.toObject();
    delete userResponse.passwordHash;
    userResponse._id = userResponse._id.toString();

    const response: AuthResponse = {
      user: userResponse,
      token,
      refreshToken,
    };

    res.status(201).json({
      success: true,
      data: response,
    });
  } catch (error) {
    throw error;
  }
};

export const login = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { email, password }: LoginDto = req.body;

    // Find user with password field
    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user) {
      throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
    }

    // Generate tokens
    const token = jwt.sign(
      { userId: user._id.toString(), role: user.role },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn } as any
    );

    const refreshToken = jwt.sign(
      { userId: user._id.toString(), role: user.role },
      config.jwt.refreshSecret,
      { expiresIn: config.jwt.refreshExpiresIn } as any
    );

    // Remove password from response
    const userResponse: any = user.toObject();
    delete userResponse.passwordHash;
    userResponse._id = userResponse._id.toString();

    const response: AuthResponse = {
      user: userResponse,
      token,
      refreshToken,
    };

    res.json({
      success: true,
      data: response,
    });
  } catch (error) {
    throw error;
  }
};

export const refreshToken = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      throw new AppError('Refresh token required', 400, 'NO_REFRESH_TOKEN');
    }

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, config.jwt.refreshSecret) as {
      userId: string;
      role: string;
    };

    // Generate new access token
    const newToken = jwt.sign(
      { userId: decoded.userId, role: decoded.role },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn } as any
    );

    res.json({
      success: true,
      data: {
        token: newToken,
      },
    });
  } catch (error) {
    throw new AppError('Invalid refresh token', 401, 'INVALID_REFRESH_TOKEN');
  }
};

export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    throw error;
  }
};
