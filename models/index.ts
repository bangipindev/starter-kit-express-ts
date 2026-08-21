import Sequelize from "sequelize";
import sequelize from "../config/database";
import User from "./user";
import Setting from "./setting";
import Category from "./category";
import Tag from "./tag";
import Article from "./article";
import Pages from "./pages";
import Banner from "./banner";
import Projects from "./projects";
import Menu from "./menu";
import MenuItems from "./menuitems";

const db: any = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.user = User;
db.setting = Setting;
db.category = Category;
db.tag = Tag;
db.article = Article;
db.pages = Pages;
db.banner = Banner;
db.project = Projects;
db.menu = Menu;
db.menuitem = MenuItems;

export default db;
