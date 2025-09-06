import { Classification, Suggestion } from "../entities";

export type InternalClassifyDTO = {
  text?: string;
  file?: {
    content: File;
    filename: string;
  };
};

export type InternalClassifyResponse = {
  message: string;
  data: Classification & {
    suggestions: Suggestion[];
  };
};

export interface InternalClassificationRepositoryInterface {
  classify(dto: InternalClassifyDTO): Promise<InternalClassifyResponse>;
}
