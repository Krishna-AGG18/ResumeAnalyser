import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { DbStore, UserRecord } from '../db/store.js';

const JWT_SECRET = process.env.JWT_SECRET || 'neon_auth_super_secret_jwt_key_2026';

// Seed demo users automatically if they don't exist yet
export async function seedDemoUsers() {
  try {
    const demoCandidate = await DbStore.findUserByEmail('demo@resumeanalyser.ai');
    if (!demoCandidate) {
      const passwordHash = await bcrypt.hash('password123', 10);
      await DbStore.createUser({
        id: 'usr_demo_candidate',
        email: 'demo@resumeanalyser.ai',
        password_hash: passwordHash,
        name: 'Alex Morgan',
        role: 'candidate',
        created_at: new Date().toISOString()
      });
      console.log('✅ Seeded demo candidate: demo@resumeanalyser.ai');
    }

    const demoRecruiter = await DbStore.findUserByEmail('recruiter@talent.ai');
    if (!demoRecruiter) {
      const passwordHash = await bcrypt.hash('password123', 10);
      await DbStore.createUser({
        id: 'usr_demo_recruiter',
        email: 'recruiter@talent.ai',
        password_hash: passwordHash,
        name: 'Sarah Connor',
        role: 'recruiter',
        created_at: new Date().toISOString()
      });
      console.log('✅ Seeded demo recruiter: recruiter@talent.ai');
    }
  } catch (err) {
    console.warn('Notice seeding demo users:', err);
  }
}

export async function register(req: Request, res: Response) {
  try {
    const { name, email, password, role } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'Name, email, and password are required.' }
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        data: null,
        error: { code: 'WEAK_PASSWORD', message: 'Password must be at least 6 characters long.' }
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await DbStore.findUserByEmail(normalizedEmail);
    if (existing) {
      return res.status(409).json({
        data: null,
        error: { code: 'EMAIL_EXISTS', message: 'An account with this email address already exists.' }
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const id = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const userRole = role === 'recruiter' ? 'recruiter' : 'candidate';

    const newUser: UserRecord = {
      id,
      email: normalizedEmail,
      password_hash: passwordHash,
      name: name.trim(),
      role: userRole,
      created_at: new Date().toISOString()
    };

    await DbStore.createUser(newUser);

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      data: {
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          role: newUser.role,
          created_at: newUser.created_at
        },
        token
      },
      error: null
    });
  } catch (error: any) {
    console.error('Error in register:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'SERVER_ERROR', message: error.message || 'Error creating account.' }
    });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: 'Email and password are required.' }
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await DbStore.findUserByEmail(normalizedEmail);

    if (!user) {
      return res.status(401).json({
        data: null,
        error: { code: 'INVALID_CREDENTIALS', message: 'No account found with this email address.' }
      });
    }

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({
        data: null,
        error: { code: 'INVALID_CREDENTIALS', message: 'Incorrect password. Please verify and try again.' }
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          created_at: user.created_at
        },
        token
      },
      error: null
    });
  } catch (error: any) {
    console.error('Error in login:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'SERVER_ERROR', message: error.message || 'Error signing in.' }
    });
  }
}

export async function getMe(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({
        data: null,
        error: { code: 'UNAUTHORIZED', message: 'Not authenticated.' }
      });
    }

    const user = await DbStore.findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({
        data: null,
        error: { code: 'USER_NOT_FOUND', message: 'User profile not found.' }
      });
    }

    return res.json({
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          created_at: user.created_at
        }
      },
      error: null
    });
  } catch (error: any) {
    console.error('Error in getMe:', error);
    return res.status(500).json({
      data: null,
      error: { code: 'SERVER_ERROR', message: error.message || 'Error fetching user session.' }
    });
  }
}

