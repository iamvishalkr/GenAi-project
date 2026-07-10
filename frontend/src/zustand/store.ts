import { persist, createJSONStorage } from "zustand/middleware";
import { type Message } from ".././types";
import { create } from "zustand";

interface StoreState {
  hasHydrated: boolean;
  setHasHydrated: (data: boolean) => void;
  connected: boolean | null;
  setConnected: (data: boolean| null) => void;
  currentPage: number;
  hiteshMsgs: Message[];
  piyushMsgs: Message[];
  setCurrentPage: (index: number) => void;
  addHiteshMsgs: (msg: Message) => void;
  addPiyushhMsgs: (msg: Message) => void;
  updateHiteshMsgs: (id: number, content: string) => void;
  updatePiyushhMsgs: (id: number, content: string) => void;
  deleteHiteshMsgs: (id: number) => void;
  deletePiyushhMsgs: (id: number) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      hasHydrated: false,
      setHasHydrated: (status) => set({ hasHydrated: status }),
      connected: null,
      setConnected: (status) => set({ connected: status }),
      currentPage: 0,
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
      updateHiteshMsgs: (targetId, newContent) =>
        set((state) => ({
          hiteshMsgs: state.hiteshMsgs.map((m) => {
            if (m.id === targetId) {
              //   return {
              //     ...m,
              //     ...newContent,
              //     content: m.content + newContent.content || "",
              //     timestamp: new Date().toLocaleTimeString([], {
              //       hour: "2-digit",
              //       minute: "2-digit",
              //     }),
              //   };
              return {
                ...m,
                content:
                  m.content === "Typing..."
                    ? newContent
                    : m.content + newContent,
                timestamp: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              };
            }
            return m;
          }),
        })),
      updatePiyushhMsgs: (targetId, newContent) =>
        set((state) => ({
          hiteshMsgs: state.hiteshMsgs.map((m) => {
            if (m.id === targetId) {
              return {
                ...m,
                content:
                  m.content === "Typing..."
                    ? newContent
                    : m.content + newContent,
                timestamp: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              };
            }
            return m;
          }),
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
