---
title: FPGA P&R Algorithm
year: 2026
status: in progress
summary: Implementing YOTO and YOTT algorithm for FPGA PnR
tags: [FPGA, PnR, YOTO/YOTT, VTR, accelerator, Python]
cover: assets/projects/project_YOTT/cover.png
---

## Context

Final project of Master's course INF610 - Algorithms and Data Structs
The project is based on the FPGA Place and Route problem, which is about mapping specific PEs (Processing Elements) into physical locations on the silicon chip and interconnecting them. Since this project has to be executable and demonstrating this step on a real FPGA could take hours/days, I decided to make it simulated within Google Colab.

So the idea is to simulate the placement of components on a 2D grid and measure the total cost of the digraph. I'm going to test this approach with 3 different algorithms: YOTO, YOTT and SA. YOTO means "You Only Traverse Once", YOTT "You Only Traverse Twice", and SA means "Simulated Annealing". YOTO/YOTT were developed by my supervisor and he has a few articles published on this topic; check some of them out if you want to learn more in depth:

- https://sol.sbc.org.br/index.php/ctd/article/download/20791/20617/
- https://dl.acm.org/doi/fullHtml/10.1145/3477038

SA (or Simulated Annealing) is a probabilistic heuristic used in different kinds of problems, including FPGA PnR.
