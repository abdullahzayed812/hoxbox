import { Request, Response, NextFunction } from "express";

const SUPPORTED_VERSIONS = ["v1"];
const CURRENT_VERSION    = "v1";

export function versionMiddleware(req: Request, res: Response, next: NextFunction): void {
  res.setHeader("X-API-Version", CURRENT_VERSION);
  res.setHeader("X-Supported-Versions", SUPPORTED_VERSIONS.join(","));

  const requestedVersion = req.headers["x-api-version"] as string | undefined;
  if (requestedVersion && !SUPPORTED_VERSIONS.includes(requestedVersion)) {
    res.status(400).json({
      success: false,
      error: { code: "UNSUPPORTED_VERSION", message: `API version ${requestedVersion} is not supported. Use: ${SUPPORTED_VERSIONS.join(", ")}` },
    });
    return;
  }
  next();
}
