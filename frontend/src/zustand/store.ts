import { persist, createJSONStorage } from "zustand/middleware";
import { type Message } from ".././types";
import { create } from "zustand";

interface StoreState {
  hasHydrated: boolean;
  setHasHydrated: (data: boolean) => void;
  connected: boolean | null;
  setConnected: (data: boolean | null) => void;
  currentPage: number;
  hiteshMsgs: Message[];
  piyushMsgs: Message[];
  setCurrentPage: (index: number) => void;
  addHiteshMsgs: (msg: Message) => void;
  addPiyushhMsgs: (msg: Message) => void;
  updateHiteshMsgs: (id: string, content: Partial<Message>) => void;
  updatePiyushhMsgs: (id: string, content: Partial<Message>) => void;
  deleteHiteshMsgs: (id: string) => void;
  deletePiyushhMsgs: (id: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      hasHydrated: false,
      setHasHydrated: (status) => set({ hasHydrated: status }),
      connected: null,
      setConnected: (status) => set({ connected: status }),
      currentPage: 1,
      hiteshMsgs: [],
      piyushMsgs: [],
      setCurrentPage: (index) => set({ currentPage: index }),
      addHiteshMsgs: (msg) =>
        set((state) => ({ hiteshMsgs: [...state.hiteshMsgs, msg] })),
      addPiyushhMsgs: (msg) =>
        set((state) => ({ piyushMsgs: [...state.piyushMsgs, msg] })),
      deleteHiteshMsgs: (id) =>
        set((state) => ({
          hiteshMsgs: state.hiteshMsgs.filter((f) => f.id !== id),
        })),
      deletePiyushhMsgs: (id) =>
        set((state) => ({
          piyushMsgs: state.hiteshMsgs.filter((f) => f.id !== id),
        })),
      updateHiteshMsgs: (id, data) =>
        set((state) => ({
          hiteshMsgs: state.hiteshMsgs.map((m) =>
            m.id === id ? { ...m, ...data } : m
          ),
        })),
      updatePiyushhMsgs: (id, data) =>
        set((state) => ({
          piyushMsgs: state.piyushMsgs.map((m) =>
            m.id === id ? { ...m, ...data } : m
          ),
        })),
    }),
    {
      name: "app-session-storage",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        // only persist theses
        hiteshMsgs: state.hiteshMsgs,
        piyushMsgs: state.piyushMsgs,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true); // signal that hydration is done
      },
    }
  )
);
