# Monsoon Atlas

**Would you walk three minutes longer for more shelter?** Monsoon Atlas brings Singapore rain radar, mapped footpaths and covered walkways together so you can compare routes before leaving.

[Open the map](https://yoloizaac.github.io/raincheck/) · [View the route comparison](docs/showcase/journey.png) · [Project notes](https://yoloizaac.com/projects/raincheck/)

[![Two Punggol walks compared in the 19 December radar replay. The longer walk adds 2.7 minutes and cuts the uncovered distance by 423 metres.](docs/showcase/cover.png)](docs/showcase/journey.png)

## Try the recorded walk

1. Select **19 Dec replay** and open **Journey**. Use **Reset Punggol demo** if you changed the endpoints.
2. Compare **Shortest** and **More cover** between Cove and Meridian Park.
3. Choose **Play journey** to follow the walk. Change the departure time to see where the radar projection runs out.

| Walk | Distance | Mapped cover | In the open | Estimated time |
| --- | ---: | ---: | ---: | ---: |
| Shortest | 771 m | 23 m | 748 m | 9.6 min |
| More cover | 988 m | 663 m | 325 m | 12.3 min |

Subtract mapped cover from route distance to get the uncovered distance. In this example, another 217 metres of walking saves 423 metres in the open. The example uses the **19 December 2026, 12:40 SGT** replay. The map excludes the short gaps between each pin and the nearest path.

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

Weather data comes from [NEA via data.gov.sg](https://data.gov.sg/datasets/d_418e9ac3414fd927b7405631e0a7bc82/view). Street and place data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), via [BBBike Singapore](https://download.bbbike.org/osm/bbbike/Singapore/). See the map for individual layers, source dates and attribution.
