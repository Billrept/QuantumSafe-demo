import { Link } from "react-router-dom"

export function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <p className="text-lg font-semibold text-ink">Page not found</p>
      <Link to="/" className="mt-2 inline-block text-sm text-brand-600 hover:underline">
        Back to patients
      </Link>
    </div>
  )
}
