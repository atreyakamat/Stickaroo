import { z } from 'zod';

export const noteSchema = z.object({
  content: z.string().min(1),
  color: z.string().optional(),
  pinned: z.boolean().optional(),
  folder: z.string().optional(),
  archived: z.boolean().optional(),
  transparency: z.number().min(0).max(1).optional(),
  rotation: z.number().min(-15).max(15).optional(),
  position: z
    .object({
      x: z.number(),
      y: z.number()
    })
    .optional()
});

export const noteQuerySchema = z.object({
  folder: z.string().optional(),
  search: z.string().optional(),
  includeArchived: z.coerce.boolean().optional(),
  includeDeleted: z.coerce.boolean().optional()
});
