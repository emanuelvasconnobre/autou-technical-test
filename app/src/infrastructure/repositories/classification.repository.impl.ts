import {
  ClassificationRepositoryInterface,
  ClassifyDTO,
  ClassifyResponse,
} from "@/domain/repositories";
import { classifyByFile, classifyByText } from "../api/classification.api";

export class ClassificationRepositoryImpl
  implements ClassificationRepositoryInterface
{
  async classify(dto: ClassifyDTO): Promise<ClassifyResponse> {
    if (dto?.text) {
      const { text } = dto;
      const word_count = dto.text.trim().split(/\s+/).length;

      const { suggestion, ...apiResponse } = await classifyByText({
        text,
        word_count,
      });

      return {
        ...apiResponse,
        suggestions: suggestion.content,
      };
    } else if (dto?.file) {
      const { suggestion, ...apiResponse } = await classifyByFile({
        file: dto.file.content,
        filename: dto.file.filename,
      });

      return {
        ...apiResponse,
        suggestions: suggestion.content,
      };
    }

    throw new Error("Ocorreu um erro ao receber os dados do usuário.");
  }
}
