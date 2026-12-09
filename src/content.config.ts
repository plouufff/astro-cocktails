import { defineCollection } from "astro:content";
import { API_URL } from "astro:env/client";

import { AlcoholSchema } from './types/Alcohol.ts';
import { CocktailSchema } from './types/Cocktail.ts';

const alcohols = defineCollection({
  loader: async () => {
    const response = await fetch(`${API_URL}/ingredient-categories/alcohol`);
    const data = await response.json();

    return data.ingredients.map((ingredient) => ({
      id: ingredient.slug,
      name: ingredient.name,
      slug: ingredient.slug,
    }));
  },
  schema: AlcoholSchema
});

const cocktails = defineCollection({
  loader: async () => {
    const response = await fetch(`${API_URL}/cocktails`);
    const data = await response.json();

    const cocktails = [];
    for (const element of data) {
      const response = await fetch(`${API_URL}/cocktails/${element.slug}`);
      const data = await response.json();

      cocktails.push(data);
    }

    return cocktails.map(({ id, ...cocktail }) => {
      return {
        id: cocktail.slug,
        ...cocktail,
      };
    });
  },
  schema: CocktailSchema,
});


export const collections = { alcohols, cocktails };
