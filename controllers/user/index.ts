import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import { Op } from "sequelize";
import db from "../../models";
import { CustomError } from "../../utils/customResponse";
import CustomResponse from "../../utils/customResponse";

const User = db.user;

const UserController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const result = await User.findAll();
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil semua user");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  findAll: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 10;
      const offset = limit * page;
      const totalRows = await User.count();
      const totalPage = Math.ceil(totalRows / limit);
      const result = await User.findAll({
        offset,
        limit,
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data user", 200, {
        page,
        limit,
        totalRows,
        totalPage,
      });
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    const { firstname, lastname, username, email, password } = req.body;

    if (!email || !password) {
      return next(new CustomError("Form tidak boleh kosong"));
    }

    try {
      await User.create({
        firstname,
        lastname,
        username,
        email,
        password,
        published: req.body.published ? req.body.published : false,
      });
      CustomResponse.SendResponseSuccess(res, null, "Berhasil menambahkan user baru", 201);
    } catch (error) {
      next(error);
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const result = await User.findByPk(req.params.id);
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data user");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const user = await User.findByPk(id);

      if (!user) {
        return CustomResponse.SendResponseError(res, "User tidak ditemukan", 404);
      }

      const form: any = {
        firstname: req.body.firstname,
        lastname: req.body.lastname,
        username: req.body.username,
        email: req.body.email,
      };

      if (req.body.password !== "") {
        form.password = req.body.password;
      }

      await user.update(form);
      CustomResponse.SendResponseSuccess(res, null, "User berhasil diperbarui");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const user = await User.findByPk(id);

      if (!user) {
        return CustomResponse.SendResponseError(res, "User tidak ditemukan", 404);
      }

      await user.destroy();
      CustomResponse.SendResponseSuccess(res, null, "User berhasil dihapus");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },
};

export default UserController;
