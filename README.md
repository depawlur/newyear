# Наш Новый год · New Year 2027

[Open the planner](https://depawlur.github.io/newyear/) · [Идеи для детей](https://depawlur.github.io/newyear/ideas.html) · [Shopping](https://depawlur.github.io/newyear/#shop) · [Packing](https://depawlur.github.io/newyear/#pack) · [Cookie night](https://depawlur.github.io/newyear/#cookies) · [Printables and models](https://depawlur.github.io/newyear/#files)

A three-day, two-night New Year trip with short activities for children aged about 18 months to three years. The adults plan in English. The children's letter, picture prompts and coloring sheet are in Russian. Use the countdown on December 31 even if the order of the nights changes.

**Share the [website](https://depawlur.github.io/newyear/) with friends.** It opens on a phone without a login. Every visitor starts with the same published plan and keeps their own personal checklist in their browser. A checkmark on one phone does not assign a task to everyone else.

## Using the planner

1. **Trip plan** switches between arrival and baking, [building games](https://depawlur.github.io/newyear/#day2), the picture hunt and early countdown, and a matching-pajama breakfast. A late arrival works too. Refrigerate the dough overnight and cut the shapes after breakfast.
2. **Checklists** has Shopping, Packing and To do tabs. Packing and To do also have a [Building games group](https://depawlur.github.io/newyear/#games-pack). Add custom items inside the relevant group. Buy matching pajamas once for the trip, then tick packing separately.
3. **Cookie night** has the recipe, ingredient checks linked to Shopping, and a shortcut to the baking gear. Adults handle raw egg, flour, dough and hot trays.
4. **Files** has previews, printable PDFs and three draggable cutter models. Use arrow keys with the 3D preview focused. Check the [printing notes](docs/Cutters/Read-me.txt) before using the models. These are digitally checked designs. The finished prints have not been certified for food contact.

| Scope | Shopping examples | Packing examples |
| --- | --- | --- |
| Whole trip | Matching family pajamas, familiar snacks | Pajamas, swimwear, kids’ teepee, star lights and optional VR headset |
| Cookie night | Butter, powdered sugar, egg, flour, vanilla and salt | Chef uniforms, parchment, mixer, recipe, rolling pin and cutters |
| New Year’s celebration | Mandarins, art supplies, surprises | Adult and child elf pants, letter, cards, crayons, gift bag and games |
| Building games | Both kits are covered | Marble Genius Extreme, two toy trucks, LECPOP dump truck kit, wide ramp, large soft ball, Hot Wheels track and cars |
| Adults only | — | Adult drinks and candies stored separately in a locked container |

Day 2 includes the marble run for everyone and the dump truck build. Adults keep both sets out of reach. Children direct the build and play with age-rated alternatives. Use the original marbles only in a fully enclosed demonstration away from the children. See the [CPSC guidance on small parts](https://www.cpsc.gov/FAQ/Small-Parts-and-Choking-Hazard-Labeling-FAQs).

The public product pictures are stored locally for offline use. [Marble Genius Extreme](https://www.amazon.com/dp/B01HOF7FC4) uses `assets/marble-genius.jpg`. [LECPOP 5-in-1](https://www.amazon.com/dp/B09XMFFMGS) uses `assets/lecpop.jpg`. The frame in style.css shows the dump truck (model B) from the [five-model picture](https://m.media-amazon.com/images/I/812b87PdqaL._AC_SL1500_.jpg). Check framing when replacing either photo. Keep all account or tracking details out of links.

### Идеи для детей · optional activities

[The Russian guide](https://depawlur.github.io/newyear/ideas.html) is separate from the itinerary. Families can browse nine chapters, read the letters aloud, pick activities and print the guide. An idea belongs on the trip plan only after the group chooses it. Stars in activity rows are personal bookmarks. The priority table is a suggested shortlist.

Edit the static chapters in `docs/ideas.html`, the responsive layout in `docs/assets/ideas.css` and bookmark behavior in `docs/assets/ideas.js`. Keep row IDs stable when moving activities. Add a unique ID and `data-idea` to a new row, with its name inside `<th scope="row"><strong>…</strong></th>`. Favorites use `novy-god-2027-ideas-v1` on the visitor’s browser. They never write to the itinerary or the shopping lists. Keep the chapter links, priority links, and mobile layout in sync. The full text works without JavaScript.

### Direct downloads

- [Four-page plan and fillable checklist](https://depawlur.github.io/newyear/New-Year-2027.pdf) — print single-sided if cutting out the hunt cards.
- [Vanilla butter cutouts](https://depawlur.github.io/newyear/Vanilla-cutouts.pdf) — one kitchen copy.
- [Письмо от Деда Мороза and picture cards](https://depawlur.github.io/newyear/Picture-hunt.pdf) — one copy for the group.
- [Наша новогодняя ёлка](https://depawlur.github.io/newyear/Coloring-tree.pdf) — one copy per child.
- [Tree, star and mitten STL bundle](https://depawlur.github.io/newyear/New-Year-shapes.zip) — includes handling and printing notes.

- [Six cutters in one 3MF](docs/Cutters/New-Year-6-cutters.3mf) · [Combined STL](docs/Cutters/New-Year-6-cutters.stl) · [Build plate preview](docs/Cutters/New-Year-6-cutters.png). The three individual shapes are repeated in two rows. These files contain geometry only. Select your actual machine and material in the slicer.

## Continuing from Codex on a phone

Choose **depawlur/newyear**, start from the latest `main`, and describe the change. A useful first message is:

> Read AGENTS.md and README.md. Add my requested change to the appropriate trip or activity section, keep existing saved items working, update related printables, run the checks and publish. Tell me the commit and whether the live site is updated.

The repository contains the whole public site. A remote agent needs no access to an earlier chat or the original Windows folder. The published repository is authoritative. A previously downloaded offline copy can become stale.

The owner wants routine website changes published as part of the task. Follow [AGENTS.md](AGENTS.md) and the current session's permissions. A cloud workspace may produce a branch or pull request. The live version changes once the change reaches `main` and the Pages run succeeds. If the environment cannot push or merge, give the owner the PR link and identify what remains. Avoid creating personal access tokens for an already connected session.

## Where to edit

| Path | Purpose |
| --- | --- |
| `docs/index.html` | Static page sections, navigation, recipe sidebar, pajama notes and preview dialog |
| `docs/assets/style.css` | Layout, narrow screens, checklist groups, print styles |
| `docs/assets/plan.js` | Day events, recipe method, checklist IDs and labels, routes, progress, storage and viewer logic |
| `docs/assets/data.js` | Legacy ingredient groups, 2D shape outlines and precomputed triangle arrays used by the canvas preview |
| `docs/assets/winter.svg`, `pajamas.svg` | Original illustrations. Both files live under assets. |
| `docs/assets/plan-1.png` through `plan-4.png`, `cook-1.png` | In-page preview images for the PDFs |
| `docs/*.pdf` | Current print-ready masters. Keep untouched pages and form widgets when editing. |
| `docs/Cutters/`, `docs/New-Year-shapes.zip` | Individual models in millimeters, notes and matching bundle |
| `docs/.nojekyll` | Static publishing marker. Keep this file in the site folder. |
| `tools/check_site.mjs` | Dependency-free file and checklist consistency checks using Node 20+ |

### Editing checklist items without losing progress

- In `plan.js`, `sections.shop`, `sections.pack` and `sections.prep` each contain arrays of stable IDs. Indices 0 to 4 correspond to Whole trip, Cookie night, New Year’s celebration, Building games and Adults only. Empty groups are hidden. Add the text to `taskText` and place its unique ID in the correct array. For example, a kitchen scale to bring belongs in `sections.pack[1]`. Check for an existing item first.
- Move an existing ID when changing a category. Keep IDs stable when changing the wording. Never reassign a removed ID to an unrelated task. Custom items persist their numeric scope, so do not reorder the categories without a migration.
- Buying pajamas uses `2-0` and packing them uses `1-1`. The pajama panel mirrors those two controls. The ingredient sidebar reads `groups[2][1]` items 1 through 5 in `data.js` and shares IDs `2-1` through `2-5` with the shopping list. Keep both label sources consistent. Adding a sixth ingredient requires updating the slice, tests and printable recipe too.
- The initial public version contains 10 shopping entries, 40 packing entries and 6 to-do entries. Counts in the UI are derived from the data. Buying and packing are separate actions.
- A static checklist change belongs in the repository. Adding a row through the website makes a personal entry on that browser only.

### Activities, printables and models

Edit `days` and `steps` in `plan.js` for the itinerary and baking method. Keep sessions short and offer a simple role for the youngest. The chef uniforms are already ordered and parchment is on hand. Both still need packing. Keep train toys out of the plan unless requested.

The four plan pages cover itinerary, checklist, picture hunt and tree coloring, in that order. The separate recipe is a fifth preview. The site ships finished PDFs rather than a document generator. For a print change, edit or rebuild the affected PDF page, preserve Cyrillic fonts, interactive form widgets and source links, and refresh the matching PNG. Update the standalone hunt or coloring PDF when page 3 or 4 changes. Open the exported PDF, check the field positions, test a checkbox and keep the public copy blank. The preview gallery uses the `papers` array.

The six-piece plate uses the individual STLs in millimeters at 100% scale. Translate the tree, star and mitten by X = 61, 151 and 240 mm respectively in both rows at Y = 201 and 99 mm on a 300 mm square bed, with no rotation and Z = 0. Regenerate both combined files and the illustrative preview after geometry changes. Keep connection details and device settings private.

When changing a cutter, keep the STL, ZIP, notes, `shapes` and `mesh` in sync. Verify dimensions and mesh integrity. The original three openings measure 75 mm along the longest side. Keep the existing food-contact warning.

## Local development and checks

The site is static HTML, CSS, JavaScript and local assets. There is no package install, bundler, database, server-side application, tracking script or required API key. Keep links relative to the project path. A leading slash would resolve at the host root.

Run from the repository root with Node 20+ and Python 3 available:

```sh
node --check docs/assets/data.js
node --check docs/assets/plan.js
node tools/check_site.mjs
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Visit [the local preview](http://127.0.0.1:8000/). Opening `docs/index.html` directly is also possible. Browser storage for local files can differ from the hosted site. To take an offline copy, download and extract the repository and keep the entire docs directory together.

Before release, check the staged diff and test at phone and desktop widths in an authorized test environment:

1. Open all three days and follow the links to the hunt and cookie recipe.
2. Check a cookie ingredient and verify the same item in Shopping. Confirm the two pajama actions stay independent.
3. Add and remove a test item in one category, reload and confirm scope, checkmarks and a dummy note persist. Use a test profile.
4. Open each preview and PDF. Rotate a cutter and check the STL and ZIP links. Verify there are no missing resources or horizontal scrolling on a narrow display.
5. Run the static checks above. They catch common file and ID errors but do not render documents or simulate a browser.

## Automatic publishing and recovery

[GitHub Pages settings](https://github.com/depawlur/newyear/settings/pages) use **Deploy from a branch → main → /docs**. Pages publishes the contents of that directory at [https://depawlur.github.io/newyear/](https://depawlur.github.io/newyear/). The README, instructions and tests stay outside the site, but are visible in this public repository.

- Start from the latest branch state. Preserve concurrent work. Stage only intended files and review `git diff --cached`. Commit and push to main when permitted, or merge a permitted PR. GitHub runs the Pages deployment automatically for site updates. No custom deploy workflow is needed.
- Follow [pages build and deployment](https://github.com/depawlur/newyear/actions) for the published revision. Confirm the deployment succeeded and check the live URL and a changed asset. Refresh after caches expire if the old page still appears.
- If publishing stalls, check the main commit, Pages source, Actions logs, filename capitalization, and relative URLs. A green deployment does not prove that every download is valid.
- To undo a faulty revision, revert the offending commit in a new commit, rerun the checks and publish the revert. Never rewrite shared history.

## Privacy and state

The app stores `checked`, `extra` and `notes` as JSON under `novy-god-2027-v1` in browser localStorage. It does not send form data to a backend. The hosted planner, a file opened on Windows and a phone use separate storage. Browser data can be cleared and is accessible to scripts on the same origin. Avoid sensitive information. Saved PDF copies are independent of the web app.

Never put children's identifying details, real sizes, private travel dates or location, booking details, secrets or filled forms into the public files. Treat synchronized group checklists as a separate feature requiring a privacy and access design.

## References

Follow CDC guidance on [keeping children under five out of hot tubs](https://www.cdc.gov/healthy-swimming/safety/what-you-can-do-to-stay-healthy-in-hot-tubs.html) and [storing cannabis products away from children](https://www.cdc.gov/cannabis/health-effects/poisoning.html).

The recipe adapts [King Arthur Baking’s Holiday Butter Cookies](https://www.kingarthurbaking.com/recipes/holiday-butter-cookies-recipe). See [CDC raw flour guidance](https://www.cdc.gov/food-safety/foods/no-raw-dough.html), [CDC choking hazards](https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html), [Prusa’s food-contact notes](https://blog.prusa3d.com/how-to-make-food-grade-3d-printed-models_40666/) and [GitHub’s Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
