# Monsoon Atlas

**Monsoon Atlas is a rain and walking map for Singapore.** Compare shelter along two routes, replay a radar scan or find a meeting place everyone can reach. The repository and public URL use the name `raincheck`.

[Open the map](https://yoloizaac.github.io/raincheck/) · [Try Rally with eight friends](https://yoloizaac.github.io/raincheck/rally/) · [View the route comparison](docs/showcase/journey.png) · [Project notes](https://yoloizaac.com/projects/raincheck/)

[![Two Punggol walks compared in the 19 December radar replay. The longer walk adds 2.7 minutes and cuts the uncovered distance by 423 metres.](docs/showcase/cover.png)](docs/showcase/journey.png)

## Brolly

[Brolly](https://yoloizaac.github.io/raincheck/brolly/) answers one question: do I need an umbrella for the walk to the train or the bus? Pick your building once. It can be an HDB block, a condo, a house, a school, an office or a mall. The page remembers it on that device.

- It moves the latest NEA radar scan along its recent path and checks the uncovered parts of the walk. The strength of the rain and NEA's 2-hour forecast for your town decide how much of it should reach the ground.
- It compares leaving now with leaving every five minutes up to half an hour from now.
- If the walk out is dry, it checks your walk home later today against NEA's 24-hour forecast.
- It warns about lightning within 8 km of the walk in the last 30 minutes.
- It gives no answer when the radar scan is more than 15 minutes old.

### How sure is it?

The chances were checked at about 90 rain gauges on 32 days between August and December 2026. None of those days were used to build them. A gauge counts as wet from 0.2 mm in about ten minutes.

| At the rain gauges | 11 am to 7 pm | Other hours |
| --- | ---: | ---: |
| Brolly said about 80%: it got wet | 87% | 75% |
| Brolly said no umbrella: it got wet | 0.4% | 0.2% |
| It rained: Brolly had said no umbrella, leaving right away | 10% | 17% |
| It rained: Brolly had said no umbrella, leaving in 30 minutes | 18% | 27% |

The test for the walk home covered 78 days, assuming a morning departure between 7 and 9 am and a return between 5 and 8 pm. For walks with 15 minutes in the open, Brolly recommended an umbrella 40% of the time and caught 82% of wet walks. For walks with 5 minutes in the open, it recommended one 25% of the time and caught 57% of wet walks.

### The map

Brolly opens on a 3D map of your neighbourhood. Tap your building or select the location button. You can also search by name, address or postal code.

- Green parts of the walk are sheltered. Orange parts are open. Open parts turn blue where rain is likely.
- Buses sit at their live positions and move between updates. Tap a row to see that bus and your walk together.
- Pick a later departure and the rain moves to where the radar projection puts it.
- If you allow location, Brolly shows the walk home when you open it away from your place.
- Drag to move, pinch or scroll to zoom, twist or right-drag to turn.
- Streets, buildings and shelters come from map data. HDB heights use floor counts. Some other heights, the colours and most trees are illustrative.

### Pick a bus

Select **To the bus** to see the next five buses you can catch and when to leave for each. If rain is likely on the first walk and a later bus at least halves the chance, Brolly names the later bus. Tap bus numbers to hide the rest.

- Select **Going home** to check the walk back. Choose the train exit or the bus stop where you get off.
- Each place lists up to six stops within a 600 m walk. The timing leaves one spare minute at the stop.
- At Blocks 770 to 773 Bedok Reservoir View, the map finds no walk to a bus stop within 600 m. A local shortcut may be missing.
- Some estate paths are missing from the map. If no mapped road, water or fence is in the way, Brolly assumes you can cut through the estate and says the walk is a rough guess. Dry Run does the same for walks to the train.
- Routes can use car park lanes beside HDB blocks. Brolly assumes you can walk under blocks built from 1972 onwards with more than four floors. A shop or wall may block the way.
- LTA bus times come through [ArriveLah](https://github.com/cheeaun/arrivelah). It receives the stop code, not your place.

### Buildings that are not HDB blocks

The walks from HDB blocks were worked out in advance. For any other building, your device works out the walk with the same rule.

- As a check, the device code was run from 1,076 HDB blocks. It chose the same train exit for 1,067 of them and the same bus stops for 1,018.
- From a condo, school or office, the walk first follows the private paths to a gate on the map. A side gate that is missing from the map can make the real walk shorter.
- Mapped corridors and links below ground count as sheltered. Some of them close at night.
- A large campus such as NUS is too big for one walk. Brolly shows it on the map and asks you to tap your building.
- The search knows about 13,700 named places and 61,000 addresses from OpenStreetMap. Some are missing, so you can tap any building instead.

## Dry Run

[Dry Run](https://yoloizaac.github.io/raincheck/dry/) measures the walk from 10,752 residential HDB blocks to the nearest MRT or LRT exit and shows which parts have no cover.

- Search for a block to see its walk, or replay the radar from 19 December 2026.
- Select **Add shelter** and tap an open path to roof it. The page reroutes every home.
- Routes count an open metre as three covered ones. Cover comes from LTA covered linkways and sheltered bridges, building roofs and OpenStreetMap tags.
- Routes can use car park lanes and pass under HDB blocks built from 1972 onwards with more than four floors. Where HDB's unit counts allow a check, about 9 in 10 of these blocks have no homes on the ground floor. Dry Run assumes you can walk through, though a shop or wall may block the way.
- The median uncovered walk is 192 m. Excluding void decks in blocks with shops raises it to 219 m. Excluding all void decks raises it to 333 m. The earlier map, which also left out car park lanes, gave 388 m.
- For 151 blocks with unmapped estate paths, Dry Run assumes an uncovered path at the start and marks the walk as a rough guess.
- Train exits come from LTA's July 2026 list. Stations opening on 26 December 2026 are not included.

## Try the recorded walk

1. Select **19 Dec replay** and open **Journey**. Use **Reset Punggol demo** if you changed the endpoints.
2. Compare **Shortest** and **More cover** between Cove and Meridian Park.
3. Choose **Play journey** to follow the walk. Change the departure time to see where the radar projection runs out.

| Walk | Distance | Mapped cover | In the open | Estimated time |
| --- | ---: | ---: | ---: | ---: |
| Shortest | 771 m | 23 m | 748 m | 9.6 min |
| More cover | 988 m | 663 m | 325 m | 12.3 min |

Subtract mapped cover from route distance to get the uncovered distance. In this example, another 217 metres of walking saves 423 metres in the open. The example uses the **19 December 2026, 12:40 SGT** replay. The map excludes the short gaps between each pin and the nearest path.

## Where can eight friends meet?

[![Eight estimated journeys to Serangoon. One person gets five more minutes, opening up 13 places for the group.](rally/preview.png)](https://yoloizaac.github.io/raincheck/rally/)

[Open the Rally example](https://yoloizaac.github.io/raincheck/rally/). Seven people have 35 minutes each. The person in Jurong East has 40. The planner finds 13 places within those limits.

Select **Undo changes** to give everyone 35 minutes. No destination works for all eight. The example uses fixed MRT and walking estimates. Check service conditions separately.

You can shortlist up to three places and share a voting link. Friends send their choices back to you. Record the replies on your own device. Shared links omit starting points, but saved map images show them.

## Find somewhere two people can reach

![Reach shows the shared walking area for two starting points, with Fort Canning Park selected.](docs/showcase/meeting.png)

Open **Reach**, choose **Meet halfway**, then enter two starting points and a time limit. The useful question is which destinations both people can reach within that limit. Compare the travel times for A and B, then inspect the two walks.

**Today** shows weather readings. **3D city** puts a radar scan over the buildings. **Derby** lets you replay the same walk at different departure times.

[See Marina Bay in 3D](docs/showcase/city.png)

## Run locally

Serve this directory over HTTP so the browser can fetch the data in [assets](assets/). With Python 3 installed, run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). The application lives in [index.html](index.html). There is no build step. Live weather and transport information require network access. The recorded journey works with the bundled data.

## How to read the map

- Walking estimates use connected pedestrian paths and a pace of 80 metres per minute. Missing paths and unmapped shelter can change the comparison.
- The journey projection compares four radar scans five minutes apart. It assumes recent local motion continues for up to ten minutes. A grey segment means the estimate is unknown.
- Radar measures echoes above the ground. The grid is roughly 290 metres across per pixel. It cannot tell whether a particular pavement will stay dry. Check [official radar](https://www.weather.gov.sg/weather-rain-area-50km/) and [lightning information](https://www.weather.gov.sg/lightning/) before heading out.

## Code and data

This repository has no code licence. The map data comes from separate providers with their own terms.

Weather data comes from [NEA via data.gov.sg](https://data.gov.sg/datasets/d_418e9ac3414fd927b7405631e0a7bc82/view). Street and place data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), via [BBBike Singapore](https://download.bbbike.org/osm/bbbike/Singapore/). See the map for individual layers, source dates and attribution.
