import { Request, Response, NextFunction } from "express";
import db from "../../models";
import { CustomError } from "../../utils/customResponse";
import CustomResponse from "../../utils/customResponse";

const Category = db.category;

const CategoryController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const result = await Category.findAll({
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil semua kategori");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  findAll: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 10;
      const offset = limit * page;
      const totalRows = await Category.count();
      const totalPage = Math.ceil(totalRows / limit);

      const result = await Category.findAll({
        offset,
        limit,
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(
        res,
        result,
        "Berhasil mengambil data kategori",
        200,
        { page, limit, totalRows, totalPage }
      );
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    const { category_name } = req.body;

    if (!category_name) {
      return next(new CustomError("Form tidak boleh kosong"));
    }

    try {
      await Category.create({
        category_name,
        published: req.body.published ? req.body.published : false,
      });
      CustomResponse.SendResponseSuccess(
        res,
        null,
        "Berhasil menambahkan kategori baru",
        201
      );
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const result = await Category.findByPk(req.params.id);
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data kategori");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const category = await Category.findByPk(id);

      if (!category) {
        return CustomResponse.SendResponseError(res, "Kategori tidak ditemukan", 404);
      }

      await category.update(req.body);
      CustomResponse.SendResponseSuccess(res, null, "Kategori berhasil diperbarui");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const category = await Category.findByPk(id);

      if (!category) {
        return CustomResponse.SendResponseError(res, "Kategori tidak ditemukan", 404);
      }

      await category.destroy();
      CustomResponse.SendResponseSuccess(res, null, "Kategori berhasil dihapus");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },
};

export default CategoryController;
