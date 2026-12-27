/**
 * Resolves a configuration value by prioritizing runtime config over environment variables.
 *
 * @param runtimeValue - The configuration value provided by the runtime config.
 * @param envValue - The fallback configuration value provided by environment variables.
 * @returns The trimmed runtime value if available; otherwise, the environment value or an empty string.
 *
 * @example
 * getConfig(" https://prod-api.example.com ", "https://uat-api.example.com")
 * // Returns: "https://prod-api.example.com"
 *
 * @example
 * getConfig(undefined, "https://uat-api.example.com")
 * // Returns: "https://uat-api.example.com"
 *
 * @example
 * getConfig("", undefined)
 * // Returns: ""
 */
const getConfig = (
  runtimeValue: string | undefined,
  envValue: string | undefined
) => runtimeValue?.trim() || envValue || ""

export const API_URL = getConfig(
  window.APP_CONFIG?.API_URL,
  import.meta.env.VITE_API_URL
)

export const ANOTHER_CONFIG = getConfig(
  window.APP_CONFIG?.ANOTHER_CONFIG,
  import.meta.env.VITE_ANOTHER_CONFIG
)

export const APP_ENV = getConfig(
  window.APP_CONFIG?.APP_ENV,
  import.meta.env.VITE_APP_ENV
)

export const SHARE = getConfig(
  window.APP_CONFIG?.SHARE,
  import.meta.env.VITE_APP_SHARE
)