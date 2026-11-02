import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'neon_auth_super_secret_jwt_key_2026';

export interface AuthenticatedUser {
  id: string;
  email: string;
  name: string;
  role: 'candidate' | 'recruiter';
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

/**
 * Middleware that requires a valid JWT token.
 * Blocks unauthenticated requests with HTTP 401.
 */
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      data: null,
      error: { code: 'UNAUTHORIZED', message: 'Authentication required. Please sign in.' }
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AuthenticatedUser;
    req.user = {
      id: decoded.id,
      email: decoded.email,
      name: decoded.name,
      role: decoded.role || 'candidate'
    };
    next();
  } catch (err: any) {
    return res.status(401).json({
      data: null,
      error: { code: 'TOKEN_INVALID', message: 'Session token has expired or is invalid. Please sign in again.' }
    });
  }
}

/**
 * Middleware that extracts user info if a token is present,
 * but allows guest requests through without blocking.
 */
export function optionalAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    req.user = undefined;
    return next();
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AuthenticatedUser;
    req.user = {
      id: decoded.id,
      email: decoded.email,
      name: decoded.name,
      role: decoded.role || 'candidate'
    };
  } catch (err) {
    req.user = undefined;
  }
  next();
}

