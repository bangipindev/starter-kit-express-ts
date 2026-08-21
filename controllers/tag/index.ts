import { Request, Response, NextFunction } from "express";
import db from "../../models";
import { CustomError } from "../../utils/customResponse";
import CustomResponse from "../../utils/customResponse";

const Tag = db.tag;

const TagController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const result = await Tag.findAll({
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil semua tag");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  findAll: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 10;
      const offset = limit * page;
      const totalRows = await Tag.count();
      const totalPage = Math.ceil(totalRows / limit);

      const result = await Tag.findAll({
        offset,
        limit,
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data tag", 200, {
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
    const { tag_name } = req.body;

    if (!tag_name) {
      return next(new CustomError("Form tidak boleh kosong"));
    }

    try {
      await Tag.create({
        tag_name,
        published: req.body.published ? req.body.published : false,
      });
      CustomResponse.SendResponseSuccess(res, null, "Berhasil menambahkan Tag baru", 201);
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const result = await Tag.findByPk(req.params.id);
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data tag");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const tag = await Tag.findByPk(id);

      if (!tag) {
        return CustomResponse.SendResponseError(res, "Tag tidak ditemukan", 404);
      }

      await tag.update(req.body);
      CustomResponse.SendResponseSuccess(res, null, "Tag berhasil diperbarui");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const tag = await Tag.findByPk(id);

      if (!tag) {
        return CustomResponse.SendResponseError(res, "Tag tidak ditemukan", 404);
      }

      await tag.destroy();
      CustomResponse.SendResponseSuccess(res, null, "Tag berhasil dihapus");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },
};

export default TagController;
