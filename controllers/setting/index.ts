import { Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";
import db from "../../models";
import { CustomError } from "../../utils/customResponse";
import CustomResponse from "../../utils/customResponse";

const Setting = db.setting;

const SettingController = {
  findAll: async (req: Request, res: Response) => {
    try {
      const result = await Setting.findAll();
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data pengaturan");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    const { domain, site_title } = req.body;

    if (!domain || !site_title) {
      return next(new CustomError("Form tidak boleh kosong"));
    }

    try {
      await Setting.create({
        domain,
        site_title,
        slogan: req.body.slogan,
        site_description: req.body.site_description,
        phone_number: req.body.phone_number,
        address: req.body.address,
        email: req.body.email,
        meta_keyword: req.body.meta_keyword,
        meta_description: req.body.meta_description,
        logo: req.body.logo,
        favicon: req.body.favicon,
        published: req.body.published ? req.body.published : false,
      });
      CustomResponse.SendResponseSuccess(
        res,
        null,
        "Berhasil menambah Pengaturan Sistem",
        201
      );
    } catch (error) {
      next(error);
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const result = await Setting.findByPk(req.params.id);
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data pengaturan");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  update: async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;

    try {
      const response = await Setting.findByPk(id);
      if (!response) {
        return CustomResponse.SendResponseError(res, "Data tidak ditemukan", 404);
      }

      if (req.files) {
        const FilePath = "public/images/";
        const logo = req.files.logo as any;
        const favicon = req.files.favicon as any;
        const oldlogo = response.logo;
        const oldfavicon = response.favicon;

        let logoname = "";
        let faviconname = "";

        const allowedType = [".png", ".jpg", ".jpeg"];

        if (logo && favicon) {
          if (!logo || !favicon) {
            return CustomResponse.SendResponseError(res, "File tidak ditemukan.", 422);
          }

          const extLogo = path.extname(logo.name);
          logoname = "logo" + "-" + Date.now() + logo.md5 + extLogo;

          if (!allowedType.includes(extLogo.toLowerCase()))
            return CustomResponse.SendResponseError(res, "Invalid Type Logo", 422);
          if (logo.size > 5000000)
            return CustomResponse.SendResponseError(
              res,
              "Image must be less than 5 MB",
              422
            );

          logo.mv(`${FilePath}${logoname}`, (err: any) => {
            if (err)
              return CustomResponse.SendResponseError(res, err.message, 500);
          });

          const extfavicon = path.extname(favicon.name);
          faviconname =
            "favicon" + "-" + Date.now() + favicon.md5 + extfavicon;

          if (!allowedType.includes(extfavicon.toLowerCase()))
            return CustomResponse.SendResponseError(res, "Invalid Type favicon", 422);
          if (favicon.size > 5000000)
            return CustomResponse.SendResponseError(
              res,
              "Image must be less than 5 MB",
              422
            );

          favicon.mv(`${FilePath}${faviconname}`, (err: any) => {
            if (err)
              return CustomResponse.SendResponseError(res, err.message, 500);
          });

          if (oldlogo !== "" || oldfavicon !== "") {
            try {
              fs.unlinkSync(`${FilePath}${oldlogo}`);
              fs.unlinkSync(`${FilePath}${oldfavicon}`);
            } catch (error) {}
          }
        }

        if (logo && favicon === undefined) {
          if (!logo) {
            return CustomResponse.SendResponseError(res, "File tidak ditemukan.", 422);
          }

          const extLogo = path.extname(logo.name);
          logoname = "logo" + "-" + Date.now() + logo.md5 + extLogo;

          if (!allowedType.includes(extLogo.toLowerCase()))
            return CustomResponse.SendResponseError(res, "Invalid Type Logo", 422);
          if (logo.size > 5000000)
            return CustomResponse.SendResponseError(
              res,
              "Image must be less than 5 MB",
              422
            );

          logo.mv(`${FilePath}${logoname}`, (err: any) => {
            if (err)
              return CustomResponse.SendResponseError(res, err.message, 500);
          });

          if (oldlogo !== "") {
            try {
              fs.unlinkSync(`${FilePath}${oldlogo}`);
            } catch (error) {}
          }

          faviconname = oldfavicon;
        }

        if (favicon && logo === undefined) {
          if (!favicon) {
            return CustomResponse.SendResponseError(res, "File tidak ditemukan.", 422);
          }

          const extfavicon = path.extname(favicon.name);
          faviconname =
            "favicon" + "-" + Date.now() + favicon.md5 + extfavicon;

          if (!allowedType.includes(extfavicon.toLowerCase()))
            return CustomResponse.SendResponseError(res, "Invalid Type favicon", 422);
          if (favicon.size > 5000000)
            return CustomResponse.SendResponseError(
              res,
              "Image must be less than 5 MB",
              422
            );

          favicon.mv(`${FilePath}${faviconname}`, (err: any) => {
            if (err)
              return CustomResponse.SendResponseError(res, err.message, 500);
          });

          logoname = oldlogo;
          if (oldfavicon !== "") {
            try {
              fs.unlinkSync(`${FilePath}${oldfavicon}`);
            } catch (error) {}
          }
        }

        await response.update({
          domain: req.body.domain,
          site_title: req.body.site_title,
          slogan: req.body.slogan,
          site_description: req.body.site_description,
          phone_number: req.body.phone_number,
          address: req.body.address,
          email: req.body.email,
          meta_keyword: req.body.meta_keyword,
          meta_description: req.body.meta_description,
          logo: logoname,
          favicon: faviconname,
        });
      } else {
        await response.update({
          domain: req.body.domain,
          site_title: req.body.site_title,
          slogan: req.body.slogan,
          site_description: req.body.site_description,
          phone_number: req.body.phone_number,
          address: req.body.address,
          email: req.body.email,
          meta_keyword: req.body.meta_keyword,
          meta_description: req.body.meta_description,
        });
      }

      CustomResponse.SendResponseSuccess(res, null, "Sistem berhasil diperbarui");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },
};

export default SettingController;
