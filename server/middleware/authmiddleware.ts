import { Request, Response, NextFunction } from "express";
const jwt = require("jsonwebtoken");

interface AuthenticatedRequest extends Request {
  user?: {
    sub: string;
    role: string;
    username: string;
    exp: number;
    iat: number;
  };
}

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const token = req.cookies?.access_token;

  if (!token) {
    res.status(401).json({ message: "No token provided" });
    return;
  }

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as AuthenticatedRequest["user"];
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

export function requireRole(role: string) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = (req as any).user;

    if (!user) {
      res.status(401).json({ message: "Unauthorized" });
      return; // ✅ stop here
    }

    if (user.role !== role) {
      res.status(403).json({ message: "Forbidden: insufficient permissions" });
      return; // ✅ stop here
    }

    next(); // user has the required role
  };
}



//OLD
// import { Request, Response, NextFunction } from "express";
// const jwt = require("jsonwebtoken");

// export function requireAuth(req: Request, res: Response, next: NextFunction): void {
//   const token = req.cookies?.access_token;

//   if (!token) {
//     res.status(401).json({ message: "No token provided" });
//     return; // stop here
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string);
//     (req as any).user = decoded; // attach user to req object
//     next(); // proceed to the next handler
//   } catch (error) {
//     res.status(401).json({ message: "Invalid or expired token" });
//   }
// }
