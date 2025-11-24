import { Folder } from '../models/Folder.model.js';
import type { IUserDocument } from '../models/User.model.js';

export const listFolders = (user: IUserDocument) => Folder.find({ owner: user._id }).sort({ createdAt: -1 });

export const createFolder = (user: IUserDocument, name: string) => Folder.create({ owner: user._id, name });

export const deleteFolder = (user: IUserDocument, id: string) =>
  Folder.findOneAndDelete({ _id: id, owner: user._id });
