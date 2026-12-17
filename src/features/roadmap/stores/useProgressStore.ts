import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { ProgressMap } from "../types";

type ProgressState = {
  completed: ProgressMap;
  toggle: (courseId: string) => void;
  reset: () => void;
};

/** Which courses the visitor has ticked. Saved in this browser only. */
export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      completed: {},
      toggle: (courseId) =>
        set((state) => ({ completed: { ...state.completed, [courseId]: !state.completed[courseId] } })),
      reset: () => set({ completed: {} }),
    }),
    {
      name: "ai-roadmap-progress",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ completed: state.completed }),
    },
  ),
);
