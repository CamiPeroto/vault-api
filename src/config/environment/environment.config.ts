import { registerAs } from "@nestjs/config";

export const environmentConfigName = "environmentConfig";

export interface EnvironmentConfig {
  nodeEnv: "development" | "production";
}

function getEnvironmentVariables() {
  const nodeEnv = process.env.NODE_ENV ?? "development";

  if (nodeEnv !== "development" && nodeEnv !== "production") {
    throw new Error(
      `Invalid NODE_ENV: ${nodeEnv}. Expected "development" or "production".`,
    );
  }

  return {
    nodeEnv,
  } as EnvironmentConfig;
}

export default registerAs(environmentConfigName, getEnvironmentVariables);
