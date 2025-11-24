import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../utils/catchAsync.js';
import type { AuthenticatedRequest } from '../types/express.js';
import { listNotes, createNote, updateNote, deleteNote } from '../services/note.service.js';

export const getNotes = catchAsync(async (req: AuthenticatedRequest, res) => {
  const notes = await listNotes(req.user!, req.query as any);
  res.status(StatusCodes.OK).json({ success: true, data: notes });
});

export const postNote = catchAsync(async (req: AuthenticatedRequest, res) => {
  const note = await createNote(req.user!, req.body);
  res.status(StatusCodes.CREATED).json({ success: true, data: note });
});

export const putNote = catchAsync(async (req: AuthenticatedRequest, res) => {
  const note = await updateNote(req.user!, req.params.id, req.body);
  res.status(StatusCodes.OK).json({ success: true, data: note });
});

export const removeNote = catchAsync(async (req: AuthenticatedRequest, res) => {
  await deleteNote(req.user!, req.params.id);
  res.status(StatusCodes.NO_CONTENT).send();
});
