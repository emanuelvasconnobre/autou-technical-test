import axios, { AxiosError } from "axios";
import { settings } from "../config/settings";
import FormData from "form-data";
import { APIRequestError } from "../errors";
import { WinstonLogger } from "../winston";

const logger = WinstonLogger.getInstance();

export namespace ClassificationAPI {
  const api = axios.create({
    baseURL: settings.backend.baseUrl,
    headers: {
      [settings.backend.auth.headerName]: settings.backend.auth.apiKey,
    },
  });

  type ClassifyByTextDTO = {
    text: string;
    word_count: number;
  };

  type ClassifyByFileDTO = {
    file: Buffer;
    filename: string;
  };

  type ClassificationResponse = {
    is_productive: boolean;
    confidence: number;
    category: string;
    reasoning: string;
    suggestion: {
      confidence_ratio: number;
      content: {
        text: string;
        confidence: number;
        reasoning: string;
      }[];
    };
  };

  export async function classifyByText(
    dto: ClassifyByTextDTO
  ): Promise<ClassificationResponse> {
    try {
      const response = await api.post<ClassificationResponse>(
        "/classify/text",
        {
          text: dto.text,
          word_count: dto.word_count,
        }
      );

      return response.data;
    } catch (e) {
      if (e instanceof AxiosError) {
        logger.error(
          `An error occured while trying to send a request to the backend: ${
            e.cause ?? e.message
          }`
        );
        throw new APIRequestError({
          message:
            e.response?.data.detail ?? "Ocorreu um erro nas comunicações.",
          status: e.response?.status,
        });
      }

      logger.error(
        `An unexpected error occured while trying to send a request to the backend: ${e}`
      );

      throw e;
    }
  }

  export async function classifyByFile(
    dto: ClassifyByFileDTO
  ): Promise<ClassificationResponse> {
    try {
      const formData = new FormData();
      formData.append("file", dto.file, dto.filename);

      const response = await api.post<ClassificationResponse>(
        "/classify/file",
        formData,
        {
          headers: {
            ...formData.getHeaders(),
          },
        }
      );

      return response.data;
    } catch (e) {
      if (e instanceof AxiosError) {
        logger.error(
          `An error occured while trying to send a request to the backend: ${
            e.cause ?? e.message
          }`
        );
        throw new APIRequestError({
          message:
            e.response?.data.detail ?? "Ocorreu um erro nas comunicações.",
          status: e.response?.status,
        });
      }

      logger.error(
        `An unexpected error occured while trying to send a request to the backend: ${e}`
      );

      throw e;
    }
  }
}
