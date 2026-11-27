---
title: Proxmox Server
year: 2026
summary: Local Server using Proxmox for Virtualization & Containerization and many services. Implemented VPNs, VLANs, services stacks and local apps.
tags: [Proxmox, VMs, Docker/LXC, IP, Proxy/DNS, Server, VPN, VLAN]
cover: assets/projects/project_server/proxmox.png
---

Something that really bothers me nowadays is the fact that every app, every website, every service, (almost) everything is flooded with ads, subscription-based models, limited-rated products, endless stream of logins, but worst of all is the terrible quality of service we get at the end.

There’s nothing wrong with paying for a service, after all, that’s how the world works. The problem is that if we decide to subscribe for everything we need, the monthly bill would be enough to scare anyone. Not to mention that sometimes we need something super specific, only to end up never using it again.

Another point to add to the list is the fact that, nowadays, we don’t truly own anything. Files, photos, music, movies, accounts, and so on, everything lives in the cloud. If those services suddenly go down (or just offline), we lose it all. Of course, it is unlikely, but not impossible. In fact, it has happened a few times.

In short, my main issues with web applications in general are ads and ownership. That’s why I want to have my own applications, set up exactly how I like them and in the most convenient way possible. The solution was a local server. So, I built my own.

## Background

I worked for two years as a Network Engineer Intern in a multinational company side-by-side with CCIE-certified architects planning, design and troubleshooting various network devices and protocols. Although I didn’t pursue this career path, the experience gave me a good understanding and overview on how everything is being connected. And it definitely helped me set my server up, even though A LOT of things went wrong on the way.

## Initial Idea

At first, I was setting up my server the way that it came to my mind. Naturally, that quickly went wrong since I lost track of what I had done. So, I researched the topic, found this diagram, and became interested in the idea of creating something very similar (I no longer have the link to the Reddit post where I got this diagram)

![Diagram example I found on Reddit](assets/projects/project_server/diagramExample.jpg)

Since my budget for building the server was somewhat restricted (and my personal demands were different) I had to modify some of the ideas of the diagram. To be honest, I didn’t plan EVERYTHING beforehand, I had to test what worked best and then build something robust enough to meet my needs. [The diagram of my server is at the end of this post.]

## Hardware

I didn’t use specialized hardware for my server. I had a (not so) old Intel Xeon X99 lying around, so I used it as the main component. The server also features 32GB of DDR4 RAM, a 256GB SSD for the OS; five 1TB HDDs for data storage and an old graphics card just for video output. I plan to get a better GPU in the future if I need to run an AI model, but for now, I’m keeping it as is.

As I mentioned, the initial idea is to keep everything as simple as possible. Later on, I want to use my own router, a L3 switch, NAS, and so on.

| Component | Model |
|---|---|
| Power Supply | 500W |
| Case | Custom |
| Motherboard | Machinist X99 |
| CPU | Intel Xeon E2666 |
| RAM | 2x 16GB Machinist |
| GPU | Old ZOTAC |
| SSD | 256GB ADATA |
| HDDs | 5x 1TB Seagate |

*Server components*

![](assets/projects/project_server/hardware.jpg)
![](assets/projects/project_server/storage.jpg)

## Setup

I adapted a computer case to hold all the HDDs. Initially, I don't need more storage. If I add another HDD, I'll have to add a SATA expansion card since this motherboard only supports 6 SATA connections. Also, I'll need another power supply, the one I'm using is operating at its limit.

<!-- TODO: add the server case photo, e.g.
![Server case](assets/projects/project_server/case.png)
-->
