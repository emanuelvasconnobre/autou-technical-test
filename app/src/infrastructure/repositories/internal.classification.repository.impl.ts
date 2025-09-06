import {
  InternalClassificationRepositoryInterface,
  InternalClassifyDTO,
  InternalClassifyResponse,
} from "@/domain/repositories/internal.classification.repository";
import {
  internalClassifyByFile,
  internalClassifyByText,
} from "../api/internal.classification.api";

export class InternalClassificationRepositoryImpl
  implements InternalClassificationRepositoryInterface
{
  async classify(dto: InternalClassifyDTO): Promise<InternalClassifyResponse> {
    if (dto?.text) {
      const { text } = dto;

      const apiResponse = await internalClassifyByText({
        text,
      });

      return apiResponse;
    } else if (dto.file) {
      const apiResponse = await internalClassifyByFile({
        file: dto.file.content,
        filename: dto.file.filename,
      });

      return apiResponse;
    }

    throw new Error("Ocorreu um erro ao receber os dados do usuário.");
  }
}
