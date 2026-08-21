import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Activities extends Model {
  id!: number;
  username!: string;
  description!: string;

  static associate(models: any) {}
}

Activities.init(
  {
    username: DataTypes.STRING,
    description: DataTypes.TEXT,
  },
  {
    sequelize,
    modelName: "Activities",
  }
);

export default Activities;
