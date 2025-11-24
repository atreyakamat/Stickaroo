import { WorkspaceCanvas } from '../components/notes/WorkspaceCanvas';
import { LuxButton } from '../components/ui/LuxButton';
import { useNoteStore } from '../store/note.store';
import { useAutosave } from '../hooks/useAutosave';
import { WorkspaceToolbar } from '../components/notes/WorkspaceToolbar';
import { SelectedNoteControls } from '../components/notes/SelectedNoteControls';

const WorkspacePage = () => {
  const { fetchNotes, undo, redo } = useNoteStore();

  useAutosave(() => {
    void fetchNotes();
  });

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">Workspace</p>
          <h2 className="text-3xl font-light">Infinite Canvas</h2>
        </div>
        <div className="flex gap-3">
          <LuxButton variant="ghost" onClick={undo}>
            Undo
          </LuxButton>
          <LuxButton variant="ghost" onClick={redo}>
            Redo
          </LuxButton>
          <LuxButton>Create Note</LuxButton>
        </div>
      </header>
      <WorkspaceToolbar />
      <SelectedNoteControls />
      <WorkspaceCanvas />
    </div>
  );
};

export default WorkspacePage;
