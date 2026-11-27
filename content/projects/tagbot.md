---
title: Line Follower Robot
year: 2025
summary: Improving an education robot used on public school competition.
tags: [C, ESP32, Firmware, PID, Electronics, IR Sensors, Line Follower]
github: https://github.com/MutantHardware/TagBot
cover: assets/projects/project_tagbot/KiCAD.jpeg
---

Built for robotics competitions. The challenge: build the fastest robot that can follow a line in the shortest time.

## Background

This project involved improving an educational robot used in public school competitions in Brazil. It was a specific assignment where I collaborated to make the robot more robust. The goal was to create a robot that could be easily assembled and disassembled by middle and high school students. Consequently, it needed to be sturdy enough to handle all the challenge's tasks—such as overcoming obstacles, maintaining Bluetooth connectivity with a custom mobile app, reacting to stalled wheels or other obstructions, ensuring long battery life, and featuring a chassis capable of withstanding drops and repeated assembly cycles.

![Disassembled Robot](assets/projects/project_tagbot/cable_manager.jpg)

## Improvements

The robot didn't need to be ultra-fast; it simply had to complete the course, which was an advantage for us as developers. By the time I joined the project, much of the work was already done: Version 1 was complete, functional, and operational.

![Connections](assets/projects/project_tagbot/Connections.jpeg)

However, there was room for improvement: adding an accelerometer and a fallback mechanism, optimizing component layout on the PCB, designing a PCB that was easier to assemble, using more durable boards and connectors suitable for children and teenagers, adding IR sensors, and so on. Since the aim was to keep costs low, the PCB was fabricated manually using copper-clad board and transparency film; as a result, the PCB traces ended up being quite wide—some were 1mm thick, if I recall correctly.

![](assets/projects/project_tagbot/PCB_preview.jpeg)
![](assets/projects/project_tagbot/PCB_real.jpg)
![](assets/projects/project_tagbot/backplate.jpeg)
![](assets/projects/project_tagbot/KiCAD.jpeg)

Beyond the hardware, I also implemented a significant portion of the new programming logic using Object-Oriented Programming (OOP) in C. The project was continued by other team members, so my involvement was limited to these specific contributions.

This project got a banner publication:
https://www3.dti.ufv.br/sia/vicosa/2023/trabalhos/18185/arquivo
