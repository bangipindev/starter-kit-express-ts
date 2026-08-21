import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Projects extends Model {
  id!: number;
  code!: string;
  name!: string;
  slug!: string;
  description!: string;
  status!: number;
  image!: string;
  link_url!: string;

  static associate(models: any) {}
}

Projects.init(
  {
    code: DataTypes.STRING,
    name: DataTypes.STRING,
    slug: DataTypes.STRING,
    description: DataTypes.TEXT,
    status: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    image: DataTypes.STRING,
    link_url: DataTypes.STRING,
  },
  {
    sequelize,
    modelName: "Projects",
    paranoid: true,
    timestamps: true,
    freezeTableName: true,
  }
);

export default Projects;
