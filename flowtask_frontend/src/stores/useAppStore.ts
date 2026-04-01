import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { createModalSlice, type ModalSlice } from './modalSlice'; 

export const useAppStore = create<ModalSlice>()(
  devtools(
    (...a) => ({
        ...createModalSlice(...a)
    }))
);
export const { getState } = useAppStore; // estado global
(window as any).zustand = useAppStore;