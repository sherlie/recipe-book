import { createRecipe } from "../model/recipesModel.ts";
import { createTag } from "../model/tagsModel.ts";

export async function populateDB() {
  await createRecipe({
    name: "Lemon Cookies",
    method:
      "Mix dough. Make 13 dough balls, roll in coat. Chill for at least 1 hour. Bake at 150 C for 13 minutes.",
    components: [
      {
        name: "Dough",
        ingredients: [
          {
            name: "butter",
            amount: 180,
            unit: "g",
          },
          {
            name: "sugar",
            amount: 150,
            unit: "g",
          },
          {
            name: "lemon zest",
            amount: 1,
          },
          {
            name: "lemon juice",
            amount: 35,
            unit: "g",
          },
          {
            name: "egg",
            amount: 1,
          },
          {
            name: "egg yolk",
            amount: 1,
          },
          {
            name: "soda",
            amount: 5,
            unit: "g",
          },
          {
            name: "flour",
            amount: 360,
            unit: "g",
          },
        ],
      },
      {
        name: "coat",
        ingredients: [
          {
            name: "lemon zest",
            amount: 1,
          },
          {
            name: "sugar",
            amount: 80,
            unit: "g",
          },
        ],
      },
    ],
  });
  await createRecipe({
    name: "Cutting Cookies",
    method:
      "Mix dough, divide into 5 parts (about 280g each). To each part, add one of the mix-ins. Refrigerate dough, cut, and bake at 170C for 14 minutes.",
    components: [
      {
        name: "Dough",
        ingredients: [
          {
            name: "flour",
            amount: 600,
            unit: "g",
          },
          {
            name: "starch",
            amount: 120,
            unit: "g",
          },
          {
            name: "butter",
            amount: 300,
            unit: "g",
          },
          {
            name: "sugar",
            amount: 220,
            unit: "g",
          },
          {
            name: "yolks",
            amount: 80,
            unit: "g",
          },
          {
            name: "eggs",
            amount: 110,
            unit: "g",
          },
          {
            name: "salt",
            amount: 6,
            unit: "g",
          },
        ],
      },
      {
        name: "Pistachio",
        ingredients: [
          {
            name: "pistachio cream",
            amount: 20,
            unit: "g",
          },
          {
            name: "pistachio",
            amount: 20,
            unit: "g",
          },
        ],
      },
      {
        name: "Cappuccino",
        ingredients: [
          {
            name: "coffee",
            amount: 6,
            unit: "g",
          },
          {
            name: "milk chocolate",
            amount: 20,
            unit: "g",
          },
        ],
      },
      {
        name: "Orange & Nuts",
        ingredients: [
          {
            name: "orange zest",
            amount: 1,
          },
          {
            name: "walnuts",
            amount: 20,
            unit: "g",
          },
        ],
      },
      {
        name: "Cranberries & White Chocolate",
        ingredients: [
          {
            name: "cranberries",
            amount: 20,
            unit: "g",
          },
          {
            name: "white chocolate",
            amount: 20,
            unit: "g",
          },
        ],
      },
      {
        name: "Orange & Chocolate",
        ingredients: [
          {
            name: "orange zest",
            amount: 1,
          },
          {
            name: "dark chocolate",
            amount: 20,
            unit: "g",
          },
        ],
      },
    ],
  });
  await createRecipe({
    name: "Chocolate Chip Cookies",
    method:
      "Mix everything, bake at 175C for 10 minutes.",
    components: [
      {
        name: "Dough",
        ingredients: [
          {
            name: "egg",
            amount: 1,
          },
          {
            name: "butter",
            amount: 113,
            unit: "g",
          },
          {
            name: "sugar",
            amount: 110,
            unit: "g",
          },
          {
            name: "baking soda",
            amount: 0.5,
            unit: "tsp",
          },
          {
            name: "baking powder",
            amount: 0.5,
            unit: "tsp",
          },
          {
            name: "cinnamon",
            amount: 2,
            unit: "tsp",
          },
          {
            name: "flour",
            amount: 180,
            unit: "g",
          },
          {
            name: "chocolate, crushed",
            amount: 200,
            unit: "g",
          },
        ],
      },
    ],
  });
}

export async function populateDBTags() {
  createTag({ name: "cookies" });
  createTag({ name: "fav" });
  createTag({ name: "muffins" });
}
