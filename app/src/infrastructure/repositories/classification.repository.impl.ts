import { ClassificationRepository } from "@/domain/repositories";
import { ClassificationAPI } from "../api";

export class ClassificationRepositoryImpl
  implements ClassificationRepository.ClassificationRepositoryInterface
{
  async classify(
    dto: ClassificationRepository.ClassifyDTO
  ): Promise<ClassificationRepository.ClassifyResponse> {
    if (dto?.text) {
      const { text } = dto;
      const word_count = dto.text.trim().split(/\s+/).length;

      const { suggestion, ...apiResponse } =
        await ClassificationAPI.classifyByText({
          text,
          word_count,
        });

      return {
        ...apiResponse,
        suggestions: suggestion.content,
      };
    } else {
      const { suggestion, ...apiResponse } =
        await ClassificationAPI.classifyByFile({
          file: dto.file!!.content,
          filename: dto.file!!.filename,
        });

      return {
        ...apiResponse,
        suggestions: suggestion.content,
      };
    }
  }
}
