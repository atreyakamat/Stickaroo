import { Schema, model, type Document, type Types } from 'mongoose';

export interface IFolder {
  owner: Types.ObjectId;
  name: string;
}

export interface IFolderDocument extends IFolder, Document {}

const folderSchema = new Schema<IFolder>(
  {
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Folder = model<IFolderDocument>('Folder', folderSchema);
