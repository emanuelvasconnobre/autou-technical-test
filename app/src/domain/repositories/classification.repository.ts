import { Classification, Suggestion } from "../entities";

export namespace ClassificationRepository {
  export type ClassifyDTO = {
    text?: string;
    file?: {
      content: Buffer;
      filename: string;
    };
  };

  export type ClassifyResponse = Classification & {
    suggestions: Suggestion[];
  };

  export interface ClassificationRepositoryInterface {
    classify(dto: ClassifyDTO): Promise<ClassifyResponse>;
  }
}
