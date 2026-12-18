/*
 * Everything personal lives here. Edit freely; the page redraws itself from this file.
 */
window.SITE = {
  name: "Ziwen Li",
  github: "Cannoner1",
  updated: "Dec 2026", // shown on the Now box and in the footer

  // Footer and contact. Leave a value empty to hide it.
  links: {
    email: "zwl18053308057@gmail.com",
    linkedin: "",
    x: "",
  },

  // The Visitors page, backed by the visit counter (a Cloudflare Worker; code in ../counter).
  // Leave `endpoint` empty to show made-up sample data instead, with nothing sent anywhere.
  visitors: {
    endpoint: "https://visit-counter.free-llm-status.workers.dev",
  },

  // The sky over the front page shows the weather here right now, from Open-Meteo (free, no key).
  // Each visitor's browser asks for it, sending only these city-level coordinates.
  // Moved? Change this. Remove it to turn the sky off. Preview any sky with ?weather=rain
  // (or drizzle, heavy-rain, snow, heavy-snow, storm, fog, cloudy, overcast, clear-night).
  weather: { place: "Wuhan", lat: 30.59, lon: 114.31 },

  // The Now box on the front page: [label, text]. Refresh it every month or two.
  now: [
    ["Studying", "linux kernel, rust and os"],
    ["Languages", "Java, Rust, Python and C++"],
    ["Open source", "contributing to projects I use"],
    ["Favorite game", "lol, cs2, arknights"],
  ],

  // Festivals and solar terms. On one of these days (in `timeZone`, where I am) the Now box gets a
  // "Today" line, and the little me on the timeline carries `hold`, one of `walker.props` below.
  // Every other day, nothing changes. Preview any day with ?day=2026-12-22.
  // - `sun`: a solar term, by the sun's longitude in degrees (270 = winter solstice). Worked out each
  //   year by the page, so it never needs updating.
  // - `on`: dates, as 'YYYY-MM-DD', or 'MM-DD' for every year. Lunar festivals move from year to year:
  //   add next year's dates each December. (Browsers can reckon the lunar calendar themselves, but
  //   they get it a day wrong when a new moon falls near midnight, as at the Lunar New Year of 2027.)
  // - `more`: a page to link to, if the day has one. With '#/kitchen', the Kitchen page says what day it
  //   is too, and `dish` (written as in `kitchen` below) gets a "Today" tag there.
  occasions: {
    timeZone: "Asia/Shanghai",
    list: [
      {
        name: "Winter Solstice",
        sun: 270,
        hold: "dumpling",
        text: "the longest night of the year, and dumplings for dinner",
      },
      {
        name: "Laba Festival",
        on: ["2027-01-15"],
        hold: "congee",
        text: "a pot of Laba congee, and the countdown to the New Year begins",
      },
      {
        name: "Lunar New Year",
        on: ["2027-02-06"],
        hold: "lantern",
        text: "home, family, and far too much food",
      },
      {
        name: "Lantern Festival",
        on: ["2027-02-20"],
        hold: "tangyuan",
        text: "the first full moon of the year, and a bowl of tangyuan",
      },
      {
        name: "Dragon Boat Festival",
        on: ["2027-06-09"],
        hold: "zongzi",
        text: "zongzi, sticky rice wrapped in bamboo leaves",
      },
      {
        name: "Mid-Autumn Festival",
        on: ["2027-09-15"],
        hold: "mooncake",
        text: "mooncakes, and the fullest moon of the year",
      },
    ],
  },

  // The portrait card at the top of the front page. 95 × 84, "#" = ink, "." = paper.
  avatar: {
    title: "Pet",
    alt: "Pixel-art portrait of my pet, a big fat fish",
    rows: [
      ".................................####..........................................................",
      ".................................####..........................................................",
      "...............................##...##.........................................................",
      "...............................##...##.........................................................",
      "....................................#..........................................................",
      "....................................#..........................................................",
      "........................................##.....................................................",
      "........................................##.....................................................",
      "..............................##..##...#######.................................................",
      "..............................##..##...#######.................................................",
      "..........................###########################..#.......................................",
      "..........................###########################..#.......................................",
      "................#......#################################.......................................",
      "................#......#################################.......................................",
      "...............#....######################################.....................................",
      "...............#....######################################.....................................",
      "..............#.....########################################..#.....#..........................",
      "..............#.....########################################..#.....#..........................",
      "..............#..#.##############......###########.###########.......#.........................",
      "..............#..#.##############......###########.###########.......#.........................",
      "...............#################.#.....##.#####################.....###........................",
      "...............#################.#.....##.#####################.....###........................",
      "............#.###################################################....##........................",
      "............#.###################################################....##........................",
      ".............#####################################################..###........................",
      ".............#####################################################..###........................",
      ".............###############..####################################..####.......................",
      ".............###############..####################################..####.......................",
      "...........##.#############...###############.....#########################....................",
      "...........##.#############...###############.....#########################....................",
      "..........################.....######.#######.......########################...................",
      "..........################.....######.#######.......########################...................",
      "..........###############.......#...............#####.########################.................",
      "..........###############.......#...............#####.########################.................",
      ".........########################................##################..###########...............",
      ".........########################................##################..###########...............",
      ".......###############..##....###.............#######..############.........#######............",
      ".......###############..##....###.............#######..############.........#######............",
      ".....#####..#############..#####.#..................#......############.#.......####...........",
      ".....#####..#############..#####.#..................#......############.#.......####...........",
      "..#####......###########....#.............................#..##############....................",
      "..#####......###########....#.............................#..##############....................",
      ".......#.....#######..####..............................##..################...................",
      ".......#.....#######..####..............................##..################...................",
      "............#############.............................#.#####################..................",
      "............#############.............................#.#####################..................",
      "..........################..........................#########.#############.###................",
      "..........################..........................#########.#############.###................",
      "........############.....####...#######...###........###.....##############...##...............",
      "........############.....####...#######...###........###.....##############...##...............",
      ".....####..###########....##.....#..#########..#.....#.....#################..###..............",
      ".....####..###########....##.....#..#########..#.....#.....#################..###..............",
      "....###...###########...#####...##...##..####..##...####...#####################.............#.",
      "....###...###########...#####...##...##..####..##...####...#####################.............#.",
      "....###..#########.....####....##..............###....###.....##############.###.........######",
      "....###..#########.....####....##..............###....###.....##############.###.........######",
      ".....#############..#####......###.............##.....#######...############..###....#########.",
      ".....#############..#####......###.............##.....#######...############..###....#########.",
      "...########.#..############...#####################..########.########..###.#..##...##########.",
      "...########.#..############...#####################..########.########..###.#..##...##########.",
      ".###.....#....###.###########.......................#########...#..#......##...##############..",
      ".###.....#....###.###########.......................#########...#..#......##...##############..",
      "#.....###........###########..........................########..##..#............##########....",
      "#.....###........###########..........................########..##..#............##########....",
      ".#....##.........###########..........................###########....#.......###########.......",
      ".#....##.........###########..........................###########....#.......###########.......",
      ".......#.........###########.........................########..####.........#....#####.........",
      ".......#.........###########.........................########..####.........#....#####.........",
      "..................##.###.####........................####.#######...##....##...######..........",
      "..................##.###.####........................####.#######...##....##...######..........",
      "....................####.######...................#####.###.####...#......###########..........",
      "....................####.######...................#####.###.####...#......###########..........",
      ".....................#############...........##.#############....####.###..#######.#...........",
      ".....................#############...........##.#############....####.###..#######.#...........",
      "..........................#####.###################.######.....###################.............",
      "..........................#####.###################.######.....###################.............",
      "..................................###############...........###############..##................",
      "..................................###############...........###############..##................",
      "............................##......................###......##..#######..#....................",
      "............................##......................###......##..#######..#....................",
      ".............................#########......##########.........................................",
      ".............................#########......##########.........................................",
      "................................#####.........#####............................................",
      "................................#####.........#####............................................",
        ],
  },

  // The little me who walks the timeline from its start to "now", then over to whatever you point at.
  // Each frame is 12 × 17 and faces right: "#" = ink, "o" = paper, "." = see-through. The frames take
  // turns while walking; the last one is also the standing pose. Remove this to leave the walker out.
  // `eye` is the pixel [across, down] that shuts when it blinks, and when it dozes off at night.
  // `umbrella` goes up when it is raining or snowing at `weather` above: `at` is where its top left sits,
  // counted from the sprite's top left (so above the head is negative). Remove either to go without.
  // `props` are what it carries on the days in `occasions` above, drawn the same way, held in front.
  walker: {
    eye: [6, 8],
    props: {
      dumpling: {
        at: [10, 9],
        rows: ["...###...", "..#o#o#..", ".#o#o#o#.", "#ooooooo#", ".#######."],
      },
      congee: {
        at: [10, 8],
        rows: [
          "..#..#.",
          "...#..#",
          "..#..#.",
          "#######",
          "#ooooo#",
          ".#ooo#.",
          "..###..",
        ],
      },
      lantern: {
        at: [12, 7],
        rows: [
          "...#...",
          ".#####.",
          "#o#o#o#",
          "#o#o#o#",
          ".#####.",
          "...#...",
          "..#.#..",
        ],
      },
      tangyuan: {
        at: [10, 10],
        rows: [
          ".##.##.",
          "#oo#oo#",
          "#######",
          "#ooooo#",
          ".#ooo#.",
          "..###..",
        ],
      },
      zongzi: {
        at: [10, 9],
        rows: [
          "...#...",
          "..#o#..",
          ".#ooo#.",
          "#######",
          "#ooooo#",
          "#######",
        ],
      },
      mooncake: {
        at: [10, 10],
        rows: [
          ".#####.",
          "#o#o#o#",
          "##ooo##",
          "#o###o#",
          "##ooo##",
          ".#####.",
        ],
      },
    },
    umbrella: {
      at: [-2, -5],
      rows: [
        ".......#.......",
        "...#########...",
        ".#############.",
        "###############",
        ".......#.......",
      ],
    },
    frames: [
      [
        "...##.##....",
        "..#oo#oo#...",
        ".#ooooooo#..",
        ".#ooooooo#..",
        "..#ooooo#...",
        "..#######...",
        ".#########..",
        "####oooooo#.",
        "###ooo#ooo#.",
        "###ooooooo#.",
        "####oooo##..",
        "####.###....",
        "###.#####...",
        "##.#######..",
        "#...#####...",
        "....#...#...",
        "...##...##..",
      ],
      [
        "...##.##....",
        "..#oo#oo#...",
        ".#ooooooo#..",
        ".#ooooooo#..",
        "..#ooooo#...",
        "..#######...",
        ".#########..",
        "####oooooo#.",
        "###ooo#ooo#.",
        "###ooooooo#.",
        "####oooo##..",
        "####.###....",
        "###.#####...",
        "##.#######..",
        "#...#####...",
        ".....#.#....",
        ".....##.##..",
      ],
    ],
  },

  // `original` is the Chinese title, shown under the English one.
  reading: [
    {
      title: "Understanding the Linux Kernel",
      original: "深入理解linux内核",
      author: "Daniel P. Bovet & Marco Cesati",
      note: "The kernel is less magic than craft: processes, memory, scheduling, and system calls, layer by layer.",
    },
    {
      title: "Advanced UNIX System Programming",
      original: "unix高级系统编程",
      author: "W. Richard Stevens",
      note: "The system calls under everything: files, processes, signals, and how a program really talks to Unix.",
    },
    {
      title: "Linux Kernel: Complete Analysis",
      original: "linux内核完全剖析",
      author: "Zhao Jiong",
      note: "Reading the source from boot to the first process, line by line.",
    },
    {
      title: "Deep Understanding of Linux Network Programming",
      original: "深入理解linux网络编程",
      author: "",
      note: "From a single socket to the whole TCP/IP stack, seen from inside the kernel.",
    },
    {
      title: "Linux Device Drivers, 3rd Edition",
      original: "linux驱动开发第三版",
      author: "Jonathan Corbet, Alessandro Rubini & Greg Kroah-Hartman",
      note: "Where software meets hardware: modules, interrupts, and the first driver that actually works.",
    },
  ],
};

