import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
      };
    }
  }
}

interface JwtPayload {
  sub?: string;
  role?: string;
}

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token ausente" });
  }

  const token = authHeader.replace("Bearer ", "");

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "supermarket-secret",
    ) as JwtPayload;

    if (!decoded.sub) {
      return res.status(401).json({ message: "Token inválido" });
    }

    req.user = {
      id: decoded.sub,
      role: decoded.role || "EMPLOYEE",
    };

    return next();
  } catch {
    return res.status(401).json({ message: "Token inválido" });
  }
}
