import { Sequelize } from "sequelize";
import config from "../index";

const dbConfig = config.database;

const sequelize = new Sequelize(
  dbConfig.name,
  dbConfig.user,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: parseInt(dbConfig.port) || 3306,
    dialect: (dbConfig.driver as any) || "mysql",
    pool: {
      max: parseInt(dbConfig.pool?.max_open) || 100,
      min: parseInt(dbConfig.pool?.max_idle) || 0,
      acquire: (parseInt(dbConfig.pool?.max_lifetime) || 60) * 60 * 1000,
      idle: (parseInt(dbConfig.pool?.max_idle_time) || 5) * 60 * 1000,
    },
    define: {
      underscored: true,
      freezeTableName: true,
      timestamps: false,
    },
    dialectOptions: {
      dateStrings: true,
      typeCast: function (field: any, next: any) {
        if (field.type === "DATETIME") {
          return field.string();
        }
        return next();
      },
      ssl: dbConfig.sslmode === "require" ? { rejectUnauthorized: false } : false,
    },
  }
);

export default sequelize;
