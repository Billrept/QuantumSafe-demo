import { useCallback, useEffect, useState } from "react"
import { patientsApi } from "@/lib/endpoints"
import type { PatientChart } from "@/types"

export function usePatientChart(patientId: string) {
  const [chart, setChart] = useState<PatientChart | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await patientsApi.chart(patientId)
      setChart(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load patient chart")
    } finally {
      setLoading(false)
    }
  }, [patientId])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { chart, loading, error, refetch }
}
