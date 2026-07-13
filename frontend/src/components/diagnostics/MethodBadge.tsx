import type { HttpMethod } from "@/types"

const methodClasses: Record<HttpMethod, string> = {
  GET: "bg-method-get/10 text-method-get",
  POST: "bg-method-post/10 text-method-post",
  PUT: "bg-method-put/10 text-method-put",
  PATCH: "bg-method-patch/10 text-method-patch",
  DELETE: "bg-method-delete/10 text-method-delete",
  HEAD: "bg-method-head/10 text-method-head",
  OPTIONS: "bg-method-options/10 text-method-options",
}

export function MethodBadge({ method }: { method: HttpMethod }) {
  return (
    <span
      className={`inline-flex w-[60px] shrink-0 justify-center rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold ${methodClasses[method]}`}
    >
      {method}
    </span>
  )
}
