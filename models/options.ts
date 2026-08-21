import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Options extends Model {
  id!: number;
  title!: string;
  slug!: string;
  description!: string;
  status!: string;

  static associate(models: any) {}
}

Options.init(
  {
    title: DataTypes.STRING,
    slug: DataTypes.STRING,
    description: DataTypes.STRING,
    status: {
      type: DataTypes.ENUM("true", "false"),
      defaultValue: "true",
    },
  },
  {
    sequelize,
    modelName: "Options",
    timestamps: true,
    freezeTableName: true,
  }
);

export default Options;
