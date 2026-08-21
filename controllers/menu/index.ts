import { Request, Response, NextFunction } from "express";
import { Op } from "sequelize";
import db from "../../models";
import CustomResponse from "../../utils/customResponse";

const Menu = db.menu;
const MenuItem = db.menuitem;

const MenuController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const result = await Menu.findAll({
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil semua menu");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  findAll: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 10;
      const offset = limit * page;
      const totalRows = await Menu.count();
      const totalPage = Math.ceil(totalRows / limit);

      const result = await Menu.findAll({
        offset,
        limit,
        order: [["id", "DESC"]],
      });
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data menu", 200, {
        page,
        limit,
        totalRows,
        totalPage,
      });
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 500);
    }
  },

  findOne: async (req: Request, res: Response) => {
    try {
      const result = await Menu.findByPk(req.params.id);
      CustomResponse.SendResponseSuccess(res, result, "Berhasil mengambil data menu");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  findItemAll: async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const items = await MenuItem.findAll({
        where: {
          [Op.and]: [{ menu: id }, { parent: 0 }],
        },
      });

      const newArr = items.map((element: any) => ({
        id: element.id,
        label: element.label,
        link: element.link,
        parent: element.parent,
        sort: element.sort,
        created_at: element.createdAt,
        updated_at: element.updatedAt,
      }));

      CustomResponse.SendResponseSuccess(res, newArr, "Berhasil mengambil data item menu");
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  findDetailItem: async (req: Request, res: Response) => {
    try {
      const { id, any } = req.params;
      const result = await MenuItem.findAll({
        where: {
          [Op.and]: [{ id: any }, { menu: id }, { parent: 0 }],
        },
      });
      CustomResponse.SendResponseSuccess(
        res,
        result,
        "Berhasil mengambil detail item menu"
      );
    } catch (err: any) {
      CustomResponse.SendResponseError(res, err.message, 409);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await MenuItem.create({
        label: req.body.label,
        link: req.body.link,
        menu: req.body.menu,
        parent: req.body.parent,
        published: req.body.published ? req.body.published : false,
      });
      CustomResponse.SendResponseSuccess(
        res,
        null,
        "Berhasil menambah Item Menu Baru",
        201
      );
    } catch (error) {
      next(error);
    }
  },
};

export default MenuController;
