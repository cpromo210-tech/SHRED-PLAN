# Where Shred is going (owner's direction, Dec 10, 2026)

Read this with `CLAUDE.md`. Where an older note disagrees, this file wins.

## One app
Shred is one app: meal prep and workouts together. Never split it into two apps. The meal plan, the grocery list, the training program and the weigh-in trend live side by side. That combination is the selling point. In the December research, no calisthenics app checked had a meal plan.

## The goal
Anyone can open Shred, answer a short interview, and get their own plan: their meals, their grocery list and cost, and their workouts. It works for them the way v5 works for the owner today. Competition is not a reason to stop. The plan is to out-build the paid apps on the things their reviews complain about.

## The interview (first run)
Keep it short and plain. Every answer can be changed later in settings.
1. Goal: lose fat, maintain, or build.
2. Body: weight, height, age, sex (used only for the calorie math), and activity level. Set a sensible minimum calorie floor; never generate very-low-calorie plans.
3. Food rules: allergies (nuts, peanuts, dairy, eggs, gluten or wheat, soy, fish, shellfish, sesame), diet (vegetarian, vegan, pescatarian, halal, kosher, no pork, no beef), and foods they hate.
4. Cooking: how many prep sessions a week (one or two), and time per session.
5. Money: weekly or monthly grocery budget, and their main store.
6. Training: equipment they own (pull-up bar, dip bar, rings, floor only, kettlebell, gym) and a quick test (max pull-ups, max push-ups) to place their level.

The owner's own answers produce exactly today's v5 plan. Seed his profile so nothing changes for him.

## Recipes and the cookbook
- The owner will upload a cookbook he is buying. It is the source library for more recipes, alongside recipes researched online.
- **Copyright rule.** Do not copy cookbook or website text, photos or exact recipe wording into the app. Ingredient lists and quantities are generally treated as facts, but the instructions, headnotes and photos belong to the author. For every recipe: write new instructions in your own words, adjust the ingredients and method, and use your own photos or none. Keep a `source` note on each recipe for the owner's records. Before the app is sold, flag this for a lawyer check. The cookbook's own license page may also say what is allowed.
- Store recipes as data (JSON inside `index.html`), not hard-coded screens. Each recipe has:
  - ingredients with grams;
  - servings;
  - macros per serving, computed from USDA FoodData Central (free, public domain; credit it as the source);
  - allergen and diet tags;
  - prep and cook steps with times;
  - fridge and freezer keep times;
  - swap rules.
- Swap rules make the plan personal. Examples: gluten-free tortilla for flour tortilla, tofu or chickpeas for chicken, dairy-free yogurt. A swap recalculates macros, cost and the grocery list together.
- Portions scale to each person's calorie target. The grocery list and the monthly cost rescale with them.

## Prices
- Today: real HEB and Walmart shelf prices that the owner researched, compared side by side. Keep this. No competitor checked shows store-level prices.
- For other users: start from the owner's prices as defaults, let users edit any price, and remember their edits. A paid grocery-price data source can come later; ask the owner before signing up for anything.

## Workouts
- Turn the program into data: exercise, sets, rep range, rest seconds, reps or seconds, and the progression ladder.
- Add an auto rest timer, past-date logging, per-exercise charts and the Friday pull-up total.
- Add levels (beginner, intermediate, weighted) chosen by the interview and the equipment the user owns.
- Remove the owner's hard-coded stats (165 lb, 132 lb lean mass) from the math. Read them from the profile.

## Order of work
1. Tests (in progress on the `tests` branch).
2. Graphite redesign, previewed first (starter prompt 3).
3. Data model: profile, recipes as JSON, program as JSON. The owner's plan must come out unchanged.
4. Interview and personal plans: calories, food rules, swaps, scaling.
5. Cookbook recipes added once the owner uploads it, following the copyright rule.
6. Backup, installable app (manifest and service worker), then accounts and sync later.

Market research: owner's vault, `Projects/Software/App Research/Meal Prep.md`, `Workout.md` and `00 Summary.md`.
