import {
  ClassificationRepositoryInterface,
  ClassifyDTO,
  ClassifyResponse,
} from "@/domain/repositories";
import { APIRequestError } from "@/infrastructure/errors";
import { Usecase, UsecaseResult } from "@/shared/interfaces";

type UsecaseProperties = ClassifyDTO;

export class ClassifyUsecase
  implements Usecase<UsecaseProperties, ClassifyResponse, APIRequestError>
{
  constructor(private readonly repository: ClassificationRepositoryInterface) {}

  async execute(
    properties: UsecaseProperties
  ): Promise<UsecaseResult<ClassifyResponse, APIRequestError>> {
    try {
      const result = await this.repository.classify(properties);

      return {
        data: result,
        success: true,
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
