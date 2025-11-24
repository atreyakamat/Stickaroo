import { FilterQuery } from 'mongoose';
import { Note, type INoteDocument } from '../models/Note.model.js';
import type { IUserDocument } from '../models/User.model.js';

interface NoteQueryOptions {
  folder?: string;
  search?: string;
  includeArchived?: boolean;
  includeDeleted?: boolean;
}

export const listNotes = async (user: IUserDocument, query: NoteQueryOptions) => {
  const filter: FilterQuery<INoteDocument> = { owner: user._id };
  if (query.folder) filter.folder = query.folder;
  if (!query.includeArchived) filter.archived = false;
  if (!query.includeDeleted) filter.deletedAt = null;
  if (query.search) filter.content = { $regex: query.search, $options: 'i' };
  return Note.find(filter).sort({ updatedAt: -1 });
};

export const createNote = async (user: IUserDocument, payload: Partial<INoteDocument>) => {
  return Note.create({ ...payload, owner: user._id });
};

export const updateNote = async (user: IUserDocument, id: string, payload: Partial<INoteDocument>) => {
  return Note.findOneAndUpdate({ _id: id, owner: user._id }, payload, { new: true });
};

export const deleteNote = async (user: IUserDocument, id: string) => {
  return Note.findOneAndUpdate({ _id: id, owner: user._id }, { deletedAt: new Date() }, { new: true });
};
