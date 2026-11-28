---
title: Robotic Manipulation System Based on Computer Vision
year: 2025
summary: "Simulated UR10 pick-and-place system: PID/LQR control with an OpenCV vision pipeline for color-based object classification."
tags: [Python, OpenCV, CoppeliaSim, PID, LQR, Computer Vision, Robotics]
github: https://github.com/Danntav/ur10-vision-manipulation
cover: assets/projects/project_ur10-tcc/cover.jpg
---

My undergraduate capstone project (TCC) at college: a simulated UR10 robotic arm that picks up cubes and sorts them by color, using a computer vision pipeline for perception and an optimal controller for motion.

## Setup

Everything runs in Python, connected to CoppeliaSim through its ZMQ remote API. There are some Lua scripts inside Coppelia, but they are just for configuration. The UR10's kinematics were modeled with the Denavit-Hartenberg convention and cross-checked against the simulator's own pose data — errors came out under a millimeter, confirming the model matched reality closely enough to build on.

![UR10 kinematic structure and coordinate frames](assets/projects/project_ur10-tcc/ur10-description.png)

## Choosing a controller: PID vs. LQR

I implemented both a classic PID (tuned manually per joint group) and an LQR built on a simplified per-joint model, then compared them head-to-head on two tests: a step response and a 3D sinusoidal trajectory.

![](assets/projects/project_ur10-tcc/graphs.jpg)
![](assets/projects/project_ur10-tcc/3d-trajectory.png)

*Step response (left) and trajectory tracking (right): PID vs. LQR*

- Step response: LQR cut the ITAE index (penalizes lingering error) by about 45% vs. PID
- Trajectory tracking: LQR cut ITAE by about 72% and ITSE by about 78%
- LQR stayed consistently smoother and more accurate across every metric tested

Based on those results, the LQR was the clear choice for the final integrated system.

## Vision pipeline

An orthogonal (top-down) virtual camera removes perspective distortion, so pixel coordinates map to real-world coordinates with simple math. Each frame is converted to HSV, thresholded by color, cleaned up with morphological filtering, and reduced down to a centroid and orientation per object.

![Pipeline: capture → HSV → segmentation → contours → centroid → world coordinates](assets/projects/project_ur10-tcc/vision_pipeline.png)

```python
hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
mask = cv2.inRange(hsv, lower, upper)
mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)
contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
```

## Putting it together

With the LQR controller and vision system combined, the arm detects a randomly placed cube, reads its color and position, and sorts it into the matching bin — red, green, or blue — repeating the cycle fully on its own.

![Autonomous pick-and-place cycle](assets/projects/project_ur10-tcc/final_scene.mp4)

## Results

- Kinematic model validated against the simulator with sub-millimeter accuracy
- LQR outperformed PID on every tracking metric tested
- Reliable color detection across varying object positions and orientations
- Fully autonomous pick-and-place cycles, no manual intervention needed

Built entirely with open-source tools, the goal was to keep this kind of vision-guided manipulation approachable for study and further experimentation — not locked behind expensive proprietary hardware. Next up: testing on a real arm, a fuller dynamic model for the LQR, and swapping color-threshold detection for a YOLO-based detector to handle messier, less controlled scenes.
