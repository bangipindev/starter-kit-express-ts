import fs from "fs";
import path from "path";
import crypto from "crypto";

export const randomFilename = (length: number): string => {
  return crypto.randomBytes(length).toString("hex");
};

export const getValidExtension = (filename: string): string | false => {
  const formatAllowed = ["jpg", "jpeg", "png"];
  const ext = filename
    .substr(filename.lastIndexOf(".") + 1)
    .toLowerCase();

  if (formatAllowed.indexOf(ext) > -1) {
    return ext;
  } else {
    return false;
  }
};

export const saveImage = (pathFrom: string, moveTo: string): void => {
  try {
    if (!fs.existsSync(moveTo)) {
      const destination = path.dirname(moveTo);
      fs.mkdirSync(destination, { recursive: true });
    }
    fs.renameSync(pathFrom, moveTo);
  } catch (error) {
    throw error;
  }
};
