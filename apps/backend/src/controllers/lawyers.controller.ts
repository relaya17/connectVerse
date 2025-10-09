import { Response } from 'express';
import { Lawyer } from '../models/Lawyer';
import { User } from '../models/User';
import { AppError } from '../middleware/errorHandler';
import type { AuthRequest } from '../middleware/auth';
import type { LawyerSearchParams } from '@connectverse/shared';

export const getLawyers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      q,
      specialty,
      minRate,
      maxRate,
      lat,
      lng,
      radius,
      page = 1,
      limit = 20,
    } = req.query as any;

    const query: any = {};

    // Text search
    if (q) {
      query.bio = { $regex: q, $options: 'i' };
    }

    // Specialty filter
    if (specialty) {
      query.specialties = specialty;
    }

    // Rate filter
    if (minRate || maxRate) {
      query['rates.hourly'] = {};
      if (minRate) query['rates.hourly'].$gte = parseFloat(minRate);
      if (maxRate) query['rates.hourly'].$lte = parseFloat(maxRate);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const lawyers = await Lawyer.find(query)
      .populate('userId', '-passwordHash')
      .sort({ rating: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Lawyer.countDocuments(query);

    res.json({
      success: true,
      data: {
        data: lawyers,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    throw error;
  }
};

export const getLawyerById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const lawyer = await Lawyer.findById(id).populate('userId', '-passwordHash');

    if (!lawyer) {
      throw new AppError('Lawyer not found', 404, 'LAWYER_NOT_FOUND');
    }

    res.json({
      success: true,
      data: lawyer,
    });
  } catch (error) {
    throw error;
  }
};

export const createLawyerProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;

    // Check if profile already exists
    const existingProfile = await Lawyer.findOne({ userId });
    if (existingProfile) {
      throw new AppError('Lawyer profile already exists', 409, 'PROFILE_EXISTS');
    }

    const lawyer = new Lawyer({
      userId,
      ...req.body,
    });

    await lawyer.save();

    res.status(201).json({
      success: true,
      data: lawyer,
    });
  } catch (error) {
    throw error;
  }
};

export const updateLawyerProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const lawyer = await Lawyer.findById(id);

    if (!lawyer) {
      throw new AppError('Lawyer not found', 404, 'LAWYER_NOT_FOUND');
    }

    // Ensure user owns this profile
    if (lawyer.userId.toString() !== userId) {
      throw new AppError('Unauthorized', 403, 'UNAUTHORIZED');
    }

    Object.assign(lawyer, req.body);
    await lawyer.save();

    res.json({
      success: true,
      data: lawyer,
    });
  } catch (error) {
    throw error;
  }
};