/*
 * The timeline on the front page, and the Chapters page.
 * - Time runs left to right, from `start` to today.
 * - Each chapter (`limbs`) is a bar from `start` to `end` ('now' keeps it open).
 *   Its leaves are listed under it when you point at the bar (two or more of them; a lone leaf
 *   would only repeat the blurb). A leaf's `year` is shown unless it is the chapter's `span`.
 *   `more` links the chapter to a page.
 * - `page` is how the chapter reads on the Chapters page (newest first):
 *   `label` and `title` form the heading, `when` sits under it, then `text`, then an optional
 *   `list` of [when, text] rows.
 * - Vines are long-running habits. Each is named in one line under the chart, and a habit with a
 *   personal best also gets a dashed line under the axis. They began before `start`, so the lines
 *   run off the left edge.
 * - Marks are personal bests, pinned to a habit line on the day they happened.
 */
window.LIFE = {
  start: "2021-07-01",

  // `span` is the label shown beside the bar and under the lens.
  limbs: [
    {
      key: "university",
      name: "College",
      start: "2021-09-01",
      end: "2025-06-30",
      span: "2021–2025",
      more: "#/work",
      blurb:
        "Four years of college, learning C++, Java, and embedded basics, with plenty of games along the way.",
      page: {
        label: "2021–2025",
        title: "College",
        when: "Sep 2021 – Jun 2025",
        text: "Four years of classes, a lot of code, and a lot of games with friends.",
        list: [
          ["2021–2022", "learning C++ and playing Counter-Strike"],
          ["2022–2024", "playing Valorant and Apex with friends"],
          ["2024–2025", "studying Java and starting with embedded development"],
        ],
      },
      leaves: [
        {
          title: "Learning to code",
          year: "2021–2023",
          text: "C++, Java, and my first STM32 projects.",
        },
        {
          title: "Embedded basics",
          year: "2023–2025",
          text: "Microcontrollers and small hardware projects.",
        },
        {
          title: "Games with friends",
          year: "2021–2025",
          text: "Counter-Strike, Valorant, and Apex.",
        },
      ],
    },
    {
      key: "gaming",
      name: "Gaming",
      start: "2022-07-01",
      end: "2024-12-31",
      span: "2022–2024",
      more: "#/work",
      blurb: "Counter-Strike, Valorant, and Apex, mostly with friends.",
      page: {
        label: "2022–2024",
        title: "Gaming",
        when: "Jul 2022 – Dec 2024",
        text: "Competitive shooters were a big part of college life.",
        list: [
          ["2022", "Counter-Strike with friends"],
          ["2023–2024", "Valorant and Apex"],
        ],
      },
      leaves: [
        {
          title: "Counter-Strike",
          year: "2022",
          text: "Playing CS with friends.",
        },
        {
          title: "Valorant & Apex",
          year: "2023–2024",
          text: "Switching between Valorant and Apex.",
        },
      ],
    },
    {
      key: "embedded",
      name: "Embedded & Linux",
      start: "2025-07-01",
      end: "now",
      span: "Jul 2025 – now",
      more: "#/work",
      blurb:
        "Moving into embedded development, learning Linux and the kernel, and contributing to open source.",
      page: {
        label: "2025–now",
        title: "Embedded & Linux",
        when: "Jul 2025 – now",
        text: "Moving from web development to embedded systems, learning Linux and the kernel, and contributing to open source.",
        list: [
          ["2025", "from web to embedded: LubanCat and ESP32-P4 boards"],
          ["2026", "learning Linux, drivers, and the kernel"],
          ["Now", "contributing to open-source projects"],
        ],
      },
      leaves: [
        {
          title: "From web to embedded",
          year: "2025",
          text: "Started with LubanCat and ESP32-P4 boards.",
        },
        {
          title: "Linux & the kernel",
          year: "2026",
          text: "Learning Linux internals, drivers, and networking.",
        },
        {
          title: "Open source",
          year: "now",
          text: "Contributing to projects I use and learn from.",
        },
      ],
    },
  ],

  vines: [
    {
      label: "programming",
      title: "Programming",
      text: "Writing code in C++, Java, Rust, and Python.",
    },
    {
      label: "embedded",
      title: "Embedded",
      text: "Tinkering with STM32, ESP32-P4, and LubanCat boards.",
    },
    {
      label: "linux",
      title: "Linux",
      text: "Using Linux every day and learning how the kernel works.",
    },
    {
      label: "open-source",
      title: "Open source",
      text: "Contributing to projects I use and learn from.",
    },
    {
      label: "gaming",
      title: "Gaming",
      text: "League of Legends, CS2, and Arknights with friends.",
    },
  ],

  // Personal bests. `vine` is the label of the habit line the mark sits on.
  marks: [],
};
