---
title: Benchmark of FPGA/CGRA Placement Algorithms
year: 2026
summary: Benchmarking SA, YOTO and YOTT algorithm for FPGA Placement
tags: [FPGA, CGRA, Placement, SA, YOTO/YOTT, VTR, VPR, Python]
github: https://github.com/Danntav/INF610-DataStructures-Algorithms
cover: assets/projects/project_YOTT/cover.png
---

## Context

Final project of Master's course INF610 - Algorithms and Data Structures.

The project is based on the FPGA (or CGRA) Placement problem: mapping specific PEs (Processing Elements) into physical locations on the silicon chip and interconnecting them. Connected operations far apart means longer wires that lead to slower, more power-hungey and harder to route. Since this project has to be executable, and demonstrating this step on a real FPGA could take hours/days, I decided to make it simulated within Google Colab.

So the idea is to take a data-flow graph (DFG), a DAG, and insert each node of it into a cell of the smallest square grid that fits it. Then measure (primarily) the total wirelength, which is the sum of the Manhattan distances of all edges. Lower is better and the ideal is 1.

## Algorithms
I've benchmarked this approach between 3 different algorithms
- **YOTO** (You Only Traverse Once): walks the graph once in a zig-zag order and puts each node next to its parent. If there's no free neighbor, a BFS finds the closest free cell. Super fast.
- **YOTT** (You Only Traverse Twice): same idea, but a first pass leaves "notes" wherever the graph reconverges, so the second pass knows which nodes should stay close.
- **SA** (Simulated Annealing): the already used approach bt VPR. It is a probabilistc heuristic: it starts with a random placement and keeps swaping nodes.

YOTO and YOTT come from my advisor's research group. If you want to learn more in depth:

- https://sol.sbc.org.br/index.php/ctd/article/download/20791/20617/
- https://dl.acm.org/doi/fullHtml/10.1145/3477038

Here's each one placing the same 36-node graph (the optimal wirelength is 43):

![YOTO Placement. WL=69](assets/projects/project_YOTT/YOTO_placement.gif "gif")
![YOTT Placement. WL=60](assets/projects/project_YOTT/YOTT_placement.gif "gif")
![Simulated Annealing Placement. WL=54](assets/projects/project_YOTT/SA_placement.gif "gif")


## Datasets

- **23 real DFGs** from LESC/UFV (11 to 357 nodes)
- **Synthetic DAGs** from 64 up to 4096 nodes, to stress scalability
- **Graphs with a known optimum**: built so every edge can have length 1, so I know exactly how far each algorithm lands from the best answer


## What I found

**ALL the results are in my github repo. Check the link down bellow.**
This is a summary of the benchmark:

**1. Who wins on real graphs?** SA had the best quality, but YOTT ×100 (best of 100 runs) was right behind it (1.31 vs 1.28 over the lower bound) and about 6× faster.

**2. How far from the optimum?** On tiny graphs YOTT ×100 wins and even hits the exact optimum sometimes. From 64 nodes on, SA takes the lead and the gap keeps growing.
![Distance from the optimal](assets/projects/project_YOTT/E2_gap_otimo.png)

**3. Was SA just using more time?** No. With the same time budget, SA still won on all 4 test graphs. Rerunning YOTO/YOTT thousands of times doesn't help because they keep making the same kind of mistake.

**4. How does it scale?** All three grow close to linearly (slopes around 1.2–1.3 on a log-log plot), far from the quadratic worst case. SA just has a much bigger constant.

**5. Memory?** Linear for all of them, and under 1 MB even at 2048 nodes.


## TL;DR

Short on time or small graph? **YOTT ×100**.
Want the best placement on a big graph? **SA**.
