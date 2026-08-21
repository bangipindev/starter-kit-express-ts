import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class MenuItems extends Model {
  id!: number;
  label!: string;
  link!: string;
  parent!: number;
  sort!: number;
  class!: string;
  menu!: number;
  depth!: number;

  static associate(models: any) {}
}

MenuItems.init(
  {
    label: DataTypes.STRING,
    link: {
      type: DataTypes.STRING,
      defaultValue: "0",
    },
    parent: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    sort: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    class: DataTypes.STRING,
    menu: DataTypes.INTEGER,
    depth: DataTypes.INTEGER,
  },
  {
    sequelize,
    modelName: "MenuItems",
    timestamps: true,
    freezeTableName: true,
  }
);

export default MenuItems;
