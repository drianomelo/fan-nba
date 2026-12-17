import "server-only";

import type { z } from "zod";

export async function fetchNBA<T extends z.ZodType>(
  endpoint: string,
  schema: T,
): Promise<z.infer<T>> {
  const apiUrl = process.env.BALLDONTLIE_API_URL;
  const apiKey = process.env.BALLDONTLIE_API_KEY;

  if (!apiUrl || !apiKey) {
    throw new Error("Missing BALLDONTLIE environment variables");
  }
  
  const response = await fetch(`${apiUrl}${endpoint}`, {
    headers: {
      Authorization: apiKey,
    },
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(
      `BALLDONTLIE request failed with status ${response.status}`,
    );
  }

  const data: unknown = await response.json();

  const result = schema.safeParse(data);

  if (!result.success) {
    throw new Error("Invalid BALLDONTLIE response");
  }

  return result.data;
}
