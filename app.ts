import express from "express";
import cors from "cors";
import fileUpload from "express-fileupload";
import routes from "./routes";
import CustomResponse from "./utils/customResponse";
import config from "./config";
import sequelize from "./config/database";

const app = express();
const PORT = config.app.port || 8081;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());
app.use(express.static("public"));

routes(app);
app.use(CustomResponse.ErrorHandler);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};

startServer();

export default app;
