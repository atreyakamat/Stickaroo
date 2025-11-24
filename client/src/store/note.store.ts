import { create, type StateCreator } from 'zustand';
import { devtools } from 'zustand/middleware';
import { notesApi } from '../lib/api/notes.api';
import { offlineCache } from '../lib/offline/cache';

export interface Note {
  _id: string;
  content: string;
  color: string;
  pinned: boolean;
  folder?: string;
  archived: boolean;
  deletedAt?: string | null;
  transparency: number;
  rotation: number;
  position: { x: number; y: number };
}

type ViewMode = 'active' | 'archived' | 'bin';

interface NoteState {
  notes: Note[];
  history: Note[][];
  future: Note[][];
  loading: boolean;
  selectedIds: string[];
  view: ViewMode;
  search: string;
  gridSnap: boolean;
  fetchNotes: () => Promise<void>;
  createNote: (payload: Partial<Note>) => Promise<void>;
  updateNote: (id: string, payload: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  deleteSelected: () => Promise<void>;
  archiveSelected: () => Promise<void>;
  setView: (view: ViewMode) => void;
  setSearch: (term: string) => void;
  toggleGridSnap: () => void;
  selectNote: (id: string, additive?: boolean) => void;
  clearSelection: () => void;
  undo: () => void;
  redo: () => void;
  optimisticUpdate: (id: string, updater: (note: Note) => Note) => void;
}

type StoreCreator = StateCreator<NoteState, [['zustand/devtools', never]], []>;

const store: StoreCreator = (set, get) => ({
    notes: [],
    history: [],
    future: [],
    loading: false,
    selectedIds: [],
    view: 'active',
    search: '',
    gridSnap: false,
    fetchNotes: async () => {
      set({ loading: true });
      const { view, search } = get();
      const params = {
        search,
        includeArchived: view !== 'active',
        includeDeleted: view === 'bin'
      };
      const { data } = await notesApi.list(params);
      offlineCache.save(data);
      set({ notes: data, loading: false });
    },
    createNote: async (payload: Partial<Note>) => {
      const { data } = await notesApi.create(payload);
      set((state) => ({ notes: [data, ...state.notes] }));
      offlineCache.save(get().notes);
    },
    updateNote: async (id: string, payload: Partial<Note>) => {
      set((state) => {
        const next = state.notes.map((note) => (note._id === id ? { ...note, ...payload } : note));
        return {
          notes: next,
          history: [...state.history, state.notes],
          future: []
        };
      });
      await notesApi.update(id, payload);
      offlineCache.save(get().notes);
    },
    deleteNote: async (id: string) => {
      set((state) => {
        const next = state.notes.filter((note) => note._id !== id);
        return {
          notes: next,
          history: [...state.history, state.notes],
          future: []
        };
      });
      await notesApi.remove(id);
      offlineCache.save(get().notes);
    },
    deleteSelected: async () => {
      const ids = get().selectedIds;
      await Promise.all(ids.map((id) => get().deleteNote(id)));
      set({ selectedIds: [] });
    },
    archiveSelected: async () => {
      const ids = get().selectedIds;
      await Promise.all(ids.map((id) => get().updateNote(id, { archived: true })));
      set({ selectedIds: [] });
    },
    setView: (view) => {
      set({ view });
      void get().fetchNotes();
    },
    setSearch: (term) => {
      set({ search: term });
      void get().fetchNotes();
    },
    toggleGridSnap: () => set((state) => ({ gridSnap: !state.gridSnap })),
    selectNote: (id, additive = false) =>
      set((state) => ({
        selectedIds: additive ? Array.from(new Set([...state.selectedIds, id])) : [id]
      })),
    clearSelection: () => set({ selectedIds: [] }),
    undo: () =>
      set((state) => {
        if (!state.history.length) return state;
        const previous = state.history[state.history.length - 1];
        return {
          notes: previous,
          history: state.history.slice(0, -1),
          future: [state.notes, ...state.future]
        };
      }),
    redo: () =>
      set((state) => {
        if (!state.future.length) return state;
        const next = state.future[0];
        return {
          notes: next,
          history: [...state.history, state.notes],
          future: state.future.slice(1)
        };
      }),
    optimisticUpdate: (id, updater) =>
      set((state) => ({
        notes: state.notes.map((note) => (note._id === id ? updater(note) : note))
      }))
  });

export const useNoteStore = create<NoteState>()(devtools(store, { name: 'note-store' }));
