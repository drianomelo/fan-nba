import { z } from "zod";

export const paginationMetaSchema = z.object({
  next_cursor: z.int().nullish(),
  per_page: z.int().positive(),
});

export function createPaginatedSchema<T extends z.ZodType>(itemSchema: T) {
  return z.object({
    data: z.array(itemSchema),
    meta: paginationMetaSchema,
  });
}
