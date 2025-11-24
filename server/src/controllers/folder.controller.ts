import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../utils/catchAsync.js';
import type { AuthenticatedRequest } from '../types/express.js';
import { listFolders, createFolder, deleteFolder } from '../services/folder.service.js';

export const getFolders = catchAsync(async (req: AuthenticatedRequest, res) => {
  const folders = await listFolders(req.user!);
  res.status(StatusCodes.OK).json({ success: true, data: folders });
});

export const postFolder = catchAsync(async (req: AuthenticatedRequest, res) => {
  const folder = await createFolder(req.user!, req.body.name);
  res.status(StatusCodes.CREATED).json({ success: true, data: folder });
});

export const removeFolder = catchAsync(async (req: AuthenticatedRequest, res) => {
  await deleteFolder(req.user!, req.params.id);
  res.status(StatusCodes.NO_CONTENT).send();
});
