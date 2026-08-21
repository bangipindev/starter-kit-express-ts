import { Request, Response, NextFunction } from "express";
import path from "path";
import CustomResponse from "../../utils/customResponse";

const UploadImgController = {
  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const FilePath = "public/images/";
      const image = req.files?.uploadImg as any;
      const allowedType = [".png", ".jpg", ".jpeg"];

      if (!image) {
        return CustomResponse.SendResponseError(res, "File tidak ditemukan.", 422);
      }

      const extImage = path.extname(image.name);
      const imagename = "image" + "-" + Date.now() + image.md5 + extImage;

      if (!allowedType.includes(extImage.toLowerCase()))
        return CustomResponse.SendResponseError(res, "Invalid Type Image", 422);
      if (image.size > 5000000)
        return CustomResponse.SendResponseError(res, "Image must be less than 5 MB", 422);

      image.mv(`${FilePath}${imagename}`, (err: any) => {
        if (err) return CustomResponse.SendResponseError(res, err.message, 500);
      });

      CustomResponse.SendResponseSuccess(
        res,
        { url: `${FilePath}${imagename}` },
        "Berhasil upload gambar",
        201
      );
    } catch (err) {
      next(err);
    }
  },
};

export default UploadImgController;
