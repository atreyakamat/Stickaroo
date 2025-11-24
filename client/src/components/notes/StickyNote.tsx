import { motion } from 'framer-motion';
import type { MouseEvent as ReactMouseEvent } from 'react';
import type { Note } from '../../store/note.store';

interface Props {
  note: Note;
  onDragEnd: (id: string, x: number, y: number) => void;
  onSelect: (additive: boolean) => void;
  selected: boolean;
  onContextMenu: (event: ReactMouseEvent<HTMLDivElement>, id: string) => void;
}

export const StickyNote = ({ note, onDragEnd, onSelect, selected, onContextMenu }: Props) => (
  <motion.div
    drag
    dragMomentum={false}
    onDragEnd={(_, info) => onDragEnd(note._id, info.point.x, info.point.y)}
    onClick={(event) => {
      event.stopPropagation();
      onSelect(event.shiftKey);
    }}
    onContextMenu={(event) => onContextMenu(event, note._id)}
    data-note-id={note._id}
    style={{
      background: note.color,
      opacity: note.transparency,
      rotate: note.rotation,
      translateX: note.position.x,
      translateY: note.position.y,
      border: selected ? '2px solid #f5f5f0' : undefined
    }}
    className="relative w-56 h-56 rounded-3xl shadow-lux-hard paper-texture border border-black/10 cursor-grab"
    whileHover={{ rotate: note.rotation + 1, scale: 1.02 }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent mix-blend-overlay rounded-3xl" />
    <div className="relative z-10 h-full p-5 text-black flex flex-col">
      <p className="text-sm leading-relaxed flex-1">{note.content}</p>
      {note.pinned && <span className="text-[10px] uppercase tracking-[0.3em] text-black/40">Pinned</span>}
    </div>
  </motion.div>
);
