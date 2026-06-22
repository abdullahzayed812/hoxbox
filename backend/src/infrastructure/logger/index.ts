import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import { config } from "../../config/env";

const { combine, timestamp, errors, json, colorize, printf } = winston.format;

const devFormat = printf(({ level, message, timestamp: ts, ...meta }) => {
  const metaStr = Object.keys(meta).length ? `\n${JSON.stringify(meta, null, 2)}` : "";
  return `${ts} [${level}] ${message}${metaStr}`;
});

const fileTransport = new DailyRotateFile({
  filename:    "logs/hoxbox-%DATE%.log",
  datePattern: "YYYY-MM-DD",
  maxSize:     "20m",
  maxFiles:    "14d",
  format:      combine(timestamp(), errors({ stack: true }), json()),
});

const errorFileTransport = new DailyRotateFile({
  filename:    "logs/error-%DATE%.log",
  datePattern: "YYYY-MM-DD",
  maxSize:     "20m",
  maxFiles:    "30d",
  level:       "error",
  format:      combine(timestamp(), errors({ stack: true }), json()),
});

export const logger = winston.createLogger({
  level: config.log.level,
  transports: [
    new winston.transports.Console({
      format: config.nodeEnv === "production"
        ? combine(timestamp(), errors({ stack: true }), json())
        : combine(colorize({ all: true }), timestamp({ format: "HH:mm:ss" }), devFormat),
    }),
    fileTransport,
    errorFileTransport,
  ],
  exceptionHandlers: [
    new winston.transports.File({ filename: "logs/exceptions.log" }),
  ],
  rejectionHandlers: [
    new winston.transports.File({ filename: "logs/rejections.log" }),
  ],
});
