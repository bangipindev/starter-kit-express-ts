import { Model, DataTypes } from "sequelize";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import sequelize from "../config/database";
import config from "../config";

class User extends Model {
  id!: number;
  firstname!: string;
  lastname!: string;
  username!: string;
  email!: string;
  password!: string;
  refresh_token!: string;
  reset_password_token!: string;
  reset_password_expire!: Date;

  static associate(models: any) {}

  async validPassword(password: string, hash: any): Promise<boolean> {
    return bcrypt.compareSync(password, hash.password);
  }

  async getSignToken(user: User): Promise<string> {
    return jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      config.jwt.secret,
      { expiresIn: parseInt(config.jwt.access_expiry) || 3600 }
    );
  }

  async getSignRefreshToken(user: User): Promise<string> {
    return jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      config.jwt.refresh_secret,
      { expiresIn: parseInt(config.jwt.refresh_expiry) || 604800 }
    );
  }

  async getResetPasswordToken(user: User): Promise<string> {
    const resetToken = crypto.randomBytes(20).toString("hex");
    user.reset_password_token = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");
    (user as any).reset_password_expire = Date.now() + 10 * 60 * 1000;
    return resetToken;
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    firstname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    refresh_token: {
      type: DataTypes.STRING,
    },
    reset_password_token: {
      type: DataTypes.STRING,
    },
    reset_password_expire: {
      type: DataTypes.DATE,
    },
  },
  {
    sequelize,
    timestamps: true,
    modelName: "Users",
    freezeTableName: true,
    hooks: {
      beforeCreate: async (user: any) => {
        if (user.password) {
          const salt = await bcrypt.genSalt(10);
          user.password = bcrypt.hashSync(user.password, salt);
        }
      },
      beforeUpdate: async (user: any) => {
        if (user.password) {
          const salt = bcrypt.genSaltSync(10);
          user.password = bcrypt.hashSync(user.password, salt);
        }
      },
    },
  }
);

export default User;
