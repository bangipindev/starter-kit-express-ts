import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Pages extends Model {
  id!: number;
  title!: string;
  slug!: string;
  description!: string;
  active!: string;
  layout!: string;
  keyword_meta!: string;
  description_meta!: string;

  static associate(models: any) {}
}

Pages.init(
  {
    title: DataTypes.STRING,
    slug: DataTypes.STRING,
    description: DataTypes.TEXT,
    active: {
      type: DataTypes.ENUM("true", "false"),
      defaultValue: "true",
    },
    layout: DataTypes.STRING,
    keyword_meta: DataTypes.TEXT,
    description_meta: DataTypes.TEXT,
  },
  {
    sequelize,
    modelName: "Pages",
    paranoid: true,
    timestamps: true,
    freezeTableName: true,
  }
);

export default Pages;
