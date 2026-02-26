import create from 'zustand';

type Stage = 'INITIATION' | 'CORE' | 'GALLERY' | 'OTHER';

interface AppState {
  currentStage: Stage;
  setStage: (s: Stage) => void;
}

export const useStore = create<AppState>((set) => ({
  currentStage: 'INITIATION',
  setStage: (s: Stage) => set({ currentStage: s }),
}));

export default useStore;
