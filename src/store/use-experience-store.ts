"use client";

import { create } from "zustand";
import type { SceneId } from "@/types/experience";

type NavEntry = { scene: SceneId; selectedId?: string };
type NavigationOptions = { replace?: boolean; silent?: boolean };

type ExperienceState = {
  scene: SceneId;
  previousScene: SceneId | null;
  selectedId?: string;
  history: NavEntry[];
  isTransitioning: boolean;
  isDemoPlaying: boolean;
  lastInteraction: number;
  goTo: (scene: SceneId, selectedId?: string, options?: NavigationOptions) => void;
  goBack: () => void;
  reset: () => void;
  hydrate: (scene: SceneId, selectedId?: string) => void;
  startDemo: () => void;
  stopDemo: () => void;
  touch: () => void;
  setTransitioning: (value: boolean) => void;
};

const initialState = {
  scene: "attract" as SceneId,
  previousScene: null as SceneId | null,
  selectedId: undefined as string | undefined,
  history: [] as NavEntry[],
  isTransitioning: false,
  isDemoPlaying: false,
  lastInteraction: Date.now(),
};

export const useExperienceStore = create<ExperienceState>((set, get) => ({
  ...initialState,
  goTo: (scene, selectedId, options) =>
    set((state) => {
      if (state.scene === scene && state.selectedId === selectedId) return state;
      const history = options?.replace
        ? state.history
        : [...state.history, { scene: state.scene, selectedId: state.selectedId }].slice(-18);
      return {
        previousScene: state.scene,
        scene,
        selectedId,
        history,
        isTransitioning: options?.silent ? false : true,
      };
    }),
  goBack: () => {
    const history = [...get().history];
    const last = history.pop();
    if (!last) {
      get().reset();
      return;
    }
    set((state) => ({
      previousScene: state.scene,
      scene: last.scene,
      selectedId: last.selectedId,
      history,
      isTransitioning: true,
      isDemoPlaying: false,
    }));
  },
  reset: () =>
    set((state) => ({
      ...initialState,
      scene: "campus",
      previousScene: state.scene,
      lastInteraction: Date.now(),
      isTransitioning: true,
    })),
  hydrate: (scene, selectedId) =>
    set({
      scene,
      selectedId,
      previousScene: null,
      history: [],
      isTransitioning: false,
    }),
  startDemo: () => set({ isDemoPlaying: true, history: [] }),
  stopDemo: () => set({ isDemoPlaying: false }),
  touch: () => set({ lastInteraction: Date.now() }),
  setTransitioning: (isTransitioning) => set({ isTransitioning }),
}));
