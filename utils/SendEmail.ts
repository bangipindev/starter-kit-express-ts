import nodemailer from "nodemailer";
import { SendEmailOptions } from "../types";
import config from "../config";

const sendEmail = (options: SendEmailOptions): void => {
  const transporter = nodemailer.createTransport({
    service: config.email.service,
    auth: {
      user: config.email.username,
      pass: config.email.password,
    },
  });

  const mailOptions = {
    from: config.email.from,
    to: options.to,
    subject: options.subject,
    html: options.text,
  };

  transporter.sendMail(mailOptions, function (err, info) {
    if (err) {
      console.log(err);
    } else {
      console.log(info);
    }
  });
};

export default sendEmail;
