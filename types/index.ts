import { Request } from "express";

export interface JwtPayload {
  id: number;
  username: string;
  email: string;
  iat?: number;
  exp?: number;
}

export interface TypedRequest extends Request {
  user?: any;
  files?: any;
}

export interface PaginationQuery {
  page?: string;
  limit?: string;
}

export interface SendEmailOptions {
  to: string;
  subject: string;
  text: string;
}
