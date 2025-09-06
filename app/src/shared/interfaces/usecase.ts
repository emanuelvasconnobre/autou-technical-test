import { AppBaseError } from "@/infrastructure/errors";

export type UsecaseResult<D = PseudoAny, E = AppBaseError> = {
    success: boolean;
    data: D | null;
    error?: E;
}

export interface Usecase<P = PseudoAny, D = PseudoAny, E = AppBaseError> {
    execute(properties: P): UsecaseResult<D, E> | Promise<UsecaseResult<D, E>>
}