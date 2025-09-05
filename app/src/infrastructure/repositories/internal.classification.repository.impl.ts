import { InternalClassificationRepository } from "@/domain/repositories/internal.classification.repository";
import { InternalClassificationAPI } from "../api/internal.classification.api";

export class InternalClassificationRepositoryImpl
  implements InternalClassificationRepository.ClassificationRepositoryInterface
{
  async classify(
    dto: InternalClassificationRepository.ClassifyDTO
  ): Promise<InternalClassificationRepository.ClassifyResponse> {
    if (dto?.text) {
      const { text } = dto;

      const apiResponse = await InternalClassificationAPI.classifyByText({
        text,
      });

      return apiResponse;
    } else {
      const apiResponse = await InternalClassificationAPI.classifyByFile({
        file: dto.file!!.content,
        filename: dto.file!!.filename,
      });

      return apiResponse;
    }
  }
}
