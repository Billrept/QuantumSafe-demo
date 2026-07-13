import { create } from "zustand"
import type { LogEntry } from "@/types"

const MAX_ENTRIES = 200

type RequestLogState = {
  entries: LogEntry[]
  addEntry: (entry: LogEntry) => void
  clear: () => void
}

export const useRequestLogStore = create<RequestLogState>((set) => ({
  entries: [],
  addEntry: (entry) =>
    set((state) => ({
      entries: [entry, ...state.entries].slice(0, MAX_ENTRIES),
    })),
  clear: () => set({ entries: [] }),
}))
