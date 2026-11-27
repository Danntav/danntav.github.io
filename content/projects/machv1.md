---
title: MACHv1 - Custom 5-inch FPV Drone Racer
year: 2023
summary: Drone built from scratch for High-Speed and (future) ArduPilot
tags: [Drone, PID, BetaFlight, ArduPilot, QGroundControl]
cover: assets/projects/project_machv1/closeup.jpg
---

Nicknamed 'MACHv1', this is a drone built from scratch with the aim of achieving high speeds while also being highly maneuverable.

## Build

'MACHv1' stands for 'Maneuverable Aerial Craft for High-Speed'. Therefore, v1 implies that improvements or a v2 are being considered.

![Workspace](assets/projects/project_machv1/drone_workspace.jpg)

The MACHv1 was inspired by a video where I first discovered the world of drones back in 2022. I don't recall exactly which video it was, but it featured a guy performing various maneuvers and flying at high speeds inside an abandoned factory. I had always liked the concept but didn't think building a drone was actually feasible. Drones like the DJI Phantom 3 seemed a bit boring—too sluggish and unexciting—which is why speed was a key factor for me.

Initially I bought a super cheap drone on Aliexpress, those 'E99' for a few bucks. Crashed it the same day and recycled the pieces for future projects.

## Parts List

The majority of the pieces I bought for this project were from Aliexpress. The list below shows most of the components used:

| Part | Model |
|---|---|
| Frame | PhiSital Mark5 MK5 DC DeadCat |
| Motor | Rcinpower EX2306 Plus 1800kv |
| Battery | CNHL Lipo Battery 4S 1500mah 100C |
| Stack ESC+FC | SpeedyBee F405 V3 50A |
| Camera | Foxeer Razer Nano |
| VTX | Jhemcu VTX20-600 5.8G 40ch |
| Receiver | ELRS MINI Receiver EPW5 2.4G |
| Props | iFlight Nazgul F5 5,1 inches |
| Antenna | 5.8G Lollipop 4 RHCP |
| GPS | M80 Pro |
| Radio | T-Pro v2 ELRS 1000mW |
| Goggles | Eachine EV800D 5.8G 40ch |
| Finder Buzzer | IFlight YR50B_S |
| Smart Smoke Stopper | iFlight XT60 Smart Smoke |
| Antenna Cable adapter | SMA-F to MMCX M90 |

*Parts used in my drone*

The component connections followed the diagrams below (official images of the SpeedyBee FC+ESC stack):

![](assets/projects/project_machv1/diagram.jpg)
![](assets/projects/project_machv1/layout.jpg)

If you want to build your drone based on mine, just follow the shopping list and build your own. I encourage you to do so. Remember, even though the process to build it is 'simple', it requires some experience with solder, since you can damage your Flight Controller. So be careful while doing so.

![ESC](assets/projects/project_machv1/ESC.jpg)

![Drone in construction](assets/projects/project_machv1/FC.jpg)

This frame didn't come with a GPS mount, so I designed and 3D-printed a support for it. The support includes 2 more spaces, one for the battery connector and another for the antenna holder. I will upload the STL and SLDPRT file soon.

![3D mount part in SolidWorks](assets/projects/project_machv1/gif_sldprt.mp4 "gif")

## Flight Test

Since I'm using an analog video transmitter (VTX), the image is not as crisp as with a digital VTX, but it fits my budget and my taste this way. This video shows a flight test I did after the drone was assembled. Also, this VTX doesn't have the pin for SmartAudio, so the video has no audio.

![Flight Test](assets/projects/project_machv1/test_flight.mp4)

If you pay attention to the bottom left of the screen, that information was a little off, both the direction and the altitude. I have adjusted that since the last flight.

## Results

I got some issues with the drone's receiver, the antenna plug broke and I had to use an alternative receiver, but the quality isn't that great. As for the results of this project, the drone's top speed reached so far was around 115 km/h (~71.5 mph) and distance around 1km. The two main components causing problems are the VTX and the receiver. There's some kind of interference making me lose connection over and over that I haven't figured out yet. Soon I'll buy better versions of these two components.

I used BetaFlight to set most of the drone's config. Much has been done, much still needs to be fine-tuned. Next steps I'd say to add automation, like waypoints, via ArduPilot or QGroundControl.

![Assembling process](assets/projects/project_machv1/gif_assembling_drone.mp4 "gif")
