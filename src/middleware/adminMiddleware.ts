import { Request, Response, NextFunction } from "express";

const adminMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): Response | void => {

  if (!(req as any).user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  if ((req as any).user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required",
    });
  }

  next();
};

export default adminMiddleware;