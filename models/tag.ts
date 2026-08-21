import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Tag extends Model {
  id!: number;
  tag_name!: string;

  static associate(models: any) {}
}

Tag.init(
  {
    tag_name: DataTypes.STRING,
  },
  {
    sequelize,
    modelName: "Tags",
    paranoid: true,
    timestamps: true,
    freezeTableName: true,
  }
);

export default Tag;
