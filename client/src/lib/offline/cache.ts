const NOTE_CACHE_KEY = 'stickaroo-notes-cache';

export const offlineCache = {
  save(notes: unknown) {
    localStorage.setItem(NOTE_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), notes }));
  },
  load<T>() {
    const raw = localStorage.getItem(NOTE_CACHE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as { savedAt: number; notes: T };
    } catch (error) {
      console.warn('Failed to parse offline cache', error);
      return null;
    }
  }
};
