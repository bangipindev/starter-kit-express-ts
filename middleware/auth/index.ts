import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import db from "../../models";
import { CustomError } from "../../utils/customResponse";
import { JwtPayload } from "../../types";
import config from "../../config";

const User = db.user;

const Protect = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new CustomError("Not token provided", 403));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      config.jwt.secret
    ) as JwtPayload;
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return next(new CustomError("No user found with this id", 404));
    }
    (req as any).user = user;
    next();
  } catch (error) {
    if (error) {
      return next(
        new CustomError("Unauthorized! Access Token was expired!", 401)
      );
    }
    return next(
      new CustomError("Not Authorized to access this route", 401)
    );
  }
};

export default Protect;
