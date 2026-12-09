import { z } from "astro/zod";

export const CocktailVariantSchema = z.strictObject({
  name: z.string(),
  slug: z.string(),
  ingredients: z.array(z.string()),
})

export type CocktailVariantType = z.output<typeof CocktailVariantSchema>;

export const CocktailSchema = z.strictObject({
  id: z.string(),
  ingredients: z.array(
    z.strictObject({
      measure: z.string().nullable(),
      name: z.string(),
      quantity: z.number(),
    }),
  ),
  name: z.string(),
  recipeSteps: z.array(z.string()),
  slug: z.string(),
  variants: z.array(CocktailVariantSchema).optional(),
});

export type CocktailType = z.output<typeof CocktailSchema>;

