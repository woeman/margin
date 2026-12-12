# Macro tour pictures

The macro tour (`#tour`, `js/tour.js`) uses realistic art copied from Mise and Glowstead into
`art/tour/`. Four steps also have a picture slot for a new scene. Each slot loads
`art/tour/new/<name>.jpg` if that file exists and otherwise keeps the game picture, so nothing breaks
while a picture is missing.

| File | Step | Scene |
| --- | --- | --- |
| `art/tour/new/drought.jpg` | A drought hits the farm | Glowstead in a dry spell |
| `art/tour/new/farm-to-table.jpg` | A bad season reaches the menu | Glowstead's produce reaching Mise's kitchen |
| `art/tour/new/cash-rate.jpg` | The RBA cools a boom | A family reading a higher home-loan repayment |
| `art/tour/new/dilemma.jpg` | The hard case: a supply shock | A dry farm and a quiet restaurant on one street |
| `art/tour/new/town.jpg` | One town, two businesses, one economy (the opening picture) | The town: Mise on the main street, the farm beyond |

Sizes: 1200 x 800 pixels (3:2), JPG, under 250 KB each. Lower-case file names exactly as above.

## Prompt for ChatGPT (paste as one message)

> Make four realistic pictures for an economics tutorial in my app Margin. Realistic, natural light,
> like real photographs or a realistic film still. Not cartoon, not anime, not clip art. No words,
> numbers, signs, logos or brand names in any picture. 3:2 landscape, 1200 x 800 pixels, JPG.
>
> The setting is a small Australian country town. Mise is a warm, upmarket Italian restaurant with dark
> wood, white tablecloths and candlelight; its manager Blake has dark hair, a moustache and a green
> waistcoat. Glowstead is a family farm on red outback dirt with a tin shed, a homestead and rows of
> crops whose leaves have a faint soft glow at dusk.
>
> 1. `drought.jpg`: Glowstead in a drought. Cracked red earth, wilting rows, an empty water tank, a
>    farmer in a wide-brimmed hat kneeling to check the soil, hot hazy sky.
> 2. `farm-to-table.jpg`: A small farm ute parked at Mise's back kitchen door at dawn. A grower hands a
>    half-full crate of vegetables to a chef in whites; the chef looks at a supplier invoice with concern.
> 3. `cash-rate.jpg`: A couple at a kitchen table at night with a laptop and a mug of tea, reading a
>    letter about a higher home-loan repayment, calm but thoughtful. Ordinary Australian home.
> 4. `dilemma.jpg`: One country main street at dusk split down the middle: on the left a dry, dusty
>    farm edge with a parked tractor; on the right Mise's front window with only two tables occupied.
> 5. `town.jpg`: A small Australian country town at golden hour, seen from a low hill. Mise, a warm
>    Italian restaurant with lit windows, sits on the main street; beyond the houses, green paddocks of
>    a farm with a corrugated-iron shed and a windmill. Realistic photograph, 35 mm lens, no text.
>
> Save them to my GitHub repo woeman/margin on a new branch named chatgpt/tour-art, in the folder
> art/tour/new/, with exactly these file names: drought.jpg, farm-to-table.jpg, cash-rate.jpg,
> dilemma.jpg, town.jpg. Don't change any other file. If you can't save to GitHub, give me each picture as a
> download with exactly that file name.

If ChatGPT only gives downloads: on github.com open woeman/margin, switch to (or create) the branch
`chatgpt/tour-art`, open `art/tour/`, choose Add file > Upload files, and drop the four files into a
folder named `new` (type `new/` before the names, or upload into `art/tour/new/`).
Then merge that branch, or ask Claude to check and merge it.

Rules for any new tour picture: realistic, never cartoon; no real restaurant names; Mabel (Glowstead's
little fusion reactor) has no face.
