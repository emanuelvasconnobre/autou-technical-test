import { APIRequestError } from "./APIRequest.error";

export class APIInternalError extends APIRequestError {
  constructor() {
    super({
      message: "Ocorreu um error inesperado.",
    });
  }
}
