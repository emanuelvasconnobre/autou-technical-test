import { Classification, Suggestion } from "../entities";

export namespace InternalClassificationRepository {
  export type ClassifyDTO = {
    text?: string;
    file?: {
      content: File;
      filename: string;
    };
  };

  export type ClassifyResponse = {
    message: string;
    data: Classification & {
      suggestions: Suggestion[];
    };
  };

  export interface ClassificationRepositoryInterface {
    classify(dto: ClassifyDTO): Promise<ClassifyResponse>;
  }
}
