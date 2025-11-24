import { Schema, model, type Document, type Types } from 'mongoose';

export interface INotePosition {
  x: number;
  y: number;
}

export interface INote {
  owner: Types.ObjectId;
  content: string;
  color: string;
  pinned: boolean;
  folder?: Types.ObjectId;
  archived: boolean;
  deletedAt?: Date | null;
  transparency: number;
  rotation: number;
  position: INotePosition;
}

export interface INoteDocument extends INote, Document {}

const noteSchema = new Schema<INote>(
  {
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    color: { type: String, default: '#fef3c7' },
    pinned: { type: Boolean, default: false },
    folder: { type: Schema.Types.ObjectId, ref: 'Folder' },
    archived: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
    transparency: { type: Number, default: 0.95 },
    rotation: { type: Number, default: 0 },
    position: {
      x: { type: Number, default: 0 },
      y: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

export const Note = model<INoteDocument>('Note', noteSchema);
