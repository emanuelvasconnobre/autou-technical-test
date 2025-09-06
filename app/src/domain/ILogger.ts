export interface ILogger<M = PseudoAny> {
  info(message: string, meta?: M): void;
  warn(message: string, meta?: M): void;
  error(message: string, meta?: M): void;
}
