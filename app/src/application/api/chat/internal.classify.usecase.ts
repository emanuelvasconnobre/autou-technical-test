import {
  InternalClassificationRepositoryInterface,
  InternalClassifyDTO,
  InternalClassifyResponse,
} from "@/domain/repositories/internal.classification.repository";
import { APIRequestError } from "@/infrastructure/errors";
import { Usecase, UsecaseResult } from "@/shared/interfaces";

type UsecaseProperties = InternalClassifyDTO;

export class InternalClassifyUsecase implements Usecase {
  constructor(
    private readonly repository: InternalClassificationRepositoryInterface
  ) {}

  async execute(
    properties: UsecaseProperties
  ): Promise<UsecaseResult<InternalClassifyResponse, APIRequestError>> {
    try {
      const result = await this.repository.classify(properties);

      return {
        data: result,
        success: true,
        error: undefined,
      };
    } catch (e) {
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
