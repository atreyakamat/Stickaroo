import { useEffect, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { useNoteStore } from '../../store/note.store';
import { StickyNote } from './StickyNote';
import { LuxLoader } from '../ui/LuxLoader';
import { offlineCache } from '../../lib/offline/cache';
import { SelectionMarquee } from './SelectionMarquee';

export const WorkspaceCanvas = () => {
  const {
    notes,
    fetchNotes,
    loading,
    updateNote,
    deleteNote,
    gridSnap,
    selectNote,
    clearSelection,
    selectedIds
  } = useNoteStore();
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; noteId: string } | null>(null);
  const [marquee, setMarquee] = useState<{ x: number; y: number; width: number; height: number } | null>(
    null
  );

  useEffect(() => {
    fetchNotes().catch(() => {
      const cached = offlineCache.load<typeof notes>();
      if (cached) {
        console.info('Loaded notes from offline cache');
      }
    });
  }, [fetchNotes]);

  const snap = (value: number) => (gridSnap ? Math.round(value / 40) * 40 : value);

  const handleDragEnd = (id: string, x: number, y: number) => {
    updateNote(id, { position: { x: snap(x), y: snap(y) } });
  };

  const handleCanvasMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const startX = event.clientX - bounds.left;
    const startY = event.clientY - bounds.top;
    let rectState = { x: startX, y: startY, width: 0, height: 0 };
    setMarquee(rectState);
    clearSelection();

    const handleMove = (moveEvent: MouseEvent) => {
      const currentX = moveEvent.clientX - bounds.left;
      const currentY = moveEvent.clientY - bounds.top;
      rectState = {
        x: Math.min(startX, currentX),
        y: Math.min(startY, currentY),
        width: Math.abs(currentX - startX),
        height: Math.abs(currentY - startY)
      };
      setMarquee(rectState);
    };

    const handleUp = () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleUp);
      setMarquee(null);

      const selectionViewport = {
        left: bounds.left + rectState.x,
        top: bounds.top + rectState.y,
        right: bounds.left + rectState.x + rectState.width,
        bottom: bounds.top + rectState.y + rectState.height
      };

      const elements = document.querySelectorAll<HTMLElement>('[data-note-id]');
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const intersects =
          rect.left < selectionViewport.right &&
          rect.right > selectionViewport.left &&
          rect.top < selectionViewport.bottom &&
          rect.bottom > selectionViewport.top;
        if (intersects) {
          selectNote(el.dataset.noteId!, true);
        }
      });
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleUp);
  };

  if (loading)
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="h-56 rounded-3xl bg-white/5 animate-pulse" />
        ))}
      </div>
    );

  const sortedNotes = [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned));

  return (
    <div
      className="relative h-full min-h-[80vh] bg-gradient-to-br from-[#050505] via-[#090909] to-black overflow-hidden"
      onMouseDown={handleCanvasMouseDown}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.08),transparent_60%)] pointer-events-none" />
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 p-10">
        {sortedNotes.map((note) => (
          <StickyNote
            key={note._id}
            note={note}
            selected={selectedIds.includes(note._id)}
            onDragEnd={handleDragEnd}
            onSelect={(add) => selectNote(note._id, add)}
            onContextMenu={(event) => {
              event.preventDefault();
              selectNote(note._id, true);
              setContextMenu({ x: event.clientX, y: event.clientY, noteId: note._id });
            }}
          />
        ))}
      </div>
      <SelectionMarquee rect={marquee} />
      {contextMenu && (
        <div
          className="absolute bg-black/80 border border-white/10 rounded-2xl px-4 py-2 text-xs uppercase tracking-[0.3em]"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button
            className="block w-full text-left py-1"
            onClick={() => {
              updateNote(contextMenu.noteId, { pinned: true });
              setContextMenu(null);
            }}
          >
            Pin
          </button>
          <button
            className="block w-full text-left py-1"
            onClick={() => {
              updateNote(contextMenu.noteId, { archived: true });
              setContextMenu(null);
            }}
          >
            Archive
          </button>
          <button
            className="block w-full text-left py-1"
            onClick={() => {
              deleteNote(contextMenu.noteId);
              setContextMenu(null);
            }}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};
