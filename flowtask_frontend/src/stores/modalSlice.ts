import type { StateCreator } from 'zustand';

export type ModalSlice = {
    isOpen: boolean,
    toggle: () => void,
};

export const createModalSlice: StateCreator<ModalSlice> = (set) => ({
    isOpen: false,
    toggle: () => set(state => ({
        isOpen: !state.isOpen
    }))
});