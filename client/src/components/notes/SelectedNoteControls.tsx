import { useNoteStore } from '../../store/note.store';
import type { ChangeEvent } from 'react';

export const SelectedNoteControls = () => {
  const { selectedIds, updateNote } = useNoteStore();
  if (!selectedIds.length) return null;

  const handleSlider = (field: 'transparency' | 'rotation') => (event: ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    selectedIds.forEach((id) => {
      void updateNote(id, { [field]: value } as any);
    });
  };

  return (
    <div className="flex flex-wrap gap-6 bg-white/5 border border-white/10 rounded-3xl p-4 text-xs uppercase tracking-[0.3em]">
      <label className="flex flex-col gap-2">
        Transparency
        <input type="range" min="0.5" max="1" step="0.01" onChange={handleSlider('transparency')} />
      </label>
      <label className="flex flex-col gap-2">
        Rotation
        <input type="range" min="-15" max="15" step="1" onChange={handleSlider('rotation')} />
      </label>
    </div>
  );
};
