import { InternalClassificationRepository } from "@/domain/repositories";
import { APIRequestError } from "@/infrastructure/errors";
import { Usecase, UsecaseResult } from "@/shared/interfaces";

type UsecaseProperties = InternalClassificationRepository.ClassifyDTO;

export class InternalClassifyUsecase implements Usecase {
  constructor(
    private readonly repository: InternalClassificationRepository.ClassificationRepositoryInterface
  ) {}

  async execute(
    properties: UsecaseProperties
  ): Promise<
    UsecaseResult<InternalClassificationRepository.ClassifyResponse, APIRequestError>
  > {
    try {
      const result = await this.repository.classify(properties);

      return {
        data: result,
        success: true,
        error: undefined
      };
    } catch (e) {
      console.log(e)
      return {
        data: null,
        success: false,
        error:
          e instanceof APIRequestError
            ? e
            : new APIRequestError({
                message: "Ocorreu um erro inexperado.",
                status: 500,
              }),
      };
    }
  }
}
