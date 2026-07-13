const STORAGE_KEY = "qs-demo:api-base-url"

const ENV_DEFAULT = import.meta.env.VITE_API_BASE_URL?.trim() || "http://localhost:8000"

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "")
}

export function getEnvDefaultBaseUrl(): string {
  return ENV_DEFAULT
}

export function getApiBaseUrl(): string {
  const override = localStorage.getItem(STORAGE_KEY)
  if (override && override.trim()) {
    return trimTrailingSlash(override.trim())
  }
  return trimTrailingSlash(ENV_DEFAULT)
}

export function getBaseUrlSource(): "override" | "env-default" {
  const override = localStorage.getItem(STORAGE_KEY)
  return override && override.trim() ? "override" : "env-default"
}

export function setApiBaseUrl(url: string): void {
  localStorage.setItem(STORAGE_KEY, trimTrailingSlash(url.trim()))
}

export function clearApiBaseUrl(): void {
  localStorage.removeItem(STORAGE_KEY)
}
