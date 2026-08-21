import { Request, Response, NextFunction } from "express";
import db from "../../models";
import { CustomError } from "../../utils/customResponse";
import CustomResponse from "../../utils/customResponse";
import Slugurl from "../../helpers/slugurl";

const Pages = db.pages;

const PagesController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const result = await Pages.findAll({
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil semua halaman");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  findAll: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 10;
      const offset = limit * page;
      const totalRows = await Pages.count();
      const totalPage = Math.ceil(totalRows / limit);

      const result = await Pages.findAll({
        offset,
        limit,
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(
        res,
        result,
        "Berhasil mengambil data halaman",
        200,
        { page, limit, totalRows, totalPage }
      );
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    const title = req.body.title;
    const slug = Slugurl(title);

    if (!title) {
      return next(new CustomError("Form tidak boleh kosong"));
    }

    try {
      await Pages.create({
        title,
        slug,
        description: req.body.description,
        active: req.body.active,
        layout: req.body.layout,
        keyword_meta: req.body.keyword_meta,
        description_meta: req.body.description_meta,
        published: req.body.published ? req.body.published : false,
      });
      CustomResponse.SendResponseSuccess(
        res,
        null,
        "Berhasil menambah Halaman Baru",
        201
      );
    } catch (error) {
      next(error);
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const result = await Pages.findByPk(req.params.id);
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data halaman");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const pages = await Pages.findByPk(id);

      if (!pages) {
        return CustomResponse.SendResponseError(res, "Halaman tidak ditemukan", 404);
      }

      const slug = Slugurl(req.body.title);

      await pages.update({
        title: req.body.title,
        slug,
        description: req.body.description,
        active: req.body.active,
        layout: req.body.layout,
        keyword_meta: req.body.keyword_meta,
        description_meta: req.body.description_meta,
      });
      CustomResponse.SendResponseSuccess(res, null, "Halaman berhasil diperbarui");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const pages = await Pages.findByPk(id);

      if (!pages) {
        return CustomResponse.SendResponseError(res, "Halaman tidak ditemukan", 404);
      }

      await pages.destroy();
      CustomResponse.SendResponseSuccess(res, null, "Halaman berhasil dihapus");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },
};

export default PagesController;
