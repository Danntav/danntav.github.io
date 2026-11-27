const SITE_CONFIG = {

  /* ── PERSONAL INFO ──────────────────────────────────────── */
  name: "Daniel O. Tavares",
  role: "Master Computer Engineering student",
  subrole: "FPGA || Embedded || Firmware || ASM || C",
  bio: `Master Computer Engineering student who likes to do projects.`,

  /* Header background image path. */
  headerImage: "assets/images/general/header-bg.jpg",

  /* ── SOCIAL LINKS (shown in header and Contact tab) ──────── */
  social: [
    { label: "GitHub",   url: "https://github.com/Danntav",                   icon: "github"   },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/daniel-otavares/", icon: "linkedin" },
    { label: "Email",    url: "mailto:danieloftavares@gmail.com",             icon: "email"    },
  ],

  /* Resume PDF path */
  cvFile: "assets/pdfs/cv.pdf",


  /* ── PROJECTS ───────────────────────────────────────────── */
  /*
   * Each project has a "content" field: a list of blocks, in the ORDER
   * you want them to appear. Available block types:
   *
   *   { type: "text",   value: "A paragraph of text." }
   *
   *     Optional text modifiers (mix any of these):
   *       align: "center"   → center the paragraph
   *       align: "justify"  → justify text (even left/right edges, like Word)
   *       bold: true        → bold weight, darker color
   *       size: "large"     → bigger text (great for a title/emphasis line)
   *     e.g. a section title:
   *       { type: "text", value: "Design Overview", bold: true, size: "large" }
   *     e.g. a centered pull-quote:
   *       { type: "text", value: "Built in 3 weeks.", align: "center", bold: true }
   *
   *   { type: "list",   items: ["First point", "Second point"], ordered: false }
   *     Renders as bullet points. Set ordered: true for a numbered list.
   *
   *   { type: "gif",    src: "assets/images/<id>/demo.gif", caption: "Optional caption" }
   *     Also accepts a video file (src ending in .mp4/.webm/.mov) — it will autoplay muted on loop with no controls, 
   *     just like a gif but far smaller in file size. Use this if your gif is a screen recording or demo clip; real animated .gif files work fine too.
   *
   *   { type: "image",  src: "assets/images/<id>/photo.jpg", caption: "Optional caption" }
   *   { type: "images", srcs: ["assets/images/<id>/a.jpg", "assets/images/<id>/b.jpg"] }  // side by side
   *     Note: side-by-side images now keep their original proportions (no more forced square crop). If the two images have very different shapes/aspect ratios,
   *     they may look uneven sitting next to each other — in that case, prefer two separate "image" blocks stacked instead of one "images" block.
   *   { type: "table",  headers: ["Col A", "Col B"], rows: [["a1","b1"], ["a2","b2"]], caption: "Optional caption" }
   *   { type: "code",   lang: "python", value: "print('hi')" }
   *   { type: "gist",   url: "https://gist.github.com/username/gist-id" }
   *   { type: "video",  src: "assets/videos/demo.mp4", caption: "Optional caption" }
   *
   * This same block system also powers the "about.content" field below —
   * so you can mix text, photos, and tables on the About page too.
   *
   * Mix as many blocks as liked, in whatever order tells the story of the project best. coverImage is the large image at the top of the project page (optional),
   * and — if set — also shows as a small static thumbnail on this project's card on the Home page, but only for projects marked feature: true.
   */
  projects: [

    /* ─────────────────────────────────────────────────────
       STARTER PROJECT — example for you to edit/replace.
       Write your first project here, mixing text, images,
       and code however you like. Rename the "id" and title
       once you're done.
    ───────────────────────────────────────────────────── */
    {
      id: "YOTT",
      title: "FPGA P&R Algorithm",
      year: "2026",
      summary: "Implementing YOTO and YOTT algorithm for FPGA PnR",
      tags: ["FPGA", "PnR", "YOTO/YOTT", "VTR", "accelerator", "Python"],
      coverImage: "assets/projects/project_YOTT/cover.png",
      content: [
        { type: "text", value: "Context", bold: true, size: "large" },
        { type: "text", value: "Final project of Master's course INF610 - Algorithms and Data Structs\n The project is based on the FPGA Place and Route problem, which is related to map specifics PE (Process Elements) into the physical location of the silicon chip and interconnect them. Since this project has to be executable and, to demonstrate this step on a real FPGA could take hours/days, I decided to make it simulated within Google Colab.", align: "justify"},
        { type: "text", value: "So the idea is to simulate the placement of components on a 2D grid and measure the total cost of the digraph. I'm going to test this approach between 3 different algorithms: YOTO, YOTT and SA. YOTO means \"You Only Transverse Once\", YOTT \"You Only Transverse Twice\", and SA means \"Simulated Annealing\". YOTO/YOTT were developed by my supervisor and he has a few articles published by this topic, check it out some of them if you want to learn them more in depth:", align: "align"},
        { type: "list", items: [
            "https://sol.sbc.org.br/index.php/ctd/article/download/20791/20617/",
            "https://dl.acm.org/doi/fullHtml/10.1145/3477038",
            ],
        },
        { type: "text", value:"SA (or Simulated Annealing) is a probabilistic heuristic used in different kinds of problem including FPGA PnR " , align: "align"},
    ],},
    
    {
      id: "mr3220",
      title: "Custom OpenWRT Firmware",
      year: "2026",
      summary: "Custom Firmware for TP-Link MR-3220 router. New daemons, procd, services, API, custom GPIO, and making it a HTTP/MQTT and a small-scale gaming server.",
      tags: ["Firmware", "Linux", "C", "daemon", "procd", "Embedded", "Makefile", "SDK", ".ipk"],
      coverImage: "assets/projects/project_mr3220/cover.png",
      content: [
        { type: "text", value: "Hardware Specification", bold: true, size: "large" },
        { type: "text", value: "This router is the TP-Link TL-MR3220 v2, released in 2012. I used it as a platform for developing embedded Linux, daemons, processes, etc. The following table summarizes its specifications.", align: "justify"},
        { type: "table", rows: 
          [["Model","TL-MR3220 v2"],
            ["CPU","Atheros AR9331 400 MHz"],
            ["Flash","4MB (Eon Q32B-104HIP)"],
            ["RAM","32MB (Zentel A3S56D40FTP-G5)"],
            ["WLAN","2.4 GHz  b/g/n"],
            ["WLAN","5.0 GHz  -"],
            ["LAN speed / ports","100M / 4"],
            ["WAN speed / ports","100M / 1"],
            ["USB ports","1"],
            ["Power","9 VDC, 0.85 A"],
            ["Launched year","2012"],
            ["EOL support OpenWRT","2019"]],
          caption: "Server components"},

        { type: "text", value: "Highlight", bold: true, size: "large" },
        { type: "text", value: "First of all, the plan was to install a Linux build specifically designed for this router. I initially used DD-WRT, but I found the community and support to be much weaker compared to OpenWrt, so I switched to the latter. It is important to note that this product has already reached its EOL (End of life)! The last available version was v19.07.10-ar71xx-tiny.bin.", align: "justify"},
        { type: "text", value: "IMPORTANT: I'd like to highlight the following blogs; they were super helpful and served as the foundation for getting my custom firmware working, even though I ended up doing some things my own way.", align: "justify"},
        { type: "list", items: [
            "https://vladikoms.livejournal.com/9059.html",
            "https://www.pcsuggest.com/configuring-extroot-with-openwrt-on-tp-link-mr-3220/"
        ]},

        { type: "text", value: "First steps", bold: true, size: "large" },
        { type: "text", value: "The initial idea was to use extroot to expand the router's internal storage. I used a 32GB SD card to ensure plenty of space for new opkg packages, an HTTP/MQTT server, gaming, etc. 32GB is massive overkill, but it was the only SD card I had on hand.", align: "justify"},
        { type: "text", value: "Standard OpenWrt versions are too large to fit into the hardware's limited 4MB of flash memory. The 'tiny' versions of this firmware often lack the opkg modules for USB and ext4 filesystem support. The ones that supposedly include them have broken download links, as this hardware has already reached its EOL. So, I had to create my own minimal custom build.", align: "justify"},

        { type: "text", value: "Custom Build steps", bold: true, size: "large" },
        { type: "text", value: "NOTE: I had to actually first format the router with the default openwrt-tiny version and only then upgraded with my version. That's the only way I got it to work.", align: "justify"},
        { type: "text", value: "First, download ImageBuilder\nhttps://downloads.openwrt.org/releases/19.07.10/targets/ar71xx/generic/", align: "justify"}, 
        { type: "text", value: "Extract to a known folder", align: "justify"}, 
        { type: "code", lang: "bash", value: "tar -xf openwrt-imagebuilder-19.07.10-ar71xx-generic.Linux-x86_64.tar.xz\ncd openwrt-imagebuilder-19.07.10-ar71xx-generic" }, 
        { type: "text", value: "With the help of the 'pcsuggest' blog, I identified the packages I could safely remove. I removed everything related to LuCI (the web interface) and IPv6, and added the packages required for extroot.", align: "justify"},
        { type: "code", lang: "bash", value: "make -j4 image PROFILE=tl-mr3220-v2 PACKAGES=\"-libiwinfo-lua -liblua -libubus-lua -libuci-lua -lua -luci -luci-app-firewall -luci-base -luci-lib-ip -luci-lib-nixio -luci-mod-admin-full -luci-proto-ipv6 -luci-proto-ppp -luci-theme-bootstrap -uhttpd -uhttpd-mod-ubus kmod-fs-ext4 kmod-usb-storage kmod-scsi-core block-mount kmod-lib-crc32c kmod-crypto-crc32c -ip6tables -kmod-ip6tables -kmod-nf-conntrack6 -kmod-nf-ipt6 -libip6tc -odhcp6c -odhcpd -ppp -ppp-mod-pppoe -kmod-ppp -kmod-pppoe -kmod-pppox -kmod-slhc\"" }, 
        { type: "text", value: "Note: Just a reminder, I didn't use the ‘squashfs factory image’; I had to use the ‘sysupgrade’ one.", align: "justify"},
        { type: "text", value: "SD Card", bold: true, size: "large" },
        { type: "text", value: "The SD card was adapted for USB using the generic adapter that came with my 3D printer and mounted to the router's casing using double-sided gel tape. I kept the original USB port and solder another cable on the bottom pins of it.", align: "justify"},
        { type: "image", src: "assets/projects/project_mr3220/sd_adaptation.jpg", caption: "SD card adaptation"},
        { type: "text", value: "Some people formatted the SD card directly on the router, but I preferred doing it on my PC since it saves flash memory space (and build issues) and in the end works exactly the same way.", align: "justify"},
        { type: "code", lang: "bash", value: "lsblk\nmkfs.ext4 /dev/sdX1" },
        { type: "text", value: "The next steps are described in detail in \"vladikoms-livejournal\" blog. Please visit it for more information of the process.", align: "justify"},
        { type: "text", value: "All credits to Vladikoms blog on the following code", bold: true},
        { type: "text", value: "After formating the flash drive with EXT4 fs, connect it to the router and follow the commands:", align: "justify"},
        { type: "code", lang: "bash-router", value: "//Mount the USB drive\nmount /dev/sda1 /mnt/usb\n\n//Check if its mounted\ndf -h\n\n//Copy the /overlay partition to the flash drive\ncp /overlay/* /mnt/usb -a\n\n//Edit fstab file\nvi /etc/config/fstab\n\n//Edit the 'mount' section adding the following\n  config 'mount'\n  option target /overlay\n  option device /dev/sda1\n  optionfstype ext4\n  option options rw,sync\n  option enabled 1\n  option enabled_fsck o\n\n//Enable autostart of fstab when router reboots\n/etc/init.d/fstab enable\n\n//Restart the router\nreboot\n\n//Check result\ndf -h" },
        { type: "text", value: "After extroot", bold: true, size: "large" },
        { type: "text", value: "Check that the hardware booted correctly and loaded the necessary packages. Also check that the /overlay now is being detected. Everything is done via SSH (terminal or other app, like PuTTY, which I like) since the web GUI has been removed.", align: "justify"},
        { type: "code", lang: "bash", value: "opkg list-installed" },
        { type: "image", src: "assets/projects/project_mr3220/bash_overlay.jpeg", caption: "OpenWrt terminal via SSH"},
        { type: "text", value: "Overlay", bold: true, size: "large" },
        { type: "text", value: "Basically, the overlay is the RW (Read-Write) part of the flash. This diagram shows before and after mounting the overlay on the SD card.", align: "justify"},
        { type: "image", src: "assets/projects/project_mr3220/extroot.png", caption: "Before and after extroot"},
               
        { type: "text", value: "Toolchain & First Package", bold: true, size: "large" },
        { type: "text", value: " I downloaded the OpenWrt SDK matching the installed build, cross-compiled a simple hello.c with -Os (optimize for size because the CPU's cache is small), and ran it on the router over SSH. Then packaged it properly as a .ipk using OpenWrt's own package build system (Makefile under package/ and using the standard BuildPackage macros) instead of assembling one by hand. Also added optional postinst/prerm hooks just to see the full install/remove lifecycle.", align: "justify"},
        { type: "code", lang: "makefile", value: "include $(TOPDIR)/rules.mk\n\nPKG_NAME:=hello-router\nPKG_VERSION:=1.0.0\nPKG_RELEASE:=1\n\nSOURCE_DIR:=$(CURDIR)/src\n\ninclude $(INCLUDE_DIR)/package.mk\n\n...\n\ndefine Package/hello-router/install\n\t$(INSTALL_DIR) $(1)/usr/bin\n\t$(INSTALL_BIN) $(PKG_BUILD_DIR)/hello-router $(1)/usr/bin\nendef\n\ndefine Package/hello-router/postinst\ndefine Package/hello-router/prerm\n\n$eval $(call BuildPackage,hello-router))"},
        { type: "text", value: "Note: Just partially showing Makefile above! Check the GitHub repo for the full code.", align: "center"},
      ],
    },

    {
      id: "server",
      title: "Proxmox Server",
      year: "2026",
      summary: "Local Server using Proxmox for Virtualization & Containerization and many services. Implemented VPNs, VLANs, services stacks and local apps.",
      tags: ["Proxmox", "Virtualization/VMs", "Containers/LXC", "IP", "Proxy/DNS", "Server", "VPN", "VLAN"],
      coverImage: "assets/projects/project_server/proxmox.png",
      content: [
        { type: "text", value: "Something that really bother me nowadays is the fact that every app, every website, every service, (almost) everything is flooded with ads, subscription-based models, limited-rated products, endless stream of logins, but worse of all is terrible quality of service we get at the end.\n\nThere’s nothing wrong paying for a service, after all, that’s how the world works. The problem is that if we decide to subscribe for everything we need, the monthly bill would be enough to scare anyone. Not to mention that sometimes we need something super specific, only to end up never using it again.\n\nAnother point to add to the list is the fact that, nowadays, we don’t truly own anything. Files, photos, music, movies, accounts, and so on, everything lives in the cloud. If those services suddenly go down (or just offline), we lose it all. Of course, it is unlikely, but not impossible. In fact, it has happened a few times.\n\nIn short, my main issues with web applications in general are ads and ownership. That’s why I want to have my own applications, set up exactly how I like them and in the most convenient way possible. The solution was a local server. So, I built my own. ", align: "justify"},

        { type: "text", value: "Background", bold: true, size: "large" },
        { type: "text", value: "I worked for two years as a Network Engineer Intern in a multinational company side-by-side with CCIE-certified architectures planning, design and troubleshooting various network devices and protocols. Although I didn’t pursue this career path, the experience gave me a good understand and overview on how everything is being connected. And it definitely helped me set my server up, even though A LOT of things went wrong on the way.", align: "justify"},

        { type: "text", value: "Initial Idea", bold: true, size: "large" },
        { type: "text", value: "At first, I was setting up my server the way that it came to my mind. Naturally, that quickly went wrong since I lost track of what I had done. So, I researched the topic, found this diagram, and became interested in the idea of creating something very similar (I no longer have the link to the Reddit post where I got this diagram)", align: "justify"},
        { type: "image", src: "assets/projects/project_server/diagramExample.png", caption: "Diagram example I found on Reddit" },
        { type: "text", value: "Since my budget for building the server was somewhat restrict (and my personal demands were different) I had to modify some of the ideas of the diagram. To be honest, I didn’t plan EVERYTHING beforehand, I had to test what worked best and then build something robust enough to meet my needs. [The diagram of my server is at the end of this post.]", align: "justify"},

        { type: "text", value: "Hardware", bold: true, size: "large" },
        { type: "text", value: "I didn’t use a specialized hardware for my server. I had laying down an (not so) old Intel Xeon X99, so I used it as the main component. The server also features 32GB of DDR4 RAM, a 256GB SSD for the OS; five 1TB HDD data storage and an old graphics card just for video output. I plan to get a better GPU in the future if I need to run an AI model, but for now, I’m keeping it as is.\n\nAs I mentioned, the initial idea is to keep everything as simple as possible. Later on, I want to use my own router, a L3 switch, NAS, and so on.", align: "justify"},
        { type: "table",  headers: ["Component", "Model"], rows: 
          [["Power Supply","500W"],
            ["Case","Custom"],
            ["Motherboard","Machinist X99"],
            ["CPU","Intel Xeon E2666"],
            ["RAM","2x 16GB Machinist"],
            ["GPU","Old ZOTAC"],
            ["SSD","256GB ADATA"],
            ["HDDs","5x 1TB Seagate"]],
          caption: "Server components"},
        { type: "images", srcs: ["assets/projects/project_server/hardware.png", "assets/projects/project_server/storage.png"]},

        { type: "text", value: "Setup", bold: true, size: "large" },
        { type: "text", value: "I adapted a computer case to hold all the HDDS. Initially, I dont need more storage. If I add another HDD, I'll have to add a SATA expasion card since this motherboard only supports 6 SATA connections. Also, I'll be in need for another power supply, this I'm using is operating in its limit.", align: "justify"},
        { type: "image", src: "assets/projects/project_server/.png", caption: "Server case" },
        { type: "text", value: "", align: "justify"},

      ],
    },

    {
      id: "wetlands",
      title: "Wetlands Automation — IoT Reactor Monitoring",
      year: "2025",
      summary: "Master/Slave IoT system for monitoring wetland reactors over ESP-NOW and ACK-based.",
      tags: ["C", "Firmware", "ESP-NOW", "ESP32", "I2C", "SPI", "IoT", "KiCAD", "SolidWorks"],
      github: "https://github.com/Danntav/wetlands-automation",
      coverImage: "assets/projects/project_wetlands/cover.jpg",
      content: [
        { type: "text", value: "Solo project, built from scratch: hardware, PCB, firmware, and enclosure. The goal was to automate data collection for a wetlands treatment system — 9 reactors, each needing voltage and temperature logged every 5 minutes, without anyone standing there with a notebook.", align: "justify" },

        { type: "text", value: "The Big Picture", bold: true, size: "large" },
        { type: "text", value: "One Master, nine Slaves. Each Slave is a standalone ESP32 sitting on its own reactor, reading a DS18B20 temperature probe and an ADS1115 16-bit ADC for voltage. Every 5 minutes the Master pings each Slave in turn, collects the reading, and writes it to a microSD card as CSV. No Wi-Fi router involved — the whole thing talks over ESP-NOW, Espressif's peer-to-peer radio protocol.", align: "justify" },

        { type: "image", src: "assets/projects/project_wetlands/cover.jpg", caption: "The finished Master unit — 3D-printed enclosure, TFT display, joystick menu, status LEDs" },
        { type: "text", value: "Slave Nodes", bold: true, size: "large" },
        { type: "text", value: "Each of the 9 reactors gets its own Slave: an ESP32-DevKitV1, a waterproof DS18B20 for temperature (±0.5°C, one-wire), and an ADS1115 ADC for voltage — chosen over the ESP32's built-in 12-bit ADC because it gives 16-bit resolution and doesn't drift as much. Three status LEDs give a visual heartbeat in the field.", align: "justify" },
        { type: "image", src: "assets/projects/project_wetlands/slave_schematic.png", caption: "Slave wiring — ESP32, DS18B20, ADS1115, status LEDs (Fritzing)" },

        { type: "text", value: "Master Node", bold: true, size: "large" },
        { type: "text", value: "The Master is the odd one out: a DS1307 RTC for real-time timestamps, a microSD module over SPI for logging, a 1.8\" ST7735 TFT for an on-device menu, and a KY-023 joystick to navigate it. It's the only thing the operator ever touches — the Slaves are meant to be sealed and forgotten.", align: "justify" },
        { type: "image", src: "assets/projects/project_wetlands/master_schematic.png", caption: "Master wiring — ESP32, RTC, SD card, TFT display, joystick (Fritzing)" },

        { type: "text", value: "From breadboard to PCB, I moved the Master onto a proper board in KiCAD to get rid of the nest of jumper wires since it has to survive being handled in the field.", align: "justify" },
        { type: "images", srcs:["assets/projects/project_wetlands/pcb_schematic.png", "assets/projects/project_wetlands/pcb.png"] },
        { type: "text", value: "KiCAD schematic (left) and routed 3D PCB render (right)", align: "center"},

        { type: "text", value: "Enclosure", bold: true, size: "large" },
        { type: "text", value: "Modeled in SolidWorks and printed on an Ender 3 V2 Neo — cutouts for the display, joystick, LEDs, SD card slot, and a coin-cell hatch for the RTC's backup battery.", align: "justify" },
        { type: "gif", src: "assets/projects/project_wetlands/gif_sldprt.mp4", caption: "SolidWorks model of the enclosure" },

        { type: "text", value: "Communication over ESP-NOW", bold: true, size: "large" },
        { type: "text", value: "ESP-NOW skips the whole Wi-Fi handshake — Neither router nor IP addresses, just MAC-to-MAC packets. That matters here because 10 boards joining and dropping off a Wi-Fi network would be a headache. Each Slave's MAC is hardcoded into the Master as a peer, and vice versa.", align: "justify" },

        { type: "text", value: "Data Checks", bold: true, size: "large" },
        { type: "text", value: "A field sensor that lies is worse than one that's offline, so I layered in a few checks:", align: "justify" },
        { type: "list", items: [
            "Every reading is actually the average of 5 samples to smooth out noise;",
            "Slave → Master delivery is confirmed with an ACK; no ACK within 5s triggers a resend up to 3x;",
            "Master flags anything outside 0–80°C or ≤0V as a probable sensor fault, and calls out -127°C specifically (the DS18B20's own \"disconnected\" code);",
            "A green LED tells the operator the system is working properlly;",
            "A blinking yellow LED tells the system is sending/receving packets and it is NOT recommended interfere while this is happening since it can generate artificts and errors in the CSV;",
            "A red LED indicates error in a specif part of the system. On the menu it is possible to see where."
          ] },
        { type: "code", lang: "cpp", value: "for (int i = 1; i <= MAX_RETRIES; i++) {\n  ackReceived = false;\n  esp_now_send(masterMacAddress, (uint8_t *)&myData, sizeof(myData));\n\n  unsigned long start = millis();\n  while (!ackReceived && (millis() - start) < ACK_TIMEOUT_MS) {\n    delay(100);\n  }\n  if (ackReceived) return;  // success, stop retrying\n}" },
        { type: "text", value: "The retry loop from a Slave's sendData() — three attempts, five-second ACK window each." },

        { type: "text", value: "Message Flow, Step by Step", bold: true, size: "large" },
        { type: "text", value: "The report diagram (below) walks through one full request/response cycle between Master and a single Slave — this is the sequence I want redrawn cleaner, with the retry and error branches made explicit:", align: "justify" },
        { type: "list", items: [
            "Master's RTC-driven timer hits the 5-minute mark → Master sends a request packet (command=1) to Slave N;",
            "Slave wakes on the ESP-NOW callback, takes 5 voltage + 5 temperature samples, averages them;",
            "Slave sends back {id, voltage, temperature} to the Master and starts a 5s ACK timer;",
            "Master receives the packet → checks it against valid ranges → buffers it with a timestamp;",
            "Master sends an ACK{id, ok} back to that Slave;",
            "Branch: if the Slave's ACK timer expires with no ACK, it resends the same reading — up to 3 attempts — before giving up and blinking red;",
            "Master repeats the request cycle for Slaves 2 through 9, in order;",
            "After the collection window closes (~20s), Master flushes the whole buffer to the SD card as CSV lines, then re-reads the last line to confirm the write;",
            "In parallel: Master continuously checks for comm timeouts per Slave and lights the alarm LED if any reactor goes silent or reports an out-of-range value."
          ] },
        { type: "image", src: "assets/projects/project_wetlands/diagram.png", caption: "Sequence diagram: Master/Slave request cycle with ACK retry and SD write" },

        { type: "text", value: "Storing data", bold: true, size: "large" },
        { type: "text", value: "Everything lands in one CSV on the SD card, one line per reading: date, time, board ID, voltage, temperature. Plain enough to open straight in Excel or Sheets, no parsing script needed.", align: "justify" },
        { type: "code", lang: "text", value: "Date,Time,BoardID,Voltage,Temperature\n19-07-2025,16:30:00,5,0.3420,25.71" },

        { type: "text", value: "Improvements", bold: true, size: "large" },
        { type: "text", value: "The current version logs locally and that's it — someone still has to walk out, pull the SD card, and bring it back to a computer. The next step is making this solution acessible from home.", align: "justify" },
        { type: "list", items: [
            "LoRa uplink: I want to use an RFM95W module bridging the Master out to the internet;",
            "A small backend server to receive the LoRa data, store it, and serve a simple dashboard for live reactor readings;",
            "Introduce additional cmd=[number] options so the system can request specific readings or perform different operations.",
          ] },
	{ type: "image",  src: "assets/projects/project_wetlands/dashboard.png", caption: "Dashboard example with Grafana" },
        { type: "text", value: "I did the full stack alone — schematic, PCB, firmware, enclosure — and the retry/ACK logic ended up being the part I iterated on most. A single dropped packet used to mean a missing 5-minute slot in the log; now it just costs a couple of seconds and a quiet retry.", align: "justify" },
      ],
    },

    {
      id: "ur10-tcc",
      title: "Robotic Manipulation System Based on Computer Vision",
      year: "2025",
      summary: "Simulated UR10 pick-and-place system: PID/LQR control with an OpenCV vision pipeline for color-based object classification.",
      tags: ["Python", "OpenCV", "CoppeliaSim", "PID", "LQR", "Computer Vision", "Robotics"],
      github: "https://github.com/Danntav",
      coverImage: "assets/projects/project_ur10-tcc/cover.png",
      content: [
        { type: "text", value: "My undergraduate capstone project (TCC) at college: a simulated UR10 robotic arm that picks up cubes and sorts them by color, using a computer vision pipeline for perception and an optimal controller for motion.", align: "justify" },
        { type: "text", value: "Setup", bold: true, size: "large" },
        { type: "text", value: "Everything runs in Python, connected to CoppeliaSim through its ZMQ remote API. There's some LUA scripts inside Coppelia, but they are just for configuration. The UR10's kinematics were modeled with the Denavit-Hartenberg convention and cross-checked against the simulator's own pose data — errors came out under a millimeter, confirming the model matched reality closely enough to build on.", align: "justify"},
        { type: "image", src: "assets/projects/project_ur10-tcc/ur10-description.png", caption: "UR10 kinematic structure and coordinate frames" },

        { type: "text", value: "Choosing a controller: PID vs. LQR", bold: true, size: "large" },
        { type: "text", value: "I implemented both a classic PID (tuned manually per joint group) and an LQR built on a simplified per-joint model, then compared them head-to-head on two tests: a step response and a 3D sinusoidal trajectory.", align: "justify" },
        { type: "images", srcs: ["assets/projects/project_ur10-tcc/graphs.jpg", "assets/projects/project_ur10-tcc/3d-trajectory.png"] },
        { type: "text", value: "Step response (left) and trajectory tracking (right): PID vs. LQR", align: "center" },
        { type: "list", items: [
            "Step response: LQR cut the ITAE index (penalizes lingering error) by about 45% vs. PID",
            "Trajectory tracking: LQR cut ITAE by about 72% and ITSE by about 78%",
            "LQR stayed consistently smoother and more accurate across every metric tested"
          ] },
        { type: "text", value: "Based on those results, the LQR was the clear choice for the final integrated system." },

        { type: "text", value: "Vision pipeline", bold: true, size: "large" },
        { type: "text", value: "An orthogonal (top-down) virtual camera removes perspective distortion, so pixel coordinates map to real-world coordinates with simple math. Each frame is converted to HSV, thresholded by color, cleaned up with morphological filtering, and reduced down to a centroid and orientation per object.", align: "justify"},
        { type: "image", src: "assets/projects/project_ur10-tcc/vision_pipeline.png", caption: "Pipeline: capture → HSV → segmentation → contours → centroid → world coordinates" },
        { type: "code", lang: "python", value: "hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)\nmask = cv2.inRange(hsv, lower, upper)\nmask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)\ncontours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)" },

        { type: "text", value: "Putting it together", bold: true, size: "large" },
        { type: "text", value: "With the LQR controller and vision system combined, the arm detects a randomly placed cube, reads its color and position, and sorts it into the matching bin — red, green, or blue — repeating the cycle fully on its own.", align: "justify"},
        { type: "video", src: "assets/projects/project_ur10-tcc/final_scene.mp4", caption: "Autonomous pick-and-place cycle" },

        { type: "text", value: "Results", bold: true, size: "large" },
        { type: "list", items: [
            "Kinematic model validated against the simulator with sub-millimeter accuracy",
            "LQR outperformed PID on every tracking metric tested",
            "Reliable color detection across varying object positions and orientations",
            "Fully autonomous pick-and-place cycles, no manual intervention needed"
          ] },
        { type: "text", value: "Built entirely with open-source tools, the goal was to keep this kind of vision-guided manipulation approachable for study and further experimentation — not locked behind expensive proprietary hardware. Next up: testing on a real arm, a fuller dynamic model for the LQR, and swapping color-threshold detection for a YOLO-based detector to handle messier, less controlled scenes.", align: "justify"},
      ],
    },

    {
      id: "tagbot",
      title: "Line Follower Robot",
      year: "2025",
      summary: "Improving an education robot used on public school competition.",
      tags: ["C", "ESP32", "Firmware", "PID", "Electronics", "IR Sensors", "Line Follower"],
      github: "https://github.com/MutantHardware/TagBot",
      coverImage: "assets/projects/project_tagbot/KiCAD.jpeg",
      content: [
        { type: "text", value: "Built robotics competitions. The challenge: build the fastest robot that can follow a line in the shortest time.", align: "justify"},
        { type: "text", value: "Background", bold: true, size: "large" },
        { type: "text", value: "This project involved improving an educational robot used in public school competitions in Brazil. It was a specific assignment where I collaborated to make the robot more robust. The goal was to create a robot that could be easily assembled and disassembled by middle and high school students. Consequently, it needed to be sturdy enough to handle all the challenge's tasks—such as overcoming obstacles, maintaining Bluetooth connectivity with a custom mobile app, reacting to stalled wheels or other obstructions, ensuring long battery life, and featuring a chassis capable of withstanding drops and repeated assembly cycles.", align: "justify"},
        { type: "image", src: "assets/projects/project_tagbot/cable_manager.jpg", caption: "Disassembled Robot" },
        { type: "text", value: "Improvements", bold: true, size: "large" },
        { type: "text", value: "The robot didn't need to be ultra-fast; it simply had to complete the course, which was an advantage for us as developers. By the time I joined the project, much of the work was already done: Version 1 was complete, functional, and operational.", align: "justify"},
        { type: "image", src: "assets/projects/project_tagbot/Connections.jpeg", caption: "Connections" },
        { type: "text", value: "However, there was room for improvement: adding an accelerometer and a fallback mechanism, optimizing component layout on the PCB, designing a PCB that was easier to assemble, using more durable boards and connectors suitable for children and teenagers, adding IR sensors, and so on. Since the aim was to keep costs low, the PCB was fabricated manually using copper-clad board and transparency film; as a result, the PCB traces ended up being quite wide—some were 1mm thick, if I recall correctly.", align: "justify"},
        { type: "images", srcs: ["assets/projects/project_tagbot/PCB_preview.jpeg", "assets/projects/project_tagbot/PCB_real.jpg", "assets/projects/project_tagbot/backplate.jpeg", "assets/projects/project_tagbot/KiCAD.jpeg"] },
        { type: "text", value: "Beyond the hardware, I also implemented a significant portion of the new programming logic using Object-Oriented Programming (OOP) in C. The project was continued by other team members, so my involvement was limited to these specific contributions.\n\nThis project got a banner publication:\nhttps://www3.dti.ufv.br/sia/vicosa/2023/trabalhos/18185/arquivo", align: "justify"},
      ],
    },

    {
      id: "machv1",
      title: "MACHv1 - Custom 5-inch FPV Drone Racer",
      year: "2023",
      summary: "Drone built from scratch for High-Speed and (future) ArduPilot",
      tags: ["Drone", "PID", "BetaFlight", "ArduPilot", "QGroundControl"],
      github: "https://github.com/Danntav",
      coverImage: "assets/projects/project_machv1/closeup.jpg",
      content: [
        { type: "text", value: "Nicknamed 'MACHv1', this is a drone built from scratch with the aim of achieving high speeds while also being highly maneuverable.", align: "justify"},
        { type: "text", value: "Build", bold: true, size: "large" },
        { type: "text", value: "'MACHv1' stands for 'Maneuverable Aerial Craft for High-Speed'. Therefore, v1 implies that improvements or a v2 are being considered.", align: "justify"},
        { type: "image", src: "assets/projects/project_machv1/drone_workspace.jpg", caption: "Workspace" },
        { type: "text", value: "The MACHv1 was inspired by a video where I first discovered the world of drones back in 2022. I don't recall exactly which video was, but it featured a guy performing various maneuvers and flying at high speeds inside an abandoned factory. I had always liked the concept but didn't think building a drone was actually feasible. Drones like the DJI Phantom 3 seemed a bit boring—too sluggish and unexciting—which is why speed was a key factor for me.\n\nInitially I bought a super cheap drone on Aliexpress, those 'E99' for a few bucks. Crashed the same day and recycle the pieces for future projects.", align: "justify"},
        { type: "text", value: "Parts List", bold: true, size: "large" },
        { type: "text", value: "The majority of the pieces I bought for this project was from Aliexpress. The list below shows most part of the components used:", align: "justify" },      
        { type: "table",  headers: ["Part", "Model"], rows: 
          [["Frame","PhiSital Mark5 MK5 DC DeadCat"],
            ["Motor","Rcinpower EX2306 Plus 1800kv"],
            ["Battery","CNHL Lipo Battery 4S 1500mah 100C"],
            ["Stack ESC+FC","SpeedyBee F405 V3 50A"],
            ["Camera","Foxeer Razer Nano"],
            ["VTX","Jhemcu VTX20-600 5.8G 40ch"],
            ["Receiver","ELRS MINI Receiver EPW5 2.4G"],
            ["Props","iFlight Nazgul F5 5,1 inches"],
            ["Antenna","5.8G Lollipop 4 RHCP"],
            ["GPS","M80 Pro"],
            ["Radio","T-Pro v2 ELRS 1000mW"],
            ["Googles","Eachine EV800D 5.8G 40ch"],
            ["Finder Buzzer","IFlight YR50B_S"],
            ["Smart Smoke Stopper","iFlight XT60 Smart Smoke"],
            ["Antenna Cable adapter","SMA-F to MMCX M90"]],
          caption: "Parts used in my drone"},
        { type: "text", value: "The component connections followed the diagrams below (official images of the SpeedyBee FC+ESC stack):", align: "justify" },
        { type: "images", srcs: ["assets/projects/project_machv1/diagram.jpg", "assets/projects/project_machv1/layout.jpg"]},
        { type: "text", value: "If you want to build your drone based on mine, just follow the shopping list and build your own. I encourage you to do so. Remember, even though the process to build it is 'simple', it requires some experience with solder, since you can damage your Flight Controller. So be careful while doing so." , align: "justify"},
        { type: "image", src: "assets/projects/project_machv1/ESC.jpg", caption: "ESC" },
        { type: "image", src: "assets/projects/project_machv1/FC.jpg", caption: "Drone in construction" },
        { type: "text", value: "This frame didn't come with a GPS mount, so I designed and 3D-printed a support for it. The support includes 2 more spaces, one for the battery connector and another for the antenna holder. I will upload the STL and SLDPRT file soon." , align: "justify"},
        { type: "gif",    src: "assets/projects/project_machv1/gif_sldprt.mp4", caption: "3D mount part in SolidWorks" },
        { type: "text", value: "Flight Test", bold: true, size: "large" },
        { type: "text", value: "Since I'm using an analog video transmitter (VTX), the image is not so crispy as a digital VTX, but it fits my budget and my taste this way. This video shows a flight test I took after the drone being assembled. Also, this VTX doesn't have the pin for SmartAudio, so the video has no audio." },
        { type: "video", src: "assets/projects/project_machv1/test_flight.mp4", caption: "Flight Test" },
        { type: "text", value: "If you pay attention on the bottom left of the screen, those informations were a little wrong, either the direction and the altitude. I have ajusted that since the last flight.", align: "justify" },
        { type: "text", value: "Results", bold: true, size: "large" },
        { type: "text", value: "I got some issues with the drone's receiver, the antenna plug broke and I had to use an alternative receiver, but the quality isn't that great. As for the results of this project, the drone's top speed reached so far was around 115kmh (~71.5mph) and distance around 1km. The two main components causing problems are the VTX and the receiver. There's some kind of interference making me lose connection over and over that I haven't figured out yet. Soon I'll buy better versions of these two components.\n\nI used BetaFlight to set most of the drone's config. Much has being done, much still needs to be fine-tuned. Next steps Id say to add automation, like waypoints, via ArduPilot or QGroundControl." , align: "justify"},
        { type: "gif",    src: "assets/projects/project_machv1/gif_assembling_drone.mp4", caption: "Assembling process" },
      ],
    },
  ],


  /* ── STANDALONE SNIPPET / GIST ──────────────────────────── */
  /*
   * Shown as a card on the Home page, not tied to any project.
   * Leave url: "" to hide this section.
   */
  snippet: {
    title: "Win 10 / 11 debloat script",
    description: "Created this snippet to automate removing all win10/11 garbage that comes pre-installed. Just have to run it on privillege powershell.",
    url: "https://gist.github.com/Danntav/89c987fa4f38316d2ad1c35134075970",
  },


  /* ── RESUME ─────────────────────────────────────────────── */
  education: [
    {
      period: "2026 — 2028",
      degree: "M.Sc. Computer Science",
      institution: "Federal University of Viçosa",
      description: "FPGA, HLS, Xilinx, Altera",
    },
    {
      period: "2021 — 2026",
      degree: "B.S. Computer Engineering",
      institution: "Viçosa University Center",
      description: "Focus on embedded systems, IoT and Low Level development (Assembly, C).",
    },
    {
      period: "2016 — 2018",
      degree: "Federal High School Diploma",
      institution: "Coluni — Federal University College of Viçosa",
      description: "Brazil's top 1 HighSchool between 2005-2018",
    },
  ],

  experience: [
    {
      period: "2026 — present",
      role: "Member — Research Team",
      company: "FPGA Research Group / UFV",
      description: "Development of embedded projects for academic research.",
    },
    {
      period: "2026 — present",
      role: "Software Engineer",
      company: "RobotichTech",
      description: "Software developer for computer vision solutions.",
    },
    {
      period: "2025 — 2026",
      role: "Embedded System Engineering Intern",
      company: "J2S Solutions",
      description: "Embedded Engineer intern responsible for the entire product pipeline (hardware, firmware, communication, tests)",
    },
    {
      period: "2025",
      role: "Automation Engineer Intern",
      company: "testRigor",
      description: "Automated self-tests for Chrome & Android/iOS apps using TestRigor’s framework.",
    },
    {
      period: "2025",
      role: "Robotics Assistant",
      company: "NERo - UFV's Robotics Specialization Center.",
      description: "Hardware and firmware optimizations for educational robot used in public schools competition.",
    },
    {
      period: "2022 — 2024",
      role: "Network Engineer Intern",
      company: "PadTec S.A",
      description: "Configured, monitored, and validated networking equipment (Cisco, Juniper, Arista, Cumulus).",
    },
  ],

  skills: [
    "FPGA", "HLS", "C", "Firmware", "Python", "Linux", "Git", "SolidWorks","Electronics", "IoT",
  ],

  languages: [
    { lang: "Portuguese", level: "Native" },
    { lang: "English",    level: "Advanced/Professional" },
    { lang: "German",     level: "Basic"},
  ],


  /* ── BOOKS ──────────────────────────────────────────────── */
  /*
   * status: "rec"     → ★ Recommend  (green badge)
   *         "read"    → Already read (gray badge)
   *         "reading" → Reading now  (blue badge)
   *
   * cover: path to the book cover image
   *        (e.g. "assets/images/books/clean-code.jpg").
   *        Leave "" if you don't have the image yet — a placeholder will show instead.
   */
  books: [
    {
      title: "The Pragmatic Programmer",
      author: "Almeida et. al",
      status: "read",
      stars: 3,
      cover: "/assets/books/Prog_Sistemas_Embarcados_Almeida_etal.jpg",
      note: "Introduction to the topic, with glimpses of hard concepts. Many typos either in code and text, so I couldn't really trust in it.",
    },
    {
      title: "Low Level Programming",
      author: "Igor Zhirkov",
      status: "reading",
      stars: 5,
      cover: "/assets/books/Low_level_Zhirkov.jpg",
      note: "",
    },

    {
      title: "Shell Script Profissional",
      author: "Aurelio Marinho Jargas",
      status: "reading",
      stars: 4,
      cover: "/assets/books/Shell_script_Aurelio.jpg",
      note: "",
    },

    {
      title: "Digital Systems - Principles and Applications",
      author: "Ronald J. Tocci, Neal S. Widmer, Gregory L. Moss",
      status: "rec",
      stars: 5,
      cover: "/assets/books/Digital_Systems_Tocci.png",
      note: "THE most important book for understanding the principles of every digital circuit and architecture. My personal favorite.",
    },

    {
      title: "Python Crash Course",
      author: "Eric Matthes",
      status: "read",
      stars: 5,
      cover: "/assets/books/Python_crash_course_Eric.jpg",
      note: "",
    },

    {
      title: "Introduction to Algorithms",
      author: "Thomas Cormen et. al.",
      status: "read",
      stars: 5,
      cover: "/assets/books/Introduction_to_Algorithms_Cormen.png",
      note: "More in depth in advanced topics",
    },

    {
      title: "Introduction to The Design and Analysis of Algorithms",
      author: "Anany Levitin",
      status: "read",
      stars: 5,
      cover: "/assets/books/Analyses_of_Algorithms_levitin.jpg",
      note: "More complete for the introduction of the topic",
    },

    {
      title: "C Programming Language",
      author: "Brian W. Kernighan, Dennis M. Ritchie",
      status: "rec",
      stars: 5,
      cover: "/assets/books/C_Programming_Language_Kernighan.jpg",
      note: "Top 1 must read book for low level programmer.",
    },


  ],


  /* ── ABOUT ──────────────────────────────────────────────── */
  /*
   * Same flexible block system as Projects. Mix text, photos, tables, etc. in any order —
   * e.g. paragraph → photo → paragraph → table → paragraph.
   *
   * Available block types: text, list, image, images, gif, table, code, gist, video.
   */

  about: {
    content: [
      { type: "text", value: "Hello, I'm Daniel, a M.Sc. Computer Science student, from Minas Gerais, Brazil", align: "center" },
      { type: "text", value: "\"Understand the basics, and you can understand the world.\"", align: "center" },
      { type: "image", src: "assets/images/general/profile.jpg", caption: "" },
      { type: "text", value: "Outside of engineering, I really enjoy camping and going in some adventures. Music also fills part of my time. In my spare time during the week, I usually read and study philosophy/theology." },
    ],
    currentlyExploring: [
      "FPGA",
      "Assembly/Low Level",
      "Embedded System",
      "RF & HAM Radio",
      "IoT, Hardware",
    ],
    tableData: [
      { label: "Location",      value: "Minas Gerais, Brazil" },
      { label: "Major",         value: "Computer Engineering" },
      { label: "Master's",      value: "Computer Science" },
      { label: "University",    value: "Federal University of Vicosa" },
    ],
  },

};
