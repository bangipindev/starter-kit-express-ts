import { Request, Response } from "express";
import { Op } from "sequelize";
import db from "../models";

const MenuItem = db.menuitem;

const ChildMenu = async (id: number) => {
  const response = await MenuItem.findAll({ where: { parent: id } });
  return response;
};

export default ChildMenu;
