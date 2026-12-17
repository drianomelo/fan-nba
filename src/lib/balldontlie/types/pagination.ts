import type { z } from "zod";
import type { paginationMetaSchema } from "../schemas/pagination.schema";

export type PaginationMeta = z.infer<typeof paginationMetaSchema>;
