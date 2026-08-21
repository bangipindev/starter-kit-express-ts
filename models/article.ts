import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Article extends Model {
  id!: number;
  title!: string;
  slug!: string;
  category!: string;
  tag!: string;
  description!: string;
  author!: string;
  show_author!: string;
  caption!: string;
  status!: string;
  image!: string;
  description_meta!: string;
  keyword_meta!: string;
  read!: number;

  static associate(models: any) {}
}

Article.init(
  {
    title: DataTypes.STRING,
    slug: DataTypes.STRING,
    category: DataTypes.STRING,
    tag: DataTypes.STRING,
    description: DataTypes.TEXT,
    author: DataTypes.STRING,
    show_author: {
      type: DataTypes.ENUM("true", "false"),
      defaultValue: "true",
    },
    caption: DataTypes.STRING,
    status: {
      type: DataTypes.ENUM("true", "false"),
      defaultValue: "true",
    },
    image: DataTypes.STRING,
    description_meta: DataTypes.STRING,
    keyword_meta: DataTypes.TEXT,
    read: DataTypes.INTEGER,
  },
  {
    sequelize,
    modelName: "Articles",
    paranoid: true,
    timestamps: true,
    freezeTableName: true,
  }
);

export default Article;
