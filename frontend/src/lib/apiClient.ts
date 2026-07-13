import { getApiBaseUrl } from "@/lib/settings"
import { useRequestLogStore } from "@/store/requestLogStore"
import { ApiError, type HttpMethod, type LogEntry } from "@/types"

type RequestOptions = {
  body?: unknown
  query?: Record<string, string | undefined>
}

function buildUrl(baseUrl: string, path: string, query?: Record<string, string | undefined>): string {
  const url = new URL(baseUrl + path)
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== "") url.searchParams.set(key, value)
    }
  }
  return url.toString()
}

async function parseResponseBody(response: Response, method: HttpMethod): Promise<unknown> {
  if (method === "HEAD") return null
  const text = await response.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

export async function request<T>(method: HttpMethod, path: string, opts: RequestOptions = {}): Promise<T> {
  const baseUrl = getApiBaseUrl()
  const url = buildUrl(baseUrl, path, opts.query)
  const startedAt = new Date().toISOString()
  const t0 = performance.now()

  const requestHeaders: Record<string, string> = {}
  const init: RequestInit = { method }
  if (opts.body !== undefined) {
    requestHeaders["Content-Type"] = "application/json"
    init.body = JSON.stringify(opts.body)
  }
  init.headers = requestHeaders

  const baseEntry = {
    id: crypto.randomUUID(),
    method,
    url,
    path,
    startedAt,
    requestHeaders,
    requestBody: opts.body ?? null,
  }

  let response: Response
  try {
    response = await fetch(url, init)
  } catch (err) {
    const durationMs = performance.now() - t0
    const message = err instanceof Error ? err.message : "Network request failed"
    const entry: LogEntry = {
      ...baseEntry,
      status: null,
      statusText: "",
      ok: false,
      durationMs,
      responseHeaders: {},
      responseBody: null,
      error: message,
    }
    useRequestLogStore.getState().addEntry(entry)
    throw new ApiError(0, null, message)
  }

  const durationMs = performance.now() - t0
  const responseHeaders = Object.fromEntries(response.headers.entries())
  const responseBody = await parseResponseBody(response, method)

  const entry: LogEntry = {
    ...baseEntry,
    status: response.status,
    statusText: response.statusText,
    ok: response.ok,
    durationMs,
    responseHeaders,
    responseBody,
    error: null,
  }
  useRequestLogStore.getState().addEntry(entry)

  if (!response.ok) {
    throw new ApiError(response.status, responseBody, `${method} ${path} failed with ${response.status}`)
  }

  return responseBody as T
}

export const apiGet = <T>(path: string, query?: Record<string, string | undefined>) =>
  request<T>("GET", path, { query })
export const apiPost = <T>(path: string, body?: unknown) => request<T>("POST", path, { body })
export const apiPut = <T>(path: string, body?: unknown) => request<T>("PUT", path, { body })
export const apiPatch = <T>(path: string, body?: unknown) => request<T>("PATCH", path, { body })
export const apiDelete = <T>(path: string) => request<T>("DELETE", path)
export const apiHead = (path: string) => request<null>("HEAD", path)
export const apiOptions = (path: string) => request<unknown>("OPTIONS", path)
