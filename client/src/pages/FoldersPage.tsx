import { LuxCard } from '../components/ui/LuxCard';
import { LuxButton } from '../components/ui/LuxButton';
import { useFolderStore } from '../store/folder.store';
import { useEffect, useState } from 'react';

const FoldersPage = () => {
  const folders = useFolderStore((state) => state.folders);
  const fetchFolders = useFolderStore((state) => state.fetchFolders);
  const createFolder = useFolderStore((state) => state.createFolder);
  const deleteFolder = useFolderStore((state) => state.deleteFolder);
  const [name, setName] = useState('');

  useEffect(() => {
    void fetchFolders();
  }, [fetchFolders]);

  const handleCreate = async () => {
    if (!name.trim()) return;
    await createFolder(name);
    setName('');
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-wrap items-center gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">Folders</p>
          <h2 className="text-3xl font-light">Curated Cabinets</h2>
        </div>
        <div className="flex gap-3 ml-auto">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="New folder"
            className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10"
          />
          <LuxButton onClick={handleCreate}>Create</LuxButton>
        </div>
      </header>
      <div className="grid md:grid-cols-3 gap-8">
        {folders.map((folder) => (
          <LuxCard key={folder._id} className="bg-gradient-to-br from-[#111] to-[#050505]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/60 uppercase tracking-[0.4em]">Folder</p>
                <h3 className="text-xl font-semibold">{folder.name}</h3>
              </div>
              <LuxButton variant="ghost" onClick={() => deleteFolder(folder._id)}>
                Delete
              </LuxButton>
            </div>
          </LuxCard>
        ))}
      </div>
    </div>
  );
};

export default FoldersPage;
