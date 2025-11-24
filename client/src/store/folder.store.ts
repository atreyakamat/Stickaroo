import { create } from 'zustand';
import { foldersApi } from '../lib/api/folders.api';

interface Folder {
  _id: string;
  name: string;
}

interface FolderState {
  folders: Folder[];
  loading: boolean;
  fetchFolders: () => Promise<void>;
  createFolder: (name: string) => Promise<void>;
  deleteFolder: (id: string) => Promise<void>;
}

export const useFolderStore = create<FolderState>((set, get) => ({
  folders: [],
  loading: false,
  fetchFolders: async () => {
    set({ loading: true });
    const { data } = await foldersApi.list();
    set({ folders: data, loading: false });
  },
  createFolder: async (name: string) => {
    const { data } = await foldersApi.create({ name });
    set((state) => ({ folders: [data, ...state.folders] }));
  },
  deleteFolder: async (id: string) => {
    await foldersApi.remove(id);
    set((state) => ({ folders: state.folders.filter((folder) => folder._id !== id) }));
  }
}));
