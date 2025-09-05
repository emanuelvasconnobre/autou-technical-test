"use-client";
import axios, { AxiosError } from "axios";
import FormData from "form-data";
import { APIRequestError } from "../errors";

export namespace InternalClassificationAPI {
  const api = axios.create({
    baseURL: "/api",
  });

  type ClassifyByTextDTO = {
    text: string;
  };

  type ClassifyByFileDTO = {
    file: File;
    filename: string;
  };

  type ClassificationResponse = {
    message: string;
    data: {
      is_productive: boolean;
      confidence: number;
      category: string;
      reasoning: string;
      suggestions: {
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
      const response = await api.post<ClassificationResponse>("/chat/text", {
        text: dto.text,
      });

      return response.data;
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new APIRequestError({
          message:
            e.response?.data.message ?? "Ocorreu um erro nas comunicações.",
          status: e.response?.status,
        });
      }

      throw e;
    }
  }

  export async function classifyByFile(
    dto: ClassifyByFileDTO
  ): Promise<ClassificationResponse> {
    try {
      const formData = new FormData();
      formData.append("file", dto.file);

      const response = await api.post<ClassificationResponse>(
        "/chat/file",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return response.data;
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new APIRequestError({
          message:
            e.response?.data.message ?? "Ocorreu um erro nas comunicações.",
          status: e.response?.status,
        });
      }

      throw e;
    }
  }
}
