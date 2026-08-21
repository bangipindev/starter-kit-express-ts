import { Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";
import db from "../../models";
import { CustomError } from "../../utils/customResponse";
import CustomResponse from "../../utils/customResponse";
import Slugurl from "../../helpers/slugurl";

const Banner = db.banner;

const BannerController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const result = await Banner.findAll({
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil semua banner");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  findAll: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 10;
      const offset = limit * page;
      const totalRows = await Banner.count();
      const totalPage = Math.ceil(totalRows / limit);

      const result = await Banner.findAll({
        offset,
        limit,
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(
        res,
        result,
        "Berhasil mengambil data banner",
        200,
        { page, limit, totalRows, totalPage }
      );
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    const title = req.body.title;

    if (!title) {
      return next(new CustomError("Form tidak boleh kosong"));
    }

    try {
      let imagename = "";

      if (req.files) {
        const FilePath = "public/banner/";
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

      const data: any = {
        title,
        link_url: req.body.link_url,
        status: req.body.status,
        published: req.body.published ? req.body.published : false,
      };

      if (imagename) {
        data.image = imagename;
      }

      await Banner.create(data);
      CustomResponse.SendResponseSuccess(res, null, "Berhasil menambah Banner Baru", 201);
    } catch (error) {
      next(error);
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const result = await Banner.findByPk(req.params.id);
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data banner");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  update: async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;

    try {
      const response = await Banner.findByPk(id);
      if (!response) {
        return CustomResponse.SendResponseError(res, "Banner tidak ditemukan", 404);
      }

      let imagename = "";

      if (req.files) {
        const FilePath = "public/banner/";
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
        link_url: req.body.link_url,
        status: req.body.status,
      };

      if (imagename) {
        form.image = imagename;
      }

      await response.update(form);
      CustomResponse.SendResponseSuccess(res, null, "Banner berhasil diperbarui");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const banner = await Banner.findByPk(id);

      if (!banner) {
        return CustomResponse.SendResponseError(res, "Banner tidak ditemukan", 404);
      }

      await banner.destroy();
      CustomResponse.SendResponseSuccess(res, null, "Banner berhasil dihapus");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },
};

export default BannerController;
