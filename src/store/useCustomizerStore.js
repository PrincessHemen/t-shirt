import { create } from 'zustand';

const useCustomizerStore = create(set => ({
  logo: null,
  name: '',
  number: '',
  
  setLogo: (file) => set({ logo: file }),
  setName: (name) => set({ name }),
  setNumber: (number) => set({ number }),
}));

export default useCustomizerStore;
