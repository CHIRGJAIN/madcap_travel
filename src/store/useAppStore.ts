import { create } from "zustand";
import type { TourPackage } from "@/data/mock";

interface AppState {
  inquiryList: TourPackage[];
  addToInquiry: (pkg: TourPackage) => void;
  removeFromInquiry: (id: string) => void;
  clearInquiry: () => void;
  loginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;
  inquiryDrawerOpen: boolean;
  setInquiryDrawerOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  inquiryList: [],
  addToInquiry: (pkg) =>
    set((state) => ({
      inquiryList: state.inquiryList.find((p) => p.id === pkg.id)
        ? state.inquiryList
        : [...state.inquiryList, pkg],
    })),
  removeFromInquiry: (id) =>
    set((state) => ({
      inquiryList: state.inquiryList.filter((p) => p.id !== id),
    })),
  clearInquiry: () => set({ inquiryList: [] }),
  loginModalOpen: false,
  setLoginModalOpen: (open) => set({ loginModalOpen: open }),
  inquiryDrawerOpen: false,
  setInquiryDrawerOpen: (open) => set({ inquiryDrawerOpen: open }),
}));
