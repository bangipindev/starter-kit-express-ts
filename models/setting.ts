import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Setting extends Model {
  id!: number;
  domain!: string;
  site_title!: string;
  site_description!: string;
  slogan!: string;
  phone_number!: string;
  address!: string;
  email!: string;
  meta_keyword!: string;
  meta_description!: string;
  logo!: string;
  favicon!: string;

  static associate(models: any) {}
}

Setting.init(
  {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    domain: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    site_title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    site_description: {
      type: DataTypes.STRING,
    },
    slogan: DataTypes.STRING,
    phone_number: DataTypes.STRING,
    address: DataTypes.STRING,
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    meta_keyword: DataTypes.STRING,
    meta_description: DataTypes.STRING,
    logo: DataTypes.STRING,
    favicon: DataTypes.STRING,
  },
  {
    sequelize,
    paranoid: true,
    modelName: "Settings",
  }
);

export default Setting;
