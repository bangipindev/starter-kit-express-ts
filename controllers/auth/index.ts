import { Request, Response, NextFunction } from "express";
import jwt, { decode } from "jsonwebtoken";
import crypto from "crypto";
import db from "../../models";
import { CustomError } from "../../utils/customResponse";
import CustomResponse from "../../utils/customResponse";
import sendEmail from "../../utils/SendEmail";
import config from "../../config";

const User = db.user;

const sendToken = async (user: any, statusCode: number, res: Response) => {
  const accessToken = await user.getSignToken(user);
  const refreshToken = await user.getSignRefreshToken(user);
  const decodedExp = decode(accessToken) as any;
  const expiresIn = decodedExp.exp;
  await User.update(
    { refresh_token: refreshToken },
    { where: { id: user.id } }
  );

  CustomResponse.SendResponseSuccess(
    res,
    {
      id: user.id,
      firstname: user.firstname,
      lastname: user.lastname,
      username: user.username,
      email: user.email,
      accessToken,
      refreshToken,
      expiresIn,
    },
    "Success",
    statusCode
  );
};

const AuthController = {
  Register: async (req: Request, res: Response, next: NextFunction) => {
    const data = {
      firstname: req.body.firstname,
      lastname: req.body.lastname,
      username: req.body.username,
      email: req.body.email,
      password: req.body.password,
      refresh_token: "",
      published: req.body.published ? req.body.published : false,
    };
    try {
      const user = await User.create(data);
      sendToken(user, 201, res);
    } catch (error) {
      next(error);
    }
  },

  Login: async (req: Request, res: Response, next: NextFunction) => {
    const email = req.body.email;
    const password = req.body.password;
    if (!email || !password) {
      return next(new CustomError("Email dan Password harus di isi"));
    }
    try {
      const user = await User.findOne({ where: { email: email }, limit: 1 });
      if (!user) {
        return next(new CustomError("Invalid Credentials"));
      }
      const isMatch = await user.validPassword(password, user);
      if (!isMatch) {
        return next(new CustomError("Invalid Credentials"));
      }
      sendToken(user, 200, res);
    } catch (error: any) {
      CustomResponse.SendResponseError(res, error.message, 500);
    }
  },

  Logout: async (req: Request, res: Response) => {
    const refreshToken = req.body.token;
    if (!refreshToken) return res.sendStatus(204);
    const user = await User.findOne({
      where: { refresh_token: refreshToken },
      raw: true,
      plain: true,
    });
    if (!user) return res.sendStatus(204);
    const userId = user.id;
    await User.update({ refresh_token: null }, { where: { id: userId } });
    res.clearCookie("refreshToken");
    return res.sendStatus(200);
  },

  refreshToken: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const refreshToken = req.body.refreshToken;
      if (!refreshToken) {
        return next(new CustomError("Refresh Token dibutuhkan", 403));
      }
      const user = await User.findOne({
        where: { refresh_token: refreshToken },
      });
      if (!user) {
        return next(new CustomError("User tidak ditemukan", 404));
      }
      jwt.verify(
        refreshToken,
        config.jwt.refresh_secret,
        (err: any, decoded: any) => {
          if (err) {
            return next(new CustomError("Unauthorized this route", 401));
          }
          const accessToken = jwt.sign(
            {
              id: user.id,
              username: user.username,
              email: user.email,
            },
            config.jwt.secret,
            { expiresIn: parseInt(config.jwt.access_expiry) || 3600 }
          );
          CustomResponse.SendResponseSuccess(res, { accessToken }, "Token refreshed");
        }
      );
    } catch (error) {
      console.log(error);
    }
  },

  Forgotpassword: async (req: Request, res: Response, next: NextFunction) => {
    const { email } = req.body;
    if (!email) {
      return next(new CustomError("Email harus diisi"));
    }
    try {
      const user = await User.findOne({ email });
      if (!user) {
        return next(new CustomError("Email tidak terkirim", 404));
      }
      const resetToken = user.getResetPasswordToken(user);
      await user.save();

      const resetUrl = `http://localhost:8081/passwordreset/${resetToken}`;
      const message = `You have requested a password reset
                              <p>Plesae go to thi link to reset your password</p>
                              <a href=${resetUrl} clicktracking=off>${resetUrl}</a>
                              `;
      try {
        await sendEmail({
          to: user.email,
          subject: "Password Reset Request",
          text: message,
        });
        CustomResponse.SendResponseSuccess(res, null, "Email Sent");
      } catch (error) {
        user.reset_password_token = undefined!;
        (user as any).reset_password_expire = undefined;
        await user.save();
        return next(new CustomError("Email could not be send", 500));
      }
    } catch (error) {
      next(error);
    }
  },

  Resetpassword: async (req: Request, res: Response, next: NextFunction) => {
    const resetpasswordToken = crypto
      .createHash("sha256")
      .update(req.params.resetToken)
      .digest("hex");

    try {
      const user = await User.findOne({
        where: {
          reset_password_token: resetpasswordToken,
          reset_password_expire: { [db.Sequelize.Op.gt]: Date.now() },
        },
      });
      if (!user) {
        return next(new CustomError("Invalid reset token", 400));
      }
      user.password = req.body.password;
      user.reset_password_token = undefined!;
      (user as any).reset_password_expire = undefined;
      await user.save();

      CustomResponse.SendResponseSuccess(res, null, "Password reset success", 201);
    } catch (error) {
      next(error);
    }
  },
};

export default AuthController;
