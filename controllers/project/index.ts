import { Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";
import db from "../../models";
import { CustomError } from "../../utils/customResponse";
import CustomResponse from "../../utils/customResponse";
import Slugurl from "../../helpers/slugurl";
import RandomString from "../../helpers/randomstring";

const Project = db.project;

const ProjectController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const result = await Project.findAll({
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil semua project");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  findAll: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 10;
      const offset = limit * page;
      const totalRows = await Project.count();
      const totalPage = Math.ceil(totalRows / limit);

      const result = await Project.findAll({
        offset,
        limit,
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(
        res,
        result,
        "Berhasil mengambil data project",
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
    const code = RandomString(8);

    if (!title) {
      return next(new CustomError("Form tidak boleh kosong"));
    }

    try {
      let imagename = "";

      if (req.files) {
        const FilePath = "public/projects/";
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
        code,
        name: title,
        slug,
        description: req.body.description,
        status: parseInt(req.body.status),
        link_url: req.body.link,
        published: req.body.published ? req.body.published : false,
      };

      if (imagename) {
        data.image = imagename;
      }

      await Project.create(data);
      CustomResponse.SendResponseSuccess(
        res,
        null,
        "Berhasil menambah Project Baru",
        201
      );
    } catch (error) {
      next(error);
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const result = await Project.findByPk(req.params.id);
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data project");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  update: async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const slug = Slugurl(req.body.title);

    try {
      const response = await Project.findByPk(id);
      if (!response) {
        return CustomResponse.SendResponseError(res, "Project tidak ditemukan", 404);
      }

      let imagename = "";

      if (req.files) {
        const FilePath = "public/projects/";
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
        name: req.body.title,
        slug,
        description: req.body.description,
        status: req.body.status,
        link_url: req.body.link,
      };

      if (imagename) {
        form.image = imagename;
      }

      await response.update(form);
      CustomResponse.SendResponseSuccess(res, null, "Project berhasil diperbarui");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const project = await Project.findByPk(id);

      if (!project) {
        return CustomResponse.SendResponseError(res, "Project tidak ditemukan", 404);
      }

      await project.destroy();
      CustomResponse.SendResponseSuccess(res, null, "Project berhasil dihapus");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },
};

export default ProjectController;
