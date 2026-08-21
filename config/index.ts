import fs from "fs";
import path from "path";
import * as yaml from "js-yaml";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

function replaceEnvVars(obj: any): any {
  if (typeof obj === "string") {
    return obj.replace(/\$\{(\w+)\}/g, (_, key) => {
      return process.env[key] || "";
    });
  }

  if (Array.isArray(obj)) {
    return obj.map(replaceEnvVars);
  }

  if (typeof obj === "object" && obj !== null) {
    const result: any = {};
    for (const key in obj) {
      result[key] = replaceEnvVars(obj[key]);
    }
    return result;
  }

  return obj;
}

function loadConfig(): any {
  const configPath = path.join(__dirname, "config.yml");
  const fileContents = fs.readFileSync(configPath, "utf8");
  const rawConfig = yaml.load(fileContents);
  return replaceEnvVars(rawConfig);
}

const config = loadConfig();

export default config;
