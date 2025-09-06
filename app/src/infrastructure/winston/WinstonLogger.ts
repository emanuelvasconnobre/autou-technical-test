import { createLogger, format, transports } from "winston";
import { ILogger } from "@/domain/ILogger";
import { settings } from "../config/settings";

class WinstonLogger implements ILogger {
  private static instance: WinstonLogger;
  private logger;

  private constructor() {
    this.logger = createLogger({
      level: settings.environment === "production" ? "info" : "debug",
      format: format.combine(
        format.timestamp(),
        settings.environment === "production"
          ? format.json()
          : format.prettyPrint()
      ),
      transports: [
        new transports.Console(),
        new transports.File({ filename: "logs/error.log", level: "error" }),
        new transports.File({ filename: "logs/combined.log" }),
      ],
    });
  }

  static getInstance(): WinstonLogger {
    if (!WinstonLogger.instance) {
      WinstonLogger.instance = new WinstonLogger();
    }
    return WinstonLogger.instance;
  }

  info(message: string, meta?: PseudoAny) {
    this.logger.info(message, meta);
  }

  warn(message: string, meta?: PseudoAny) {
    this.logger.warn(message, meta);
  }

  error(message: string, meta?: PseudoAny) {
    this.logger.error(message, meta);
  }
}

export { WinstonLogger };
