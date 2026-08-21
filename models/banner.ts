import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Banner extends Model {
  id!: number;
  title!: string;
  image!: string;
  link_url!: string;
  status!: string;

  static associate(models: any) {}
}

Banner.init(
  {
    title: DataTypes.STRING,
    image: DataTypes.STRING,
    link_url: DataTypes.STRING,
    status: {
      type: DataTypes.ENUM("true", "false"),
      defaultValue: "true",
    },
  },
  {
    sequelize,
    modelName: "Banners",
    paranoid: true,
    timestamps: true,
    freezeTableName: true,
  }
);

export default Banner;
