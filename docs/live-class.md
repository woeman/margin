# Margin Live: class games

Live quiz games for the classroom. The teacher's laptop shows the host screen on the projector; students join on their phones by QR code with a nickname.

- Host screen: `live/host.html` (https://woeman.github.io/margin/live/host.html)
- Students: `live/` (the QR code opens it with the room code filled in). The Join tab and the Join class button on Margin's home page go there too.

## The games

| Game | Subject | Format |
|---|---|---|
| The Jobs & Prices Desk | Economics, unemployment and inflation | Quiz, faster right answers score more |
| Read the Graph | Economics, aggregate demand and supply | Picture quiz with AD/AS graphs |
| First to the Figure | Finance, consumer credit | Calculation race: type the number, 3 tries, first right wins 1,000 |
| Spot the True Cost | Finance, consumer credit | Compare credit card, BNPL, payday and personal loan costs |
| Credit Tug of War | Finance, consumer credit | True or false, Bulls v Bears teams pull a rope |

Questions are generated fresh each game (`live/js/games.js`). Finance rules were checked against ASIC Moneysmart and ASIC on 12 December 2026 (payday loan fee caps, BNPL licensing from 10 June 2025, comparison rates, credit reports).

## How it connects

Margin has no server, so the host and the phones meet through a free public MQTT relay over a secure WebSocket (`live/js/net.js`): broker.emqx.io, broker.hivemq.com or test.mosquitto.org. No account is needed. Only nicknames, answers and scores pass through, nothing is kept (no retained messages), and the room ends when the host tab closes. The catch: a campus network can block these relays, and public relays have no guarantee. If the host screen says it can't connect, put the laptop and students on a phone hotspot.

## Artwork

Every game uses Cedent artwork, copied into `live/art/cedent/`. To swap in a new picture, save a WebP with the same name in `live/art/custom/` (for example `live/art/custom/race-cover-adding-machine.webp`). The pages try the custom file first and fall back to the Cedent one.

ChatGPT prompt for new covers: "Make five 16:10 engraved banknote-style illustrations in cream, faded green and antique gold, no words, no real people or brands: (1) a busy price board and job ads, (2) a rollercoaster shaped like an AD/AS graph, (3) an old adding machine racing a stopwatch, (4) a desk of loan contracts with a magnifying glass on the fine print, (5) a bull and a bear in a tug of war. Save them as WebP, about 1200 px wide, in the GitHub repo woeman/margin on a new branch chatgpt/live-games-art, folder live/art/custom/, named jobs-cover-price-tags.webp, adas-cover-rollercoaster.webp, race-cover-adding-machine.webp, cost-cover-signature-tray.webp and tug-cover-bull-bear.webp."

## Testing

`node tests/live.js` runs its own local relay, opens the host screen and three phones, and plays all five games start to finish.
