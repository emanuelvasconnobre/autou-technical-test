import { AppBaseError } from "./base.error";

export class APIRequestError extends AppBaseError {
  status: number;

  constructor(attrs: { status?: number; message: string }) {
    super(attrs.message);
    this.message = attrs.message;
    this.status = attrs.status || 500;
  }
}
