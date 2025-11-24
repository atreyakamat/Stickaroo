import { useNoteStore } from '../../store/note.store';
import { LuxButton } from '../ui/LuxButton';

export const WorkspaceToolbar = () => {
  const {
    search,
    setSearch,
    view,
    setView,
    gridSnap,
    toggleGridSnap,
    selectedIds,
    deleteSelected,
    archiveSelected
  } = useNoteStore();

  const views: { label: string; value: typeof view }[] = [
    { label: 'Active', value: 'active' },
    { label: 'Archived', value: 'archived' },
    { label: 'Recycle Bin', value: 'bin' }
  ];

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
      <input
        placeholder="Search notes"
        className="px-4 py-2 rounded-2xl bg-black/30 border border-white/10"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <div className="flex gap-2">
        {views.map((option) => (
          <button
            key={option.value}
            onClick={() => setView(option.value)}
            className={`text-xs uppercase tracking-[0.3em] px-3 py-2 rounded-2xl border ${
              option.value === view ? 'border-white text-white' : 'border-white/20 text-white/60'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <button
        onClick={toggleGridSnap}
        className={`text-xs uppercase tracking-[0.3em] px-3 py-2 rounded-2xl border ${
          gridSnap ? 'border-white text-white' : 'border-white/20 text-white/60'
        }`}
      >
        Grid Snap
      </button>
      {selectedIds.length > 0 && (
        <div className="flex gap-3 ml-auto">
          <LuxButton variant="ghost" onClick={archiveSelected}>
            Archive ({selectedIds.length})
          </LuxButton>
          <LuxButton variant="ghost" onClick={deleteSelected}>
            Delete
          </LuxButton>
        </div>
      )}
    </div>
  );
};
