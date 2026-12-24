<p align="center"><img src="icon.png" width="128" alt="Early Automation icon"></p>

<h1 align="center">Early Automation</h1>

<p align="center">
A Mindustry mod for the Serpulo campaign that fills the gap before titanium.<br>
Drones, logic and steady power from the first sector, built mostly from copper, lead and scrap.
</p>

<p align="center">
<img src="sprites/miner.png" alt="Miner">&nbsp;
<img src="sprites/hauler.png" alt="Hauler">&nbsp;
<img src="sprites/builder-drone.png" alt="Builder Drone">&nbsp;
<img src="sprites/heavy-hauler.png" alt="Heavy Hauler">&nbsp;
<img src="sprites/heavy-miner.png" alt="Heavy Miner">
</p>

Most blocks can be researched and built on Ground Zero, without skipping the vanilla
progression. Requires Mindustry build 160 or newer.

## Drones

| | | |
|---|---|---|
| <img src="sprites/drone-factory.png" alt=""> | **Drone Factory** | Builds the drones below. Needs no power. |
| <img src="sprites/hauler.png" alt=""> | **Hauler** | Moves items between buildings under processor control. |
| <img src="sprites/miner.png" alt=""> | **Miner** | Mines copper, lead, scrap, sand and coal. |
| <img src="sprites/builder-drone.png" alt=""> | **Builder Drone** | Rebuilds destroyed blocks and helps with construction. |
| <img src="sprites/heavy-hauler.png" alt=""> | **Heavy Hauler** | Late-game hauler: faster, with the largest cargo hold. |
| <img src="sprites/heavy-miner.png" alt=""> | **Heavy Miner** | Late-game miner that also mines titanium and thorium. |
| <img src="sprites/drone-dock.png" alt=""> | **Drone Dock** | Raises the unit limit of every unit type by 2 per dock. |

## Logic and logistics

| | | |
|---|---|---|
| <img src="sprites/copper-lead-processor.png" alt=""> | **Copper-Lead Processor** | A slow processor without silicon, enough to control drones. |
| <img src="sprites/scrap-processor.png" alt=""> | **Scrap Processor** | The same, built mostly from scrap. |
| <img src="sprites/small-container.png" alt=""> | **Small Container** | A 1x1 container without titanium. |
| <img src="sprites/basic-unloader.png" alt=""> | **Basic Unloader** | A slower unloader without titanium or silicon. |

## Production and power

| | | |
|---|---|---|
| <img src="sprites/scrap-separator.png" alt=""> | **Scrap Separator** | Turns scrap into copper, lead and graphite without slag or power. |
| <img src="sprites/scrap-refinery.png" alt=""> | **Scrap Refinery** | A slow, costly source of titanium from scrap and coal. |
| <img src="sprites/adaptive-power-source.png" alt=""> | **Adaptive Power Source** | Burns almost any item; better items give more power. |
| <img src="sprites/kinetic-generator.png" alt=""> | **Kinetic Generator** | A target for your own turrets that turns the damage it takes into power. |
| <img src="sprites/kinetic-plate.png" alt=""> | **Kinetic Plate** | A small, cheaper version of the Kinetic Generator. |

The kinetic blocks switch off while enemies are within 30 tiles. Hover over one, or
select it for placement, to see that zone.

## Schematics

The mod adds five processor schematics that put the drones to work. They appear in the
in-game schematics menu once the mod is enabled.

**How to use one**
1. Build a Drone Factory and produce the drones the schematic controls.
2. Place the schematic near the buildings it should work with.
3. Choose the item or ore on its sorter, if it has one.
4. Link the target buildings: select the processor, then tap each building.

| Schematic | Blocks | What it does | You set |
|---|---|---|---|
| **Hauler: buildings to core** | processor | One hauler empties the linked buildings of every item and brings it all to the core. | Link the buildings to empty. |
| **Hauler: core to containers** | processor, sorter | One hauler takes the chosen item from the core and fills the linked containers one after another. | Item on the sorter, link the containers. |
| **Miner: ore to core** | processor, sorter | Up to 8 miners mine only the chosen ore and deliver it to the core. | Ore on the sorter. |
| **Miner: ore to containers** | processor, sorter | Up to 8 miners mine the chosen ore for the linked buildings, and use the core once those are full. | Ore on the sorter, link containers or crafters. |
| **Miner: keep the core balanced** | processor, 3 sorters | Up to 8 miners always mine whichever chosen ore the core holds the least of. | Up to 3 ores on the sorters. |

- Clearing the sorter sends the miners back to their normal mining.
- A hauler with nothing to do waits at the core.
- To use the Heavy Hauler or Heavy Miner, or to change the miner limit, edit the first lines of the processor code; each schematic's description says which line does what.

## Install

Zip the contents of this folder (with `mod.json` at the top of the zip) and import it
in the game under Mods > Import Mod, or copy the zip into the Mindustry `mods` folder.

## Contributing

Found a bug, have an idea for a new block, or think something is too strong or too weak?
Open an issue. Feedback from real campaign runs is what shapes the balance.

Pull requests are just as welcome, from a sprite touch-up to a whole new drone.

If you enjoy the mod, a star helps other players find it.
