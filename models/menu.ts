import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Menu extends Model {
  id!: number;
  parent!: number;
  name!: string;
  slug!: string;

  static associate(models: any) {}
}

Menu.init(
  {
    parent: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    name: DataTypes.STRING,
    slug: DataTypes.STRING,
  },
  {
    sequelize,
    modelName: "Menus",
    timestamps: true,
    freezeTableName: true,
  }
);

export default Menu;
