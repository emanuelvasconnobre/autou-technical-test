import axios, { AxiosError } from "axios";
import FormData from "form-data";
import { APIRequestError } from "../errors";

const api = axios.create({
  baseURL: "/api",
});

type InternalClassifyByTextDTO = {
  text: string;
};

type InternalClassifyByFileDTO = {
  file: File;
  filename: string;
};

type InternalClassificationResponse = {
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

export async function internalClassifyByText(
  dto: InternalClassifyByTextDTO
): Promise<InternalClassificationResponse> {
  try {
    const response = await api.post<InternalClassificationResponse>(
      "/chat/text",
      {
        text: dto.text,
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

export async function internalClassifyByFile(
  dto: InternalClassifyByFileDTO
): Promise<InternalClassificationResponse> {
  try {
    const formData = new FormData();
    formData.append("file", dto.file);

    const response = await api.post<InternalClassificationResponse>(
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
