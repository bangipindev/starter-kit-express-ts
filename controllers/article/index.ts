import { Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";
import db from "../../models";
import CustomResponse, { CustomError } from "../../utils/customResponse";
import Slugurl from "../../helpers/slugurl";

const Article = db.article;

const ArticleController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const result = await Article.findAll({
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil semua artikel");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  findAll: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 10;
      const offset = limit * page;
      const totalRows = await Article.count();
      const totalPage = Math.ceil(totalRows / limit);

      const result = await Article.findAll({
        offset,
        limit,
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(
        res,
        result,
        "Berhasil mengambil data artikel",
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
      let imagename = "";

      if (req.files) {
        const FilePath = "public/articles/";
        const image = req.files.image as any;
        const allowedType = [".png", ".jpg", ".jpeg"];

        if (!image) {
          return CustomResponse.SendResponseError(res, "File tidak ditemukan.", 422);
        }

        const extImage = path.extname(image.name);
        imagename = "image" + "-" + Date.now() + image.md5 + extImage;

        if (!allowedType.includes(extImage.toLowerCase()))
          return CustomResponse.SendResponseError(res, "Invalid Type Image", 422);
        if (image.size > 5000000)
          return CustomResponse.SendResponseError(
            res,
            "Image must be less than 5 MB",
            422
          );

        image.mv(`${FilePath}${imagename}`, (err: any) => {
          if (err) return CustomResponse.SendResponseError(res, err.message, 500);
        });
      }

      const data = {
        title,
        slug,
        category: req.body.category,
        tag: req.body.tag,
        description: req.body.description,
        author: req.body.author,
        show_author: req.body.showauthor,
        caption: req.body.caption,
        status: req.body.status,
        image: imagename || undefined,
        keyword_meta: req.body.keyword_meta,
        description_meta: req.body.description_meta,
        published: req.body.published ? req.body.published : false,
      };

      await Article.create(data);
      CustomResponse.SendResponseSuccess(res, null, "Berhasil menambah Artikel Baru", 201);
    } catch (error) {
      next(error);
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const result = await Article.findByPk(req.params.id);
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data artikel");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  update: async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const slug = Slugurl(req.body.title);

    try {
      const response = await Article.findByPk(id);
      if (!response) {
        return CustomResponse.SendResponseError(res, "Artikel tidak ditemukan", 404);
      }

      let imagename = "";

      if (req.files) {
        const FilePath = "public/articles/";
        const image = req.files.image as any;
        const oldimage = response.image;
        const allowedType = [".png", ".jpg", ".jpeg"];

        if (image) {
          if (!image) {
            return CustomResponse.SendResponseError(res, "File tidak ditemukan.", 422);
          }

          const extImage = path.extname(image.name);
          imagename = "image" + "-" + Date.now() + image.md5 + extImage;

          if (!allowedType.includes(extImage.toLowerCase()))
            return CustomResponse.SendResponseError(res, "Invalid Type Image", 422);
          if (image.size > 5000000)
            return CustomResponse.SendResponseError(
              res,
              "Image must be less than 5 MB",
              422
            );

          image.mv(`${FilePath}${imagename}`, (err: any) => {
            if (err) return CustomResponse.SendResponseError(res, err.message, 500);
          });

          if (oldimage !== "" || oldimage !== null) {
            try {
              fs.unlinkSync(`${FilePath}${response.image}`);
            } catch (error) {}
          }
        }
      }

      const form: any = {
        title: req.body.title,
        slug,
        category: req.body.category,
        tag: req.body.tag,
        description: req.body.description,
        author: req.body.author,
        show_author: req.body.showauthor,
        caption: req.body.caption,
        status: req.body.status,
        keyword_meta: req.body.keyword_meta,
        description_meta: req.body.description_meta,
      };

      if (imagename) {
        form.image = imagename;
      }

      await response.update(form);
      CustomResponse.SendResponseSuccess(res, null, "Artikel berhasil diperbarui");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const article = await Article.findByPk(id);

      if (!article) {
        return CustomResponse.SendResponseError(res, "Artikel tidak ditemukan", 404);
      }

      await article.destroy();
      CustomResponse.SendResponseSuccess(res, null, "Artikel berhasil dihapus");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },
};

export default ArticleController;
