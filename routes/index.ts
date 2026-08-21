import express from "express";
import {
  AuthController,
  UserController,
  SettingController,
  CategoryController,
  TagController,
  ArticleController,
  UploadImgController,
  PagesController,
  BannerController,
  ProjectController,
  MenuController,
} from "../controllers";
import { Protect } from "../middleware";

const auth = express.Router();
const upload = express.Router();
const userrouter = express.Router();
const settingrouter = express.Router();
const categoryrouter = express.Router();
const tagrouter = express.Router();
const articlerouter = express.Router();
const pagesrouter = express.Router();
const bannerrouter = express.Router();
const projectrouter = express.Router();
const menurouter = express.Router();

const routes = (app: express.Application) => {
  app.use(function (req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "Authorization, Origin, Content-Type, Accept"
    );
    next();
  });

  /********** AUTH **************/
  auth.post("/login", AuthController.Login);
  auth.post("/register", AuthController.Register);
  auth.delete("/logout", AuthController.Logout);
  auth.post("/refreshToken", AuthController.refreshToken);
  auth.post("/forgot-password", AuthController.Forgotpassword);
  auth.put("/reset-password/:resetToken", AuthController.Resetpassword);

  /********** UPLOAD IMAGE **************/
  upload.post("/", UploadImgController.create);

  /********** USER **************/
  userrouter.get("/", UserController.findAll);
  userrouter.post("/", UserController.create);
  userrouter.get("/:id", UserController.findOne);
  userrouter.put("/:id", UserController.update);
  userrouter.delete("/:id", UserController.delete);

  /********** SETTING **************/
  settingrouter.get("/", SettingController.findAll);
  settingrouter.put("/:id", SettingController.update);

  /********** CATEGORY **************/
  categoryrouter.get("/", CategoryController.findAll);
  categoryrouter.get("/all", CategoryController.getAll);
  categoryrouter.post("/", CategoryController.create);
  categoryrouter.get("/:id", CategoryController.findOne);
  categoryrouter.put("/:id", CategoryController.update);
  categoryrouter.delete("/:id", CategoryController.delete);

  /********** TAGS **************/
  tagrouter.get("/", TagController.findAll);
  tagrouter.get("/all", TagController.getAll);
  tagrouter.post("/", TagController.create);
  tagrouter.get("/:id", TagController.findOne);
  tagrouter.put("/:id", TagController.update);
  tagrouter.delete("/:id", TagController.delete);

  /********** ARTIKEL **************/
  articlerouter.get("/", ArticleController.findAll);
  articlerouter.get("/all", ArticleController.getAll);
  articlerouter.post("/", ArticleController.create);
  articlerouter.get("/:id", ArticleController.findOne);
  articlerouter.put("/:id", ArticleController.update);
  articlerouter.delete("/:id", ArticleController.delete);

  /********** PAGES **************/
  pagesrouter.get("/", PagesController.findAll);
  pagesrouter.get("/all", PagesController.getAll);
  pagesrouter.post("/", PagesController.create);
  pagesrouter.get("/:id", PagesController.findOne);
  pagesrouter.put("/:id", PagesController.update);
  pagesrouter.delete("/:id", PagesController.delete);

  /********** BANNER **************/
  bannerrouter.get("/", BannerController.findAll);
  bannerrouter.get("/all", BannerController.getAll);
  bannerrouter.post("/", BannerController.create);
  bannerrouter.get("/:id", BannerController.findOne);
  bannerrouter.put("/:id", BannerController.update);
  bannerrouter.delete("/:id", BannerController.delete);

  /********** PROJECT **************/
  projectrouter.get("/", ProjectController.findAll);
  projectrouter.get("/all", ProjectController.getAll);
  projectrouter.post("/", ProjectController.create);
  projectrouter.get("/:id", ProjectController.findOne);
  projectrouter.put("/:id", ProjectController.update);
  projectrouter.delete("/:id", ProjectController.delete);

  /********** MENU **************/
  menurouter.get("/", MenuController.findAll);
  menurouter.get("/all", MenuController.getAll);
  menurouter.get("/:id", MenuController.findOne);
  menurouter.post("/item/add", MenuController.create);
  menurouter.get("/item/:id", MenuController.findItemAll);
  menurouter.get("/item/:id/:any", MenuController.findDetailItem);

  /********** ALIASES **************/
  app.use("/api/auth", auth);
  app.use("/api/uploadImg", upload);
  app.use("/api/v1/users", Protect, userrouter);
  app.use("/api/v1/settings", Protect, settingrouter);
  app.use("/api/v1/category", Protect, categoryrouter);
  app.use("/api/v1/tags", Protect, tagrouter);
  app.use("/api/v1/articles", Protect, articlerouter);
  app.use("/api/v1/pages", Protect, pagesrouter);
  app.use("/api/v1/banner", Protect, bannerrouter);
  app.use("/api/v1/project", Protect, projectrouter);
  app.use("/api/v1/menu", Protect, menurouter);
};

export default routes;
