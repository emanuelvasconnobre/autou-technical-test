import { AppBaseError } from "@/infrastructure/errors";

export type UsecaseResult<D = any, E = AppBaseError> = {
    success: boolean;
    data: D | null;
    error?: E;
}

export interface Usecase<P = any> {
    execute(properties: P): UsecaseResult | Promise<UsecaseResult>
}