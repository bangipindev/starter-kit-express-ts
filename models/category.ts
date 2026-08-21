import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Category extends Model {
  id!: number;
  category_name!: string;

  static associate(models: any) {}
}

Category.init(
  {
    category_name: DataTypes.STRING,
  },
  {
    sequelize,
    modelName: "Categories",
    paranoid: true,
    timestamps: true,
    freezeTableName: true,
  }
);

export default Category;
