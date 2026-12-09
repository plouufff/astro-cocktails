import { z } from "astro/zod";

export const AlcoholSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
});

export type AlcoholType = z.output<typeof AlcoholSchema>;

