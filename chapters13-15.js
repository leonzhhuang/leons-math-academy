// ============================================================================
//  Leon's Math Academy — Chapters 13-15: Ratios, Data & Statistics, Logic & Problem Solving
//  Populates WORLDS[12], WORLDS[13], WORLDS[14]
// ============================================================================

// ── World 12: Ratio Ridge ───────────────────────────────────────────────────
WORLDS[12].pool = {

  // ── TUTORIAL (5 topics × 3 = 15 questions) ──────────────────────────────
  tutorial: [

    // --- Topic 1: Understanding ratios (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "A bag has <span class='math'>3</span> red marbles and <span class='math'>5</span> blue marbles. What is the ratio of red to blue marbles?",
      choices: ["3 : 5", "5 : 3", "3 : 8", "8 : 3"],
      answer: "3 : 5",
      hints: [
        "A ratio compares two groups! ⚖️",
        "Put red first, then blue.",
        "3 red and 5 blue = 3 : 5! ✅"
      ],
      explanation: [
        "A ratio says how many of each! ⚖️",
        "Red goes first: 3 red, then 5 blue.",
        "So the ratio is 3 : 5! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "In a class there are <span class='math'>12</span> boys and <span class='math'>8</span> girls. What is the ratio of boys to girls?",
      choices: ["8 : 12", "12 : 8", "12 : 20", "8 : 20"],
      answer: "12 : 8",
      hints: [
        "Order matters! Who goes first? 👀",
        "Boys first, then girls!",
        "12 boys, 8 girls = 12 : 8! ✅"
      ],
      explanation: [
        "It asks boys to girls!",
        "Boys come first: 12. Girls second: 8.",
        "The ratio is 12 : 8! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A recipe uses <span class='math'>2</span> cups of flour for every <span class='math'>3</span> cups of sugar. If you use <span class='math'>6</span> cups of flour, how many cups of sugar do you need?",
      choices: ["4", "9", "8", "12"],
      answer: "9",
      hints: [
        "Flour to sugar = 2 to 3. 🍰",
        "You tripled the flour (2 \u00d7 3 = 6).",
        "Triple the sugar too: 3 \u00d7 3 = 9."
      ],
      explanation: [
        "The ratio of flour to sugar is 2 : 3.",
        "2 to 6 = times 3!",
        "So multiply the sugar by 3 as well: 3 \u00d7 3 = 9 cups of sugar."
      ]
    },

    // --- Topic 2: Writing ratios in different forms (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these is another way to write the ratio <span class='math'>4 : 7</span>?",
      choices: ["4/7", "7/4", "4 + 7", "4 \u00d7 7"],
      answer: "4/7",
      hints: [
        "Ratios can look different but mean the same!",
        "4 : 7 means the same as 4 to 7.",
        "You can also write it as 4/7! ✅"
      ],
      explanation: [
        "There are 3 ways to write a ratio!",
        "4 : 7, or 4/7, or \"4 to 7\" — all the same!",
        "So 4/7 is another way to write 4 : 7! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Write '5 to 9' as a ratio using a colon.",
      choices: ["5 : 9", "9 : 5", "5 + 9", "5/9"],
      answer: "5 : 9",
      hints: [
        "The word \"to\" tells you the order!",
        "5 comes first, 9 comes second!",
        "With a colon: 5 : 9! ✅"
      ],
      explanation: [
        "\"5 to 9\" already shows the order!",
        "Swap \"to\" for a colon!",
        "5 to 9 = 5 : 9! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A fruit basket has <span class='math'>6</span> apples and <span class='math'>10</span> oranges. What is the ratio of apples to total fruit?",
      choices: ["6 : 10", "6 : 16", "10 : 16", "10 : 6"],
      answer: "6 : 16",
      hints: [
        "Add them all up! 🍎 + 🍊",
        "6 + 10 = 16 total fruits!",
        "Apples to total = 6 : 16! ✅"
      ],
      explanation: [
        "Total fruit = 6 + 10 = 16!",
        "We compare apples to ALL fruit!",
        "Apples to total = 6 : 16! ✅"
      ]
    },

    // --- Topic 3: Equivalent ratios (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Which ratio is equivalent to <span class='math'>2 : 3</span>?",
      choices: ["4 : 6", "3 : 4", "4 : 5", "6 : 4"],
      answer: "4 : 6",
      hints: [
        "Times both sides by the same number! ✖️",
        "Try times 2: 2×2 and 3×2.",
        "2 \u00d7 2 = 4 and 3 \u00d7 2 = 6, giving 4 : 6."
      ],
      explanation: [
        "Same times both sides = same ratio!",
        "2 \u00d7 2 = 4 and 3 \u00d7 2 = 6.",
        "So 4 : 6 = 2 : 3! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Are the ratios <span class='math'>3 : 5</span> and <span class='math'>9 : 15</span> equivalent?",
      choices: ["Yes", "No", "Only if simplified", "Cannot tell"],
      answer: "Yes",
      hints: [
        "Can you times both parts of 3:5 to get 9:15?",
        "3 \u00d7 3 = 9 and 5 \u00d7 3 = 15.",
        "Both got times 3! So yes, they match! ✅"
      ],
      explanation: [
        "Times both by 3!",
        "3 \u00d7 3 = 9 and 5 \u00d7 3 = 15.",
        "3:5 becomes 9:15 — same ratio! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Fill in the blank: <span class='math'>5 : 8 = 15 : \\boxed{?}</span>",
      choices: ["18", "20", "24", "30"],
      answer: "24",
      hints: [
        "What times 5 makes 15? 🤔",
        "5 \u00d7 3 = 15, so multiply 8 by the same number.",
        "8 \u00d7 3 = 24."
      ],
      explanation: [
        "We need to find the multiplier: 15 \u00f7 5 = 3.",
        "Multiply the second part by the same number: 8 \u00d7 3 = 24.",
        "So the answer is 24! ✅"
      ]
    },

    // --- Topic 4: Simplifying ratios (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify the ratio <span class='math'>8 : 12</span>.",
      choices: ["2 : 3", "4 : 6", "1 : 2", "3 : 4"],
      answer: "2 : 3",
      hints: [
        "What number fits into both 8 and 12?",
        "4 fits into both! ✅",
        "Divide both by 4: 8 \u00f7 4 = 2 and 12 \u00f7 4 = 3."
      ],
      explanation: [
        "The biggest number that fits both is 4!",
        "Divide both parts: 8 \u00f7 4 = 2 and 12 \u00f7 4 = 3.",
        "Simpler: 2 : 3! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify the ratio <span class='math'>18 : 24</span>.",
      choices: ["3 : 4", "9 : 12", "2 : 3", "6 : 8"],
      answer: "3 : 4",
      hints: [
        "What number fits into both 18 and 24?",
        "6 fits into both! ✅",
        "18 \u00f7 6 = 3 and 24 \u00f7 6 = 4."
      ],
      explanation: [
        "The biggest number that fits both is 6!",
        "Divide both parts: 18 \u00f7 6 = 3 and 24 \u00f7 6 = 4.",
        "Simpler: 3 : 4! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify the ratio <span class='math'>20 : 35</span>.",
      choices: ["4 : 7", "2 : 5", "5 : 7", "4 : 5"],
      answer: "4 : 7",
      hints: [
        "Both end in 0 or 5! Divide by 5! ✋",
        "20 \u00f7 5 = 4 and 35 \u00f7 5 = 7.",
        "Simpler: 4 : 7! ✅"
      ],
      explanation: [
        "Both can be split by 5!",
        "20 \u00f7 5 = 4 and 35 \u00f7 5 = 7.",
        "The simplified ratio is 4 : 7."
      ]
    },

    // --- Topic 5: Unit rates (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A car travels <span class='math'>120</span> miles in <span class='math'>2</span> hours. What is the unit rate in miles per hour?",
      choices: ["50 mph", "60 mph", "80 mph", "120 mph"],
      answer: "60 mph",
      hints: [
        "We want to know: how much for just 1?",
        "Divide miles by hours!",
        "120 \u00f7 2 = 60 miles per hour."
      ],
      explanation: [
        "How far in just 1 hour?",
        "Divide: 120 miles \u00f7 2 hours = 60 miles per hour.",
        "60 miles per hour! 🚗✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A pack of <span class='math'>6</span> notebooks costs <span class='math'>$18</span>. What is the cost per notebook?",
      choices: ["$2", "$3", "$4", "$6"],
      answer: "$3",
      hints: [
        "Divide total cost by how many! 💰",
        "$18 \u00f7 6 = ?",
        "$18 \u00f7 6 = $3."
      ],
      explanation: [
        "How much for just 1 notebook?",
        "Divide: $18 \u00f7 6 notebooks = $3 per notebook.",
        "Each notebook is $3! 💰✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A factory makes <span class='math'>240</span> toys in <span class='math'>8</span> hours. How many toys does it make per hour?",
      choices: ["20", "24", "30", "32"],
      answer: "30",
      hints: [
        "How many toys in just 1 hour?",
        "Divide: toys ÷ hours!",
        "240 \u00f7 8 = 30."
      ],
      explanation: [
        "How many per hour?",
        "240 toys \u00f7 8 hours = 30 toys per hour.",
        "30 toys every hour! 🏭✅"
      ]
    }
  ],

  // ── CHALLENGE (5 topics × 3 = 15 questions) ────────────────────────────
  challenge: [

    // --- Topic 1: Solving proportions / criss-cross multiply (difficulty 2-3) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "Solve for <span class='math'>x</span>: <span class='math'>\\frac{3}{4} = \\frac{x}{20}</span>",
      choices: [],
      answer: "15",
      hints: [
        "Criss-cross! 3 \u00d7 20 = 4 \u00d7 x. \u2702\ufe0f",
        "That gives us 60 = 4x.",
        "60 \u00f7 4 = 15. So x = 15! \u2b50"
      ],
      explanation: [
        "Criss-cross! 3 \u00d7 20 = 60 and 4 \u00d7 x = 4x.",
        "So 60 = 4x.",
        "x = 60 \u00f7 4 = 15! \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Solve for <span class='math'>n</span>: <span class='math'>\\frac{5}{6} = \\frac{n}{30}</span>",
      choices: [],
      answer: "25",
      hints: [
        "Criss-cross! 5 \u00d7 30 = 6 \u00d7 n. \u2702\ufe0f",
        "That\u2019s 150 = 6n.",
        "150 \u00f7 6 = 25. So n = 25! \u2b50"
      ],
      explanation: [
        "Criss-cross! 5 \u00d7 30 = 150.",
        "6 \u00d7 n = 6n, so 150 = 6n.",
        "n = 150 \u00f7 6 = 25! \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "Solve for <span class='math'>y</span>: <span class='math'>\\frac{7}{y} = \\frac{21}{27}</span>",
      choices: [],
      answer: "9",
      hints: [
        "Criss-cross! 7 \u00d7 27 = y \u00d7 21. \u2702\ufe0f",
        "That\u2019s 189 = 21y.",
        "189 \u00f7 21 = 9. So y = 9! \u2b50"
      ],
      explanation: [
        "Criss-cross! 7 \u00d7 27 = 189.",
        "y \u00d7 21 = 21y, so 189 = 21y.",
        "y = 189 \u00f7 21 = 9! \u2b50"
      ]
    },

    // --- Topic 2: Rate problems (speed, price per unit) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Store A sells <span class='math'>3</span> apples for <span class='math'>$1.50</span>. Store B sells <span class='math'>5</span> apples for <span class='math'>$2.00</span>. Which store has the better price per apple?",
      choices: ["Store A", "Store B", "Same price", "Cannot tell"],
      answer: "Store B",
      hints: [
        "How much is ONE apple at each store? \ud83c\udf4e",
        "Store A: $1.50 \u00f7 3 = 50\u00a2. Store B: $2.00 \u00f7 5 = 40\u00a2.",
        "40\u00a2 is less than 50\u00a2. Store B wins! \ud83c\udfc6"
      ],
      explanation: [
        "Store A: $1.50 \u00f7 3 = 50\u00a2 each apple. \ud83c\udf4e",
        "Store B: $2.00 \u00f7 5 = 40\u00a2 each apple. \ud83c\udf4e",
        "Store B is cheaper per apple! \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A cyclist travels <span class='math'>45</span> miles in <span class='math'>3</span> hours. At the same speed, how many miles will the cyclist travel in <span class='math'>5</span> hours?",
      choices: [],
      answer: "75",
      hints: [
        "How far each hour? 45 \u00f7 3 = 15 miles. \ud83d\udeb4",
        "Now times 5 hours: 15 \u00d7 5.",
        "15 \u00d7 5 = 75 miles! \ud83c\udfc1"
      ],
      explanation: [
        "Speed = 45 \u00f7 3 = 15 miles each hour. \ud83d\udeb4",
        "In 5 hours: 15 \u00d7 5 = 75 miles.",
        "The cyclist goes 75 miles! \ud83c\udfc1\u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A printer prints <span class='math'>30</span> pages in <span class='math'>5</span> minutes. How many pages can it print in <span class='math'>12</span> minutes?",
      choices: ["60", "72", "36", "84"],
      answer: "72",
      hints: [
        "How many pages each minute? 30 \u00f7 5 = 6. \ud83d\udda8\ufe0f",
        "Now times 12 minutes: 6 \u00d7 12.",
        "6 \u00d7 12 = 72 pages! \u2b50"
      ],
      explanation: [
        "6 pages every minute! (30 \u00f7 5 = 6) \ud83d\udda8\ufe0f",
        "In 12 minutes: 6 \u00d7 12 = 72 pages.",
        "That\u2019s 72 pages! \u2705"
      ]
    },

    // --- Topic 3: Scale drawings (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "On a map, <span class='math'>1</span> cm represents <span class='math'>5</span> km. If two cities are <span class='math'>4</span> cm apart on the map, what is the real distance?",
      choices: ["9 km", "15 km", "20 km", "25 km"],
      answer: "20 km",
      hints: [
        "1 cm on the map = 5 km for real! \ud83d\uddfa\ufe0f",
        "The cities are 4 cm apart on the map.",
        "4 \u00d7 5 = 20 km apart for real! \u2b50"
      ],
      explanation: [
        "Every 1 cm on the map = 5 km in real life. \ud83d\uddfa\ufe0f",
        "4 cm \u00d7 5 = 20 km.",
        "The two cities are 20 km apart! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A scale drawing uses the ratio <span class='math'>1 : 50</span>. If a wall is <span class='math'>6</span> cm in the drawing, how long is the real wall in centimeters?",
      choices: [],
      answer: "300",
      hints: [
        "1 : 50 means 1 cm in the picture = 50 cm for real! \ud83d\udccf",
        "The wall is 6 cm in the picture.",
        "6 \u00d7 50 = 300 cm for real! \u2b50"
      ],
      explanation: [
        "Each 1 cm in the drawing = 50 cm in real life. \ud83d\udccf",
        "6 \u00d7 50 = 300 cm.",
        "The real wall is 300 cm long! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A model car is built at a <span class='math'>1 : 24</span> scale. If the real car is <span class='math'>4.8</span> meters long, how long is the model in centimeters?",
      choices: ["20 cm", "24 cm", "12 cm", "48 cm"],
      answer: "20 cm",
      hints: [
        "First, change meters to cm: 4.8 \u00d7 100 = 480 cm. \ud83d\ude97",
        "The model is 24 times smaller.",
        "480 \u00f7 24 = 20 cm! \u2b50"
      ],
      explanation: [
        "4.8 meters = 480 cm. \ud83d\ude97",
        "The model is 24 times smaller: 480 \u00f7 24 = 20 cm.",
        "The toy car is 20 cm long! \u2705"
      ]
    },

    // --- Topic 4: Percent as ratio (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>25\\%</span> as a ratio in simplest form?",
      choices: ["1 : 4", "1 : 3", "25 : 1", "2 : 5"],
      answer: "1 : 4",
      hints: [
        "25% means 25 out of 100. \ud83d\udcaf",
        "Write it as 25 : 100. Can you make it smaller?",
        "25 \u00f7 25 = 1, 100 \u00f7 25 = 4. So it\u2019s 1 : 4! \u2b50"
      ],
      explanation: [
        "25% = 25 out of 100. \ud83d\udcaf",
        "Make it simpler: 25 \u00f7 25 = 1, 100 \u00f7 25 = 4.",
        "25% as a ratio is 1 : 4! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "In a class of <span class='math'>40</span> students, <span class='math'>60\\%</span> are girls. How many girls are there?",
      choices: ["20", "24", "28", "30"],
      answer: "24",
      hints: [
        "60% means 60 out of every 100. \ud83d\udc67",
        "60% of 40 = 0.60 \u00d7 40.",
        "0.60 \u00d7 40 = 24 girls! \u2b50"
      ],
      explanation: [
        "60% means 60 out of 100. \ud83d\udc67",
        "0.60 \u00d7 40 = 24.",
        "There are 24 girls in the class! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A shirt originally costs <span class='math'>$50</span>. It is on sale for <span class='math'>30\\%</span> off. What is the sale price in dollars?",
      choices: [],
      answer: "35",
      hints: [
        "30% off means you save 30 out of every 100. \ud83d\udc55",
        "30% of $50 = 0.30 \u00d7 50 = $15 saved!",
        "$50 \u2212 $15 = $35. That\u2019s the sale price! \u2b50"
      ],
      explanation: [
        "You save 30%: 0.30 \u00d7 $50 = $15 off! \ud83d\udc55",
        "$50 \u2212 $15 = $35.",
        "The shirt costs $35 on sale! \u2705"
      ]
    },

    // --- Topic 5: Word problems with ratios (difficulty 2-3) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "The ratio of cats to dogs at a shelter is <span class='math'>3 : 4</span>. If there are <span class='math'>12</span> cats, how many dogs are there?",
      choices: [],
      answer: "16",
      hints: [
        "3 groups of cats = 12. So 1 group = 12 \u00f7 3 = 4. \ud83d\udc31",
        "Dogs get 4 groups: 4 \u00d7 4.",
        "4 \u00d7 4 = 16 dogs! \ud83d\udc36\u2b50"
      ],
      explanation: [
        "For every 3 cats there are 4 dogs. \ud83d\udc31\ud83d\udc36",
        "3 groups = 12 cats, so 1 group = 4.",
        "Dogs = 4 groups \u00d7 4 = 16 dogs! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A fruit punch recipe mixes orange juice and cranberry juice in the ratio <span class='math'>5 : 2</span>. If you want to make <span class='math'>35</span> cups total, how many cups of cranberry juice do you need?",
      choices: [],
      answer: "10",
      hints: [
        "5 + 2 = 7 parts in all. \ud83e\uddc3",
        "35 cups \u00f7 7 parts = 5 cups per part.",
        "Cranberry = 2 parts = 2 \u00d7 5 = 10 cups! \u2b50"
      ],
      explanation: [
        "5 + 2 = 7 total parts. \ud83e\uddc3",
        "Each part = 35 \u00f7 7 = 5 cups.",
        "Cranberry juice = 2 \u00d7 5 = 10 cups! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "On a field trip, the ratio of students to adults is <span class='math'>8 : 1</span>. If there are <span class='math'>72</span> people in total, how many adults are there?",
      choices: [],
      answer: "8",
      hints: [
        "8 + 1 = 9 parts in all. \ud83d\ude8c",
        "72 people \u00f7 9 parts = 8 per part.",
        "Adults = 1 part = 8 adults! \u2b50"
      ],
      explanation: [
        "8 + 1 = 9 total parts. \ud83d\ude8c",
        "72 \u00f7 9 = 8 people in each part.",
        "Adults = 1 part = 8 adults! \u2705"
      ]
    }
  ],

  // ── BOSS (10 questions, difficulty 2-3) ─────────────────────────────────
  boss: [
    {
      type: "mc",
      difficulty: 2,
      question: "A painter mixes blue and white paint in the ratio <span class='math'>2 : 5</span>. If she uses <span class='math'>8</span> liters of blue paint, how much white paint does she need?",
      choices: ["15 liters", "20 liters", "25 liters", "10 liters"],
      answer: "20 liters",
      hints: [
        "2 parts blue = 8 liters. So 1 part = 4 liters. \ud83c\udfa8",
        "White = 5 parts: 5 \u00d7 4.",
        "5 \u00d7 4 = 20 liters of white! \u2b50"
      ],
      explanation: [
        "2 parts = 8, so 1 part = 4 liters. \ud83c\udfa8",
        "White = 5 parts = 5 \u00d7 4 = 20 liters.",
        "She needs 20 liters of white paint! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Solve for <span class='math'>x</span>: <span class='math'>\\frac{4}{7} = \\frac{x}{35}</span>",
      choices: [],
      answer: "20",
      hints: [
        "Criss-cross! 4 \u00d7 35 = 7 \u00d7 x. \u2702\ufe0f",
        "140 = 7x.",
        "x = 140 \u00f7 7 = 20! \u2b50"
      ],
      explanation: [
        "Criss-cross! 4 \u00d7 35 = 140. \u2702\ufe0f",
        "7x = 140.",
        "x = 20! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A train travels <span class='math'>180</span> km in <span class='math'>3</span> hours. What is its average speed?",
      choices: ["45 km/h", "60 km/h", "90 km/h", "120 km/h"],
      answer: "60 km/h",
      hints: [
        "How far each hour? Distance \u00f7 time! \ud83d\ude82",
        "180 \u00f7 3 = ?",
        "180 \u00f7 3 = 60 km each hour! \u2b50"
      ],
      explanation: [
        "Speed = how far \u00f7 how long. \ud83d\ude82",
        "180 km \u00f7 3 hours = 60 km each hour.",
        "The train goes 60 km/h! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Simplify the ratio <span class='math'>36 : 48</span>.",
      choices: ["3 : 4", "6 : 8", "9 : 12", "4 : 3"],
      answer: "3 : 4",
      hints: [
        "Can you split both numbers by the same thing? \ud83e\udde9",
        "Both 36 and 48 can be split by 12!",
        "36 \u00f7 12 = 3 and 48 \u00f7 12 = 4. It\u2019s 3 : 4! \u2b50"
      ],
      explanation: [
        "Find the biggest number that goes into both: 12! \ud83e\udde9",
        "36 \u00f7 12 = 3, 48 \u00f7 12 = 4.",
        "The simplest ratio is 3 : 4! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "On a map, <span class='math'>2</span> cm represents <span class='math'>15</span> km. Two towns are <span class='math'>7</span> cm apart on the map. What is the real distance in km?",
      choices: [],
      answer: "52.5",
      hints: [
        "How many km per cm? 15 \u00f7 2 = 7.5 km. \ud83d\uddfa\ufe0f",
        "The towns are 7 cm apart: 7 \u00d7 7.5.",
        "7 \u00d7 7.5 = 52.5 km! \u2b50"
      ],
      explanation: [
        "2 cm = 15 km, so 1 cm = 7.5 km. \ud83d\uddfa\ufe0f",
        "7 cm \u00d7 7.5 = 52.5 km.",
        "The towns are 52.5 km apart! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A bag contains red and green marbles in the ratio <span class='math'>3 : 2</span>. If there are <span class='math'>30</span> marbles total, how many are red?",
      choices: ["12", "15", "18", "20"],
      answer: "18",
      hints: [
        "3 + 2 = 5 parts in all. \ud83d\udd34\ud83d\udfe2",
        "30 \u00f7 5 = 6 marbles per part.",
        "Red = 3 parts = 3 \u00d7 6 = 18! \u2b50"
      ],
      explanation: [
        "3 + 2 = 5 total parts. \ud83d\udd34\ud83d\udfe2",
        "30 \u00f7 5 = 6 marbles each part.",
        "Red = 3 \u00d7 6 = 18 marbles! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A store sells <span class='math'>4</span> pencils for <span class='math'>$1.40</span>. How much do <span class='math'>10</span> pencils cost in dollars?",
      choices: [],
      answer: "3.50",
      hints: [
        "How much is ONE pencil? $1.40 \u00f7 4 = $0.35. \u270f\ufe0f",
        "Now times 10: $0.35 \u00d7 10.",
        "$0.35 \u00d7 10 = $3.50! \u2b50"
      ],
      explanation: [
        "Each pencil = $1.40 \u00f7 4 = $0.35. \u270f\ufe0f",
        "10 pencils = $0.35 \u00d7 10 = $3.50.",
        "10 pencils cost $3.50! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A class has <span class='math'>18</span> boys and <span class='math'>12</span> girls. What percentage of the class are boys?",
      choices: ["40%", "50%", "60%", "75%"],
      answer: "60%",
      hints: [
        "How many kids total? 18 + 12 = 30. \ud83d\udc66\ud83d\udc67",
        "Boys = 18 out of 30.",
        "18 \u00f7 30 = 0.60 = 60%! \u2b50"
      ],
      explanation: [
        "Total = 18 + 12 = 30 kids. \ud83d\udc66\ud83d\udc67",
        "Boys = 18 out of 30 = 60%.",
        "60% of the class are boys! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "The ratio of fiction to nonfiction books on a shelf is <span class='math'>5 : 3</span>. If there are <span class='math'>15</span> fiction books, how many nonfiction books are there?",
      choices: [],
      answer: "9",
      hints: [
        "5 groups = 15 books. 1 group = 3 books. \ud83d\udcda",
        "Nonfiction = 3 groups.",
        "3 \u00d7 3 = 9 nonfiction books! \u2b50"
      ],
      explanation: [
        "5 groups = 15, so 1 group = 3. \ud83d\udcda",
        "Nonfiction = 3 groups = 3 \u00d7 3 = 9.",
        "There are 9 nonfiction books! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "Solve: <span class='math'>\\frac{9}{x} = \\frac{3}{7}</span>. What is <span class='math'>x</span>?",
      choices: [],
      answer: "21",
      hints: [
        "Criss-cross! 9 \u00d7 7 = x \u00d7 3. \u2702\ufe0f",
        "63 = 3x.",
        "x = 63 \u00f7 3 = 21! \u2b50"
      ],
      explanation: [
        "Criss-cross! 9 \u00d7 7 = 63. \u2702\ufe0f",
        "3x = 63.",
        "x = 21! \u2705"
      ]
    }
  ]
};

// ── World 13: Data Dungeon ──────────────────────────────────────────────────
WORLDS[13].pool = {

  // ── TUTORIAL (5 topics × 3 = 15 questions) ──────────────────────────────
  tutorial: [

    // --- Topic 1: Reading bar graphs (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "A bar graph shows the number of pets students have: Dogs = <span class='math'>8</span>, Cats = <span class='math'>5</span>, Fish = <span class='math'>3</span>, Birds = <span class='math'>2</span>. Which pet is most popular?",
      choices: ["Dogs", "Cats", "Fish", "Birds"],
      answer: "Dogs",
      hints: [
        "Which pet has the BIGGEST number? \ud83d\udc36\ud83d\udc31\ud83d\udc1f\ud83d\udc26",
        "Dogs = 8, Cats = 5, Fish = 3, Birds = 2.",
        "8 is the biggest! Dogs win! \ud83d\udc36\u2b50"
      ],
      explanation: [
        "The tallest bar = the most! \ud83d\udcca",
        "Dogs has 8 \u2014 that\u2019s the most!",
        "Dogs is the most popular pet! \ud83d\udc36\u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A bar graph shows books read by four students: Amy = <span class='math'>6</span>, Ben = <span class='math'>4</span>, Cara = <span class='math'>7</span>, Dan = <span class='math'>3</span>. How many more books did Cara read than Ben?",
      choices: ["1", "2", "3", "4"],
      answer: "3",
      hints: [
        "How many did Cara read? How many did Ben read? \ud83d\udcda",
        "Cara = 7, Ben = 4.",
        "7 take away 4 = 3 more books! \u2b50"
      ],
      explanation: [
        "Cara read 7 books, Ben read 4 books. \ud83d\udcda",
        "7 \u2212 4 = 3.",
        "Cara read 3 more books than Ben! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A bar graph shows fruit sales: Apples = <span class='math'>10</span>, Bananas = <span class='math'>15</span>, Grapes = <span class='math'>5</span>, Oranges = <span class='math'>10</span>. What is the total number of fruits sold?",
      choices: ["30", "35", "40", "45"],
      answer: "40",
      hints: [
        "Put them all together! \ud83c\udf4e\ud83c\udf4c\ud83c\udf47\ud83c\udf4a",
        "10 + 15 + 5 + 10 = ?",
        "25 + 5 + 10 = 40 fruits! \u2b50"
      ],
      explanation: [
        "Add them up: 10 + 15 + 5 + 10. \ud83c\udf4e\ud83c\udf4c\ud83c\udf47\ud83c\udf4a",
        "25 + 5 + 10 = 40.",
        "40 fruits were sold in all! \u2705"
      ]
    },

    // --- Topic 2: Reading pictographs (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "In a pictograph, each \u2b50 stands for <span class='math'>2</span> students. A row shows \u2b50\u2b50\u2b50\u2b50. How many students does this represent?",
      choices: ["4", "6", "8", "10"],
      answer: "8",
      hints: [
        "Count the stars: 1, 2, 3, 4 stars! \u2b50",
        "Each star = 2 kids.",
        "4 \u00d7 2 = 8 kids! \u2b50"
      ],
      explanation: [
        "There are 4 stars in the row. \u2b50\u2b50\u2b50\u2b50",
        "Each star means 2 kids.",
        "4 \u00d7 2 = 8 kids! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "In a pictograph, each \ud83c\udf4e stands for <span class='math'>5</span> apples picked. Monday shows \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e. Tuesday shows \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e. How many more apples were picked on Tuesday?",
      choices: ["2", "5", "10", "15"],
      answer: "10",
      hints: [
        "Monday has 3 apples: 3 \u00d7 5 = 15. \ud83c\udf4e",
        "Tuesday has 5 apples: 5 \u00d7 5 = 25. \ud83c\udf4e",
        "25 \u2212 15 = 10 more on Tuesday! \u2b50"
      ],
      explanation: [
        "Monday: 3 \u00d7 5 = 15 apples. \ud83c\udf4e",
        "Tuesday: 5 \u00d7 5 = 25 apples. \ud83c\udf4e",
        "25 \u2212 15 = 10 more apples on Tuesday! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A pictograph uses \ud83d\udcd6 to represent <span class='math'>3</span> books. If the library row shows <span class='math'>6</span> symbols, how many books are in the library?",
      choices: ["9", "12", "15", "18"],
      answer: "18",
      hints: [
        "Each \ud83d\udcd6 means 3 books!",
        "Count 6 symbols. \ud83d\udcd6\ud83d\udcd6\ud83d\udcd6\ud83d\udcd6\ud83d\udcd6\ud83d\udcd6",
        "6 \u00d7 3 = 18 books! \u2b50"
      ],
      explanation: [
        "Each \ud83d\udcd6 = 3 books.",
        "6 \u00d7 3 = 18.",
        "The library has 18 books! \u2705"
      ]
    },

    // --- Topic 3: Reading line plots (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "A line plot shows X marks above the number line. The marks are: 2 above <span class='math'>3</span>, 4 above <span class='math'>4</span>, 1 above <span class='math'>5</span>, 3 above <span class='math'>6</span>. What value has the most data points?",
      choices: ["3", "4", "5", "6"],
      answer: "4",
      hints: [
        "Count the X\u2019s above each number! \u2716\ufe0f",
        "3 has 2, 4 has 4, 5 has 1, 6 has 3.",
        "4 has the most X\u2019s \u2014 four of them! \u2b50"
      ],
      explanation: [
        "Count X\u2019s: 3\u21922, 4\u21924, 5\u21921, 6\u21923. \u2716\ufe0f",
        "The number 4 has 4 marks \u2014 the most!",
        "4 has the most X\u2019s! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "A line plot records shoe sizes: 1 mark at size <span class='math'>5</span>, 3 marks at size <span class='math'>6</span>, 2 marks at size <span class='math'>7</span>, 1 mark at size <span class='math'>8</span>. How many people were surveyed in total?",
      choices: [],
      answer: "7",
      hints: [
        "Add up ALL the marks! \ud83d\udc5f",
        "1 + 3 + 2 + 1 = ?",
        "That\u2019s 7 people! \u2b50"
      ],
      explanation: [
        "Each mark = one person. \ud83d\udc5f",
        "1 + 3 + 2 + 1 = 7.",
        "7 people were surveyed! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A line plot shows test scores: 2 marks at <span class='math'>80</span>, 5 marks at <span class='math'>85</span>, 3 marks at <span class='math'>90</span>, 1 mark at <span class='math'>95</span>. How many students scored <span class='math'>85</span> or above?",
      choices: ["5", "8", "9", "11"],
      answer: "9",
      hints: [
        "85 or higher means: 85, 90, and 95! \ud83d\udcdd",
        "Count those marks: 5 + 3 + 1.",
        "5 + 3 + 1 = 9 students! \u2b50"
      ],
      explanation: [
        "85 has 5 marks, 90 has 3, 95 has 1. \ud83d\udcdd",
        "5 + 3 + 1 = 9.",
        "9 students scored 85 or above! \u2705"
      ]
    },

    // --- Topic 4: Finding the mean (average) (difficulty 2) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the mean of: <span class='math'>4, 8, 6, 10, 2</span>.",
      choices: [],
      answer: "6",
      hints: [
        "Add them all up! 4 + 8 + 6 + 10 + 2. \ud83e\udde0",
        "That\u2019s 30 total!",
        "Now share equally: 30 \u00f7 5 = 6! \u2b50"
      ],
      explanation: [
        "Add: 4 + 8 + 6 + 10 + 2 = 30. \ud83e\udde0",
        "There are 5 numbers.",
        "Share equally: 30 \u00f7 5 = 6! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "The scores on 4 quizzes are <span class='math'>85, 90, 75, 90</span>. What is the average score?",
      choices: [],
      answer: "85",
      hints: [
        "Add all scores: 85 + 90 + 75 + 90. \ud83d\udcdd",
        "That\u2019s 340 total!",
        "Share equally among 4: 340 \u00f7 4 = 85! \u2b50"
      ],
      explanation: [
        "Total = 85 + 90 + 75 + 90 = 340. \ud83d\udcdd",
        "There are 4 quizzes.",
        "Average = 340 \u00f7 4 = 85! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A student's test scores are <span class='math'>70, 80, 90</span>. What score does the student need on the 4th test to have a mean of <span class='math'>80</span>?",
      choices: [],
      answer: "80",
      hints: [
        "To average 80 on 4 tests, the total needs to be 80 \u00d7 4 = 320. \ud83c\udfaf",
        "So far: 70 + 80 + 90 = 240.",
        "Still need: 320 \u2212 240 = 80! \u2b50"
      ],
      explanation: [
        "Need total: 80 \u00d7 4 = 320. \ud83c\udfaf",
        "Have so far: 70 + 80 + 90 = 240.",
        "Need 320 \u2212 240 = 80 on the 4th test! \u2705"
      ]
    },

    // --- Topic 5: Finding the median (difficulty 2) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the median of: <span class='math'>3, 7, 1, 9, 5</span>.",
      choices: [],
      answer: "5",
      hints: [
        "Line them up smallest to biggest: 1, 3, 5, 7, 9. \ud83d\udcca",
        "The middle one is the median!",
        "The middle number is 5! \u2b50"
      ],
      explanation: [
        "In order: 1, 3, 5, 7, 9. \ud83d\udcca",
        "5 numbers \u2014 the middle (3rd) one wins!",
        "The median is 5! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the median of: <span class='math'>12, 4, 8, 16, 6, 10</span>.",
      choices: [],
      answer: "9",
      hints: [
        "Line up: 4, 6, 8, 10, 12, 16. \ud83d\udcca",
        "6 numbers! The middle is between #3 and #4.",
        "Average of 8 and 10 = (8 + 10) \u00f7 2 = 9! \u2b50"
      ],
      explanation: [
        "In order: 4, 6, 8, 10, 12, 16. \ud83d\udcca",
        "Middle = average of 8 and 10 = 18 \u00f7 2.",
        "The median is 9! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the median of: <span class='math'>20, 15, 30, 25, 10, 35, 5</span>.",
      choices: ["15", "20", "25", "30"],
      answer: "20",
      hints: [
        "Line up: 5, 10, 15, 20, 25, 30, 35. \ud83d\udcca",
        "7 numbers \u2014 the 4th one is in the middle!",
        "The 4th number is 20! \u2b50"
      ],
      explanation: [
        "In order: 5, 10, 15, 20, 25, 30, 35. \ud83d\udcca",
        "The middle value (4th of 7) is 20.",
        "The median is 20! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the median of: <span class='math'>12, 4, 8, 16, 6, 10</span>.",
      choices: [],
      answer: "9",
      hints: [
        "Order the numbers: 4, 6, 8, 10, 12, 16.",
        "With 6 numbers, the median is the average of the 3rd and 4th values.",
        "Average of 8 and 10 = (8 + 10) \u00f7 2 = 9."
      ],
      explanation: [
        "Ordered: 4, 6, 8, 10, 12, 16.",
        "Median = average of 3rd and 4th values = (8 + 10) \u00f7 2.",
        "The median is 9! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the median of: <span class='math'>20, 15, 30, 25, 10, 35, 5</span>.",
      choices: ["15", "20", "25", "30"],
      answer: "20",
      hints: [
        "Order the numbers: 5, 10, 15, 20, 25, 30, 35.",
        "There are 7 numbers, so the median is the 4th one.",
        "The 4th number is 20."
      ],
      explanation: [
        "Ordered: 5, 10, 15, 20, 25, 30, 35.",
        "The middle value (4th of 7) is 20.",
        "The median is 20! ✅"
      ]
    }
  ],

  // ── CHALLENGE (5 topics × 3 = 15 questions) ────────────────────────────
  challenge: [

    // --- Topic 1: Finding the mode (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "What is the mode of: <span class='math'>2, 4, 4, 6, 4, 8, 2</span>?",
      choices: ["2", "4", "6", "8"],
      answer: "4",
      hints: [
        "Which number shows up the MOST? \ud83d\udd0d",
        "Count: 2 shows up 2 times, 4 shows up 3 times!",
        "4 shows up the most! That\u2019s the mode! \u2b50"
      ],
      explanation: [
        "Count each: 2\u21922 times, 4\u21923 times, 6\u21921, 8\u21921. \ud83d\udd0d",
        "4 shows up the most (3 times)!",
        "The mode is 4! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "The ages of children at a party are: <span class='math'>7, 8, 8, 9, 7, 8, 10</span>. What is the mode?",
      choices: ["7", "8", "9", "10"],
      answer: "8",
      hints: [
        "Which age shows up the most? \ud83c\udf82",
        "7 shows up 2 times, 8 shows up 3 times!",
        "8 wins \u2014 it shows up the most! \u2b50"
      ],
      explanation: [
        "7\u21922 times, 8\u21923 times, 9\u21921, 10\u21921. \ud83c\udf82",
        "8 shows up 3 times \u2014 the most!",
        "The mode is 8! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A data set is: <span class='math'>5, 5, 3, 3, 7, 9</span>. How many modes does this set have?",
      choices: ["0", "1", "2", "3"],
      answer: "2",
      hints: [
        "Count each: 5 shows up 2 times, 3 shows up 2 times. \ud83e\udde9",
        "They\u2019re TIED! Both show up the most!",
        "Two numbers tied = 2 modes! \u2b50"
      ],
      explanation: [
        "5 and 3 both show up twice \u2014 a tie! \ud83e\udde9",
        "When two numbers tie for the most, it\u2019s 2 modes!",
        "There are 2 modes: 3 and 5! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "The ages of children at a party are: <span class='math'>7, 8, 8, 9, 7, 8, 10</span>. What is the mode?",
      choices: ["7", "8", "9", "10"],
      answer: "8",
      hints: [
        "Count how often each age appears.",
        "7 appears 2 times, 8 appears 3 times, 9 once, 10 once.",
        "8 appears the most."
      ],
      explanation: [
        "7 \u2192 2 times, 8 \u2192 3 times, 9 \u2192 1 time, 10 \u2192 1 time.",
        "8 occurs most frequently.",
        "The mode is 8! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A data set is: <span class='math'>5, 5, 3, 3, 7, 9</span>. How many modes does this set have?",
      choices: ["0", "1", "2", "3"],
      answer: "2",
      hints: [
        "Count each value: 5 appears twice, 3 appears twice, 7 once, 9 once.",
        "Both 3 and 5 appear the most (2 times each).",
        "When two values tie for the most, there are 2 modes."
      ],
      explanation: [
        "5 appears twice and 3 appears twice; both are tied for the highest frequency.",
        "Two numbers tied for most! That means 2 modes!",
        "There are 2 modes: 3 and 5."
      ]
    },

    // --- Topic 2: Finding the range (difficulty 1-2) ---
    {
      type: "numeric",
      difficulty: 1,
      question: "What is the range of: <span class='math'>14, 8, 22, 5, 17</span>?",
      choices: [],
      answer: "17",
      hints: [
        "Range = biggest take away smallest! \ud83d\udccf",
        "Biggest = 22, smallest = 5.",
        "22 \u2212 5 = 17! \u2b50"
      ],
      explanation: [
        "Find the biggest and smallest! \ud83d\udccf",
        "Biggest = 22, smallest = 5.",
        "Range = 22 \u2212 5 = 17! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "Test scores are: <span class='math'>65, 92, 78, 88, 71</span>. What is the range?",
      choices: [],
      answer: "27",
      hints: [
        "Find the highest and lowest scores! \ud83d\udcdd",
        "Highest = 92, lowest = 65.",
        "92 \u2212 65 = 27! \u2b50"
      ],
      explanation: [
        "Highest = 92, lowest = 65. \ud83d\udcdd",
        "92 \u2212 65 = 27.",
        "The range is 27! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two data sets have the same mean. Set A: <span class='math'>5, 5, 5, 5</span>. Set B: <span class='math'>1, 3, 7, 9</span>. Which set has the larger range?",
      choices: ["Set A", "Set B", "Same range", "Cannot tell"],
      answer: "Set B",
      hints: [
        "Set A: all the same! 5 \u2212 5 = 0. \ud83d\udcca",
        "Set B: 9 \u2212 1 = 8. Much more spread out!",
        "Set B has the bigger range! \u2b50"
      ],
      explanation: [
        "Set A: 5 \u2212 5 = 0. All the same! \ud83d\udcca",
        "Set B: 9 \u2212 1 = 8. Way more spread out!",
        "Set B has a bigger range (8 vs 0)! \u2705"
      ]
    },

    // --- Topic 3: Making predictions from data (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A student scored <span class='math'>80, 85, 82, 88, 85</span> on five tests. Based on this trend, what is the most likely score on the next test?",
      choices: ["Around 70", "Around 85", "Around 95", "Around 50"],
      answer: "Around 85",
      hints: [
        "The scores are all around 80-88. \ud83d\udcdd",
        "Add them: 80+85+82+88+85 = 420. Average = 420 \u00f7 5 = 84.",
        "The next score will probably be around 85! \u2b50"
      ],
      explanation: [
        "Scores stay around the mid-80s. \ud83d\udcdd",
        "Average = 420 \u00f7 5 = 84.",
        "About 85 is the best guess! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A store sold <span class='math'>20</span> umbrellas on Monday, <span class='math'>35</span> on Tuesday, and <span class='math'>50</span> on Wednesday. Rain is forecast for Thursday. Sales will most likely:",
      choices: ["Decrease", "Stay at 50", "Increase", "Drop to zero"],
      answer: "Increase",
      hints: [
        "Sales keep going up: 20, 35, 50! \u2602\ufe0f",
        "And it\u2019s going to rain MORE!",
        "More rain = more umbrellas sold! \u2b50"
      ],
      explanation: [
        "Sales go up each day: 20 \u2192 35 \u2192 50. \u2602\ufe0f",
        "Rain means even more people need umbrellas!",
        "Sales will most likely go up! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Out of <span class='math'>50</span> students surveyed, <span class='math'>30</span> prefer pizza for lunch. If the whole school has <span class='math'>200</span> students, about how many would prefer pizza?",
      choices: ["60", "100", "120", "150"],
      answer: "120",
      hints: [
        "30 out of 50 like pizza = 60%! \ud83c\udf55",
        "Now use 60% for the whole school: 60% of 200.",
        "0.60 \u00d7 200 = 120 kids! \u2b50"
      ],
      explanation: [
        "30 out of 50 = 60% like pizza. \ud83c\udf55",
        "60% of 200 = 0.60 \u00d7 200 = 120.",
        "About 120 kids would like pizza! \u2705"
      ]
    },

    // --- Topic 4: Interpreting circle graphs / pie charts (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A pie chart shows how a student spends 24 hours: Sleep = <span class='math'>8</span> hrs, School = <span class='math'>6</span> hrs, Homework = <span class='math'>3</span> hrs, Free time = <span class='math'>7</span> hrs. What fraction of the day is spent at school?",
      choices: ["1/4", "1/3", "1/6", "1/8"],
      answer: "1/4",
      hints: [
        "How many hours at school out of the whole day? \ud83c\udfeb",
        "6 hours out of 24 total.",
        "6/24 = 1/4 of the day! \u2b50"
      ],
      explanation: [
        "School = 6 hours out of 24. \ud83c\udfeb",
        "6/24 = 1/4.",
        "One quarter of the day is at school! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A pie chart shows favorite sports: Soccer <span class='math'>40\\%</span>, Basketball <span class='math'>25\\%</span>, Baseball <span class='math'>20\\%</span>, Tennis <span class='math'>15\\%</span>. If <span class='math'>60</span> students were surveyed, how many chose Basketball?",
      choices: ["12", "15", "20", "25"],
      answer: "15",
      hints: [
        "Basketball = 25% of the pie! \ud83c\udfc0",
        "25% of 60 kids = 0.25 \u00d7 60.",
        "0.25 \u00d7 60 = 15 kids! \u2b50"
      ],
      explanation: [
        "Basketball = 25% of 60 kids. \ud83c\udfc0",
        "0.25 \u00d7 60 = 15.",
        "15 kids chose Basketball! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A pie chart of a family's budget: Housing <span class='math'>35\\%</span>, Food <span class='math'>25\\%</span>, Transport <span class='math'>15\\%</span>, Savings <span class='math'>10\\%</span>, Other <span class='math'>15\\%</span>. If the total budget is <span class='math'>$4,000</span>, how much more is spent on Housing than Food?",
      choices: ["$200", "$300", "$400", "$500"],
      answer: "$400",
      hints: [
        "Housing = 35% of $4,000. Food = 25% of $4,000. \ud83c\udfe0\ud83c\udf54",
        "Housing = $1,400. Food = $1,000.",
        "$1,400 \u2212 $1,000 = $400 more! \u2b50"
      ],
      explanation: [
        "Housing = 0.35 \u00d7 $4,000 = $1,400. \ud83c\udfe0",
        "Food = 0.25 \u00d7 $4,000 = $1,000. \ud83c\udf54",
        "$1,400 \u2212 $1,000 = $400 more on Housing! \u2705"
      ]
    },

    // --- Topic 5: Word problems with data (difficulty 2-3) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "Five friends measured their heights in cm: <span class='math'>140, 135, 150, 145, 130</span>. What is the mean height?",
      choices: [],
      answer: "140",
      hints: [
        "Add all heights: 140+135+150+145+130. \ud83d\udccf",
        "That\u2019s 700 total!",
        "700 \u00f7 5 friends = 140 cm each! \u2b50"
      ],
      explanation: [
        "Total = 140+135+150+145+130 = 700. \ud83d\udccf",
        "There are 5 friends.",
        "Average height = 700 \u00f7 5 = 140 cm! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Daily high temperatures for a week were: <span class='math'>72, 68, 75, 80, 70, 74, 77</span> \u00b0F. What is the range of temperatures?",
      choices: [],
      answer: "12",
      hints: [
        "Find the hottest and coolest days! \ud83c\udf21\ufe0f",
        "Hottest = 80, coolest = 68.",
        "80 \u2212 68 = 12 degrees! \u2b50"
      ],
      explanation: [
        "Hottest = 80\u00b0F, coolest = 68\u00b0F. \ud83c\udf21\ufe0f",
        "80 \u2212 68 = 12.",
        "The range is 12 degrees! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A class recorded how many minutes they read: <span class='math'>20, 25, 30, 25, 35, 20, 25, 30, 40, 25</span>. Which statement is true?",
      choices: [
        "Mean = 25, Median = 25, Mode = 25",
        "Mean = 27.5, Median = 25, Mode = 25",
        "Mean = 27.5, Median = 27.5, Mode = 25",
        "Mean = 25, Median = 27.5, Mode = 30"
      ],
      answer: "Mean = 27.5, Median = 25, Mode = 25",
      hints: [
        "Add them all: 275 total. 275 \u00f7 10 = 27.5 average! \ud83d\udcda",
        "Line up and find the middle: both middle numbers are 25! \ud83d\udcca",
        "25 shows up 4 times \u2014 the most! Mode = 25! \u2b50"
      ],
      explanation: [
        "Average: 275 \u00f7 10 = 27.5. \ud83d\udcda",
        "Middle number = 25. Mode = 25 (shows up 4 times).",
        "Mean = 27.5, Median = 25, Mode = 25! \u2705"
      ]
    }
  ],

  // ── BOSS (10 questions, difficulty 2-3) ─────────────────────────────────
  boss: [
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the mean of: <span class='math'>15, 22, 18, 25, 20</span>.",
      choices: [],
      answer: "20",
      hints: [
        "Add them up: 15+22+18+25+20 = 100! \ud83e\udde0",
        "That\u2019s 5 numbers.",
        "100 \u00f7 5 = 20! \u2b50"
      ],
      explanation: [
        "Total = 15+22+18+25+20 = 100. \ud83e\udde0",
        "There are 5 numbers.",
        "Average = 100 \u00f7 5 = 20! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the median of: <span class='math'>11, 7, 14, 3, 9</span>.",
      choices: [],
      answer: "9",
      hints: [
        "Line them up: 3, 7, 9, 11, 14. \ud83d\udcca",
        "The middle one (3rd of 5) is 9!",
        "The median is 9! \u2b50"
      ],
      explanation: [
        "In order: 3, 7, 9, 11, 14. \ud83d\udcca",
        "The middle one is 9.",
        "Median = 9! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the mode of: <span class='math'>12, 15, 12, 18, 15, 12, 20</span>?",
      choices: ["12", "15", "18", "20"],
      answer: "12",
      hints: [
        "Which number shows up the most? \ud83d\udd0d",
        "12 shows up 3 times, 15 shows up 2 times.",
        "12 wins! It shows up the most! \u2b50"
      ],
      explanation: [
        "12\u21923 times, 15\u21922 times, 18\u21921, 20\u21921. \ud83d\udd0d",
        "12 shows up 3 times \u2014 the most!",
        "The mode is 12! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "The range of a data set is <span class='math'>18</span>. The minimum value is <span class='math'>7</span>. What is the maximum value?",
      choices: [],
      answer: "25",
      hints: [
        "Range = biggest \u2212 smallest. \ud83d\udccf",
        "18 = biggest \u2212 7.",
        "Biggest = 18 + 7 = 25! \u2b50"
      ],
      explanation: [
        "Range = biggest \u2212 smallest. \ud83d\udccf",
        "18 + 7 = 25.",
        "The biggest number is 25! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A bar graph shows ice cream sales: Vanilla = <span class='math'>30</span>, Chocolate = <span class='math'>45</span>, Strawberry = <span class='math'>25</span>. How many total cones were sold?",
      choices: ["75", "90", "100", "105"],
      answer: "100",
      hints: [
        "Add all the ice cream! \ud83c\udf66",
        "30 + 45 = 75.",
        "75 + 25 = 100 cones! \u2b50"
      ],
      explanation: [
        "Add up: 30 + 45 + 25. \ud83c\udf66",
        "= 100 cones.",
        "100 ice cream cones sold! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "In a pie chart of 200 votes, Action movies got <span class='math'>30\\%</span>, Comedy got <span class='math'>25\\%</span>, Drama got <span class='math'>20\\%</span>, Horror got <span class='math'>15\\%</span>, and Sci-Fi got <span class='math'>10\\%</span>. How many votes did Comedy and Drama get combined?",
      choices: ["80", "90", "100", "110"],
      answer: "90",
      hints: [
        "Comedy + Drama = 25% + 20% = 45%! \ud83c\udfac",
        "45% of 200 = 0.45 \u00d7 200.",
        "0.45 \u00d7 200 = 90 votes! \u2b50"
      ],
      explanation: [
        "Comedy (25%) + Drama (20%) = 45%. \ud83c\udfac",
        "45% of 200 = 90.",
        "They got 90 votes together! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A pictograph uses one symbol = <span class='math'>4</span> items. If a row has <span class='math'>7</span> symbols, how many items does it represent?",
      choices: [],
      answer: "28",
      hints: [
        "Each picture means 4 things! \ud83d\uddbc\ufe0f",
        "7 pictures \u00d7 4 each.",
        "7 \u00d7 4 = 28! \u2b50"
      ],
      explanation: [
        "Each symbol = 4 items. \ud83d\uddbc\ufe0f",
        "7 \u00d7 4 = 28.",
        "28 items in that row! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "The mean of <span class='math'>6</span> numbers is <span class='math'>15</span>. Five of the numbers are <span class='math'>12, 18, 10, 16, 14</span>. What is the sixth number?",
      choices: [],
      answer: "20",
      hints: [
        "If the average is 15 and there are 6 numbers, the total = 15 \u00d7 6 = 90! \ud83e\udde9",
        "Add the 5 we know: 12+18+10+16+14 = 70.",
        "Missing number = 90 \u2212 70 = 20! \u2b50"
      ],
      explanation: [
        "Total must be 15 \u00d7 6 = 90. \ud83e\udde9",
        "We know 5 numbers that add to 70.",
        "The mystery number = 90 \u2212 70 = 20! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Out of <span class='math'>40</span> students surveyed, <span class='math'>10</span> walk to school, <span class='math'>18</span> take the bus, and <span class='math'>12</span> are driven. What percent take the bus?",
      choices: ["25%", "35%", "45%", "50%"],
      answer: "45%",
      hints: [
        "18 out of 40 ride the bus! \ud83d\ude8c",
        "18 \u00f7 40 = 0.45.",
        "0.45 = 45%! \u2b50"
      ],
      explanation: [
        "18 out of 40 take the bus. \ud83d\ude8c",
        "18 \u00f7 40 = 0.45 = 45%.",
        "45% ride the bus! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Data set: <span class='math'>5, 5, 10, 15, 15, 20</span>. Which is true?",
      choices: [
        "The data has no mode",
        "The data has exactly one mode",
        "The data has two modes",
        "The data has three modes"
      ],
      answer: "The data has two modes",
      hints: [
        "Count: 5 shows up 2 times, 15 shows up 2 times! \ud83d\udd0d",
        "They\u2019re tied! Both show up the most!",
        "Two numbers tied = 2 modes! \u2b50"
      ],
      explanation: [
        "5\u21922 times, 10\u21921, 15\u21922 times, 20\u21921. \ud83d\udd0d",
        "5 and 15 are tied for the most!",
        "Two modes: 5 and 15! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the median of: <span class='math'>11, 7, 14, 3, 9</span>.",
      choices: [],
      answer: "9",
      hints: [
        "Order: 3, 7, 9, 11, 14.",
        "The middle value (3rd of 5) is 9.",
        "The median is 9! ✅"
      ],
      explanation: [
        "Ordered: 3, 7, 9, 11, 14.",
        "With 5 values, the median is the 3rd value.",
        "Median = 9."
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the mode of: <span class='math'>12, 15, 12, 18, 15, 12, 20</span>?",
      choices: ["12", "15", "18", "20"],
      answer: "12",
      hints: [
        "Count each: 12 appears 3 times, 15 appears 2 times.",
        "18 and 20 each appear once.",
        "12 appears the most."
      ],
      explanation: [
        "12 \u2192 3 times, 15 \u2192 2 times, 18 \u2192 1 time, 20 \u2192 1 time.",
        "12 has the highest frequency.",
        "The mode is 12! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "The range of a data set is <span class='math'>18</span>. The minimum value is <span class='math'>7</span>. What is the maximum value?",
      choices: [],
      answer: "25",
      hints: [
        "Range = maximum \u2212 minimum.",
        "18 = maximum \u2212 7.",
        "Maximum = 18 + 7 = 25."
      ],
      explanation: [
        "Range = max \u2212 min, so max = range + min.",
        "Max = 18 + 7 = 25.",
        "The maximum value is 25."
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A bar graph shows ice cream sales: Vanilla = <span class='math'>30</span>, Chocolate = <span class='math'>45</span>, Strawberry = <span class='math'>25</span>. How many total cones were sold?",
      choices: ["75", "90", "100", "105"],
      answer: "100",
      hints: [
        "Add all the sales: 30 + 45 + 25.",
        "30 + 45 = 75.",
        "75 + 25 = 100."
      ],
      explanation: [
        "Total = 30 + 45 + 25.",
        "= 100 cones.",
        "100 ice cream cones were sold in total."
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "In a pie chart of 200 votes, Action movies got <span class='math'>30\\%</span>, Comedy got <span class='math'>25\\%</span>, Drama got <span class='math'>20\\%</span>, Horror got <span class='math'>15\\%</span>, and Sci-Fi got <span class='math'>10\\%</span>. How many votes did Comedy and Drama get combined?",
      choices: ["80", "90", "100", "110"],
      answer: "90",
      hints: [
        "Comedy + Drama = 25% + 20% = 45%.",
        "45% of 200 = 0.45 \u00d7 200.",
        "0.45 \u00d7 200 = 90 votes."
      ],
      explanation: [
        "Comedy (25%) + Drama (20%) = 45%.",
        "45% of 200 = 0.45 \u00d7 200 = 90.",
        "Comedy and Drama got 90 votes combined."
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A pictograph uses one symbol = <span class='math'>4</span> items. If a row has <span class='math'>7</span> symbols, how many items does it represent?",
      choices: [],
      answer: "28",
      hints: [
        "Each symbol = 4 items.",
        "7 symbols \u00d7 4 items each.",
        "7 \u00d7 4 = 28."
      ],
      explanation: [
        "Each symbol represents 4 items.",
        "7 \u00d7 4 = 28.",
        "The row represents 28 items."
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "The mean of <span class='math'>6</span> numbers is <span class='math'>15</span>. Five of the numbers are <span class='math'>12, 18, 10, 16, 14</span>. What is the sixth number?",
      choices: [],
      answer: "20",
      hints: [
        "Total sum must be 15 \u00d7 6 = 90.",
        "Sum of the five numbers: 12 + 18 + 10 + 16 + 14 = 70.",
        "Sixth number = 90 \u2212 70 = 20."
      ],
      explanation: [
        "If the mean is 15 and there are 6 numbers, the total = 15 \u00d7 6 = 90.",
        "Sum of the known 5: 12 + 18 + 10 + 16 + 14 = 70.",
        "Missing number = 90 \u2212 70 = 20."
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Out of <span class='math'>40</span> students surveyed, <span class='math'>10</span> walk to school, <span class='math'>18</span> take the bus, and <span class='math'>12</span> are driven. What percent take the bus?",
      choices: ["25%", "35%", "45%", "50%"],
      answer: "45%",
      hints: [
        "Bus riders = 18 out of 40.",
        "18/40 = 9/20 = 0.45.",
        "0.45 = 45%."
      ],
      explanation: [
        "18 out of 40 take the bus.",
        "18 \u00f7 40 = 0.45.",
        "0.45 = 45%."
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Data set: <span class='math'>5, 5, 10, 15, 15, 20</span>. Which is true?",
      choices: [
        "The data has no mode",
        "The data has exactly one mode",
        "The data has two modes",
        "The data has three modes"
      ],
      answer: "The data has two modes",
      hints: [
        "Count: 5 appears 2 times, 10 once, 15 appears 2 times, 20 once.",
        "Both 5 and 15 appear 2 times (the most).",
        "Two values tie for the most, so there are two modes."
      ],
      explanation: [
        "5 \u2192 2 times, 10 \u2192 1 time, 15 \u2192 2 times, 20 \u2192 1 time.",
        "Both 5 and 15 have the highest frequency.",
        "The data set is bimodal with two modes: 5 and 15."
      ]
    }
  ]
};

// ── World 14: Logic Labyrinth ───────────────────────────────────────────────
WORLDS[14].pool = {

  // ── TUTORIAL (5 topics × 3 = 15 questions) ──────────────────────────────
  tutorial: [

    // --- Topic 1: Number patterns (find the next number) (difficulty 1-2) ---
    {
      type: "numeric",
      difficulty: 1,
      question: "What comes next in the pattern? <span class='math'>2, 4, 6, 8, \\boxed{?}</span>",
      choices: [],
      answer: "10",
      hints: [
        "How much does it go up each time? \ud83d\udd22",
        "It goes up by 2 every time!",
        "8 + 2 = 10! \u2b50"
      ],
      explanation: [
        "The pattern adds 2 each time: 2, 4, 6, 8... \ud83d\udd22",
        "8 + 2 = 10.",
        "The next number is 10! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "What comes next? <span class='math'>5, 10, 15, 20, \\boxed{?}</span>",
      choices: [],
      answer: "25",
      hints: [
        "Count by 5s! 5, 10, 15, 20... \u270b",
        "It goes up by 5 each time!",
        "20 + 5 = 25! \u2b50"
      ],
      explanation: [
        "Skip count by 5s: 5, 10, 15, 20... \u270b",
        "20 + 5 = 25.",
        "The next number is 25! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What comes next? <span class='math'>3, 6, 12, 24, \\boxed{?}</span>",
      choices: [],
      answer: "48",
      hints: [
        "Each number DOUBLES! \u00d72\ufe0f",
        "3\u21926\u219212\u219224. Times 2 each time!",
        "24 \u00d7 2 = 48! \u2b50"
      ],
      explanation: [
        "Double it each time: 3\u00d72=6, 6\u00d72=12, 12\u00d72=24. \u00d72\ufe0f",
        "24 \u00d7 2 = 48.",
        "The next number is 48! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "What comes next? <span class='math'>5, 10, 15, 20, \\boxed{?}</span>",
      choices: [],
      answer: "25",
      hints: [
        "Find the common difference.",
        "Each number increases by 5.",
        "20 + 5 = 25."
      ],
      explanation: [
        "The pattern counts by 5s: 5, 10, 15, 20, ...",
        "20 + 5 = 25.",
        "The next number is 25! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What comes next? <span class='math'>3, 6, 12, 24, \\boxed{?}</span>",
      choices: [],
      answer: "48",
      hints: [
        "Look at how each number changes.",
        "Each number is doubled (multiplied by 2).",
        "24 \u00d7 2 = 48."
      ],
      explanation: [
        "The pattern multiplies by 2: 3 \u00d7 2 = 6, 6 \u00d7 2 = 12, 12 \u00d7 2 = 24.",
        "24 \u00d7 2 = 48.",
        "The next number is 48! ✅"
      ]
    },

    // --- Topic 2: Shape patterns (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "What shape comes next? \u25cb \u25a1 \u25b3 \u25cb \u25a1 \u25b3 \u25cb \u25a1 <span class='math'>\\boxed{?}</span>",
      choices: ["\u25cb (circle)", "\u25a1 (square)", "\u25b3 (triangle)", "\u25c7 (diamond)"],
      answer: "\u25b3 (triangle)",
      hints: [
        "Do you see the shapes repeating? \u25cb\u25a1\u25b3",
        "Circle, square, triangle \u2014 over and over!",
        "After square comes... triangle! \u25b3\u2b50"
      ],
      explanation: [
        "It repeats every 3: circle, square, triangle. \u25cb\u25a1\u25b3",
        "\u25cb\u25a1\u25b3 | \u25cb\u25a1\u25b3 | \u25cb\u25a1...",
        "Next is \u25b3 triangle! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "How many sides does the next shape have? The pattern shows shapes with <span class='math'>3, 4, 5, 6, \\boxed{?}</span> sides.",
      choices: ["6", "7", "8", "9"],
      answer: "7",
      hints: [
        "Each shape has one MORE side! \ud83d\udd37",
        "3 sides, 4 sides, 5 sides, 6 sides...",
        "Next is 6 + 1 = 7 sides! \u2b50"
      ],
      explanation: [
        "It goes up by 1 each time: 3, 4, 5, 6... \ud83d\udd37",
        "6 + 1 = 7.",
        "The next shape has 7 sides! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A pattern uses dots: Row 1 has <span class='math'>1</span> dot, Row 2 has <span class='math'>3</span> dots, Row 3 has <span class='math'>5</span> dots, Row 4 has <span class='math'>7</span> dots. How many dots in Row 6?",
      choices: ["9", "11", "13", "15"],
      answer: "11",
      hints: [
        "Each row gets 2 more dots: 1, 3, 5, 7... \u2b24",
        "Row 5 = 7 + 2 = 9 dots.",
        "Row 6 = 9 + 2 = 11 dots! \u2b50"
      ],
      explanation: [
        "Add 2 each row: 1, 3, 5, 7, 9, 11... \u2b24",
        "Row 5 = 9, Row 6 = 11.",
        "Row 6 has 11 dots! \u2705"
      ]
    },

    // --- Topic 3: Input/output tables (function machines) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A function machine takes an input and gives an output:<br>Input: <span class='math'>2 \u2192 7</span>, <span class='math'>3 \u2192 10</span>, <span class='math'>4 \u2192 13</span>. What is the rule?",
      choices: ["Multiply by 3, add 1", "Multiply by 4, subtract 1", "Add 5", "Multiply by 2, add 3"],
      answer: "Multiply by 3, add 1",
      hints: [
        "Try putting 2 in: what gives 7? \ud83e\udd16",
        "2 \u00d7 3 + 1 = 7! Check: 3 \u00d7 3 + 1 = 10! 4 \u00d7 3 + 1 = 13!",
        "The rule is: times 3, then add 1! \u2b50"
      ],
      explanation: [
        "Times 3, add 1: 2\u00d73+1=7\u2713, 3\u00d73+1=10\u2713, 4\u00d73+1=13\u2713. \ud83e\udd16",
        "It works every time!",
        "The rule is: times 3, then add 1! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A function machine follows the rule: <span class='math'>\\text{output} = \\text{input} \\times 2 + 5</span>. If the input is <span class='math'>8</span>, what is the output?",
      choices: [],
      answer: "21",
      hints: [
        "Follow the rule: times 2, then add 5! \ud83e\udd16",
        "8 \u00d7 2 = 16.",
        "16 + 5 = 21! \u2b50"
      ],
      explanation: [
        "Rule: times 2, add 5. \ud83e\udd16",
        "8 \u00d7 2 = 16.",
        "16 + 5 = 21! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "In a function table, when input = <span class='math'>5</span>, output = <span class='math'>20</span>; when input = <span class='math'>7</span>, output = <span class='math'>28</span>; when input = <span class='math'>10</span>, output = <span class='math'>40</span>. What is the output when input = <span class='math'>9</span>?",
      choices: [],
      answer: "36",
      hints: [
        "5 goes in, 20 comes out. 20 \u00f7 5 = 4! \ud83e\udd16",
        "It\u2019s times 4! Check: 7\u00d74=28\u2713, 10\u00d74=40\u2713.",
        "9 \u00d7 4 = 36! \u2b50"
      ],
      explanation: [
        "The machine does times 4! \ud83e\udd16",
        "5\u00d74=20\u2713, 7\u00d74=28\u2713, 10\u00d74=40\u2713.",
        "9 \u00d7 4 = 36! \u2705"
      ]
    },

    // --- Topic 4: True/false logic statements (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "Which statement is true?",
      choices: [
        "All squares are rectangles",
        "All rectangles are squares",
        "No squares are rectangles",
        "All triangles are squares"
      ],
      answer: "All squares are rectangles",
      hints: [
        "A rectangle has 4 square corners. \u25a1",
        "A square ALSO has 4 square corners!",
        "So every square IS a rectangle! \u2b50"
      ],
      explanation: [
        "A rectangle = 4 square corners. A square has that! \u25a1",
        "A square is a special rectangle where all sides match.",
        "All squares are rectangles = TRUE! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Is this statement true or false? 'Every even number is divisible by 2.'",
      choices: ["True", "False", "Sometimes true", "Cannot tell"],
      answer: "True",
      hints: [
        "What makes a number even? \ud83e\udd14",
        "Even means you can split it into 2 equal groups!",
        "That\u2019s what \u201cdivisible by 2\u201d means! So it\u2019s true! \u2b50"
      ],
      explanation: [
        "Even = can be split by 2 perfectly. \ud83e\udd14",
        "That\u2019s exactly what this says!",
        "The statement is true! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Is this statement true or false? 'If a number ends in 0, then it is divisible by both 5 and 10.'",
      choices: ["True", "False", "Only divisible by 5", "Only divisible by 10"],
      answer: "True",
      hints: [
        "Think of numbers ending in 0: 10, 20, 30... \ud83d\udd22",
        "Can you split them by 5? Yes! By 10? Yes!",
        "Numbers ending in 0 work for both 5 and 10! \u2b50"
      ],
      explanation: [
        "10, 20, 30, 40... all end in 0. \ud83d\udd22",
        "They all split evenly by 5 AND by 10!",
        "The statement is true! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Is this statement true or false? 'Every even number is divisible by 2.'",
      choices: ["True", "False", "Sometimes true", "Cannot tell"],
      answer: "True",
      hints: [
        "What does it mean for a number to be even?",
        "A number is even if it can be divided by 2 with no remainder.",
        "This is the very definition of even, so it is always true."
      ],
      explanation: [
        "An even number is defined as a number divisible by 2.",
        "So by definition, every even number is divisible by 2.",
        "The statement is true! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Is this statement true or false? 'If a number ends in 0, then it is divisible by both 5 and 10.'",
      choices: ["True", "False", "Only divisible by 5", "Only divisible by 10"],
      answer: "True",
      hints: [
        "Think of numbers ending in 0: 10, 20, 30, 40, ...",
        "Are they all divisible by 5? Yes. By 10? Yes.",
        "Any number ending in 0 is divisible by both 5 and 10."
      ],
      explanation: [
        "Numbers ending in 0: 10, 20, 30, 40, etc.",
        "All are divisible by 5 (since they end in 0) and by 10.",
        "The statement is true! ✅"
      ]
    },

    // --- Topic 5: Working backwards (difficulty 2) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "A number is doubled, then <span class='math'>3</span> is added, giving <span class='math'>17</span>. What was the original number?",
      choices: [],
      answer: "7",
      hints: [
        "Go backwards! Start with 17. \u23ea",
        "Undo \u201cadd 3\u201d: 17 \u2212 3 = 14.",
        "Undo \u201cdoubled\u201d: 14 \u00f7 2 = 7! \u2b50"
      ],
      explanation: [
        "Start at 17 and go backwards! \u23ea",
        "17 \u2212 3 = 14. Then 14 \u00f7 2 = 7.",
        "The original number was 7! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Tom had some stickers. He gave away <span class='math'>8</span>, then received <span class='math'>5</span>, and now has <span class='math'>12</span>. How many did he start with?",
      choices: [],
      answer: "15",
      hints: [
        "Go backwards from 12! \u23ea",
        "Undo \u201cgot 5\u201d: 12 \u2212 5 = 7.",
        "Undo \u201cgave away 8\u201d: 7 + 8 = 15! \u2b50"
      ],
      explanation: [
        "End: 12 stickers. \u23ea",
        "Before getting 5: 12 \u2212 5 = 7.",
        "Before giving 8 away: 7 + 8 = 15 stickers at the start! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A number is tripled, then <span class='math'>4</span> is subtracted, giving <span class='math'>20</span>. What was the original number?",
      choices: [],
      answer: "8",
      hints: [
        "Go backwards from 20! \u23ea",
        "Undo \u201ctake away 4\u201d: 20 + 4 = 24.",
        "Undo \u201ctripled\u201d: 24 \u00f7 3 = 8! \u2b50"
      ],
      explanation: [
        "Start at 20, go backwards! \u23ea",
        "20 + 4 = 24. Then 24 \u00f7 3 = 8.",
        "The original number was 8! \u2705"
      ]
    }
  ],

  // ── CHALLENGE (5 topics × 3 = 15 questions) ────────────────────────────
  challenge: [

    // --- Topic 1: Advanced number patterns (difficulty 2-3) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "What comes next? <span class='math'>1, 1, 2, 3, 5, 8, \\boxed{?}</span>",
      choices: [],
      answer: "13",
      hints: [
        "Add the last two numbers to get the next! \ud83e\udde9",
        "1+1=2, 1+2=3, 2+3=5, 3+5=8.",
        "5 + 8 = 13! \u2b50"
      ],
      explanation: [
        "The trick: add the last two! \ud83e\udde9",
        "5 + 8 = 13.",
        "The next number is 13! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What comes next? <span class='math'>1, 4, 9, 16, 25, \\boxed{?}</span>",
      choices: [],
      answer: "36",
      hints: [
        "These are numbers times themselves! 1\u00d71, 2\u00d72, 3\u00d73... \ud83d\udd22",
        "Next is 6 \u00d7 6!",
        "6 \u00d7 6 = 36! \u2b50"
      ],
      explanation: [
        "1\u00d71=1, 2\u00d72=4, 3\u00d73=9, 4\u00d74=16, 5\u00d75=25. \ud83d\udd22",
        "Next: 6 \u00d7 6 = 36.",
        "The answer is 36! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "What comes next? <span class='math'>2, 6, 18, 54, \\boxed{?}</span>",
      choices: [],
      answer: "162",
      hints: [
        "How do you get from one number to the next? \ud83d\udd22",
        "Times 3 each time! 2\u00d73=6, 6\u00d73=18, 18\u00d73=54.",
        "54 \u00d7 3 = 162! \u2b50"
      ],
      explanation: [
        "Each number is times 3! \ud83d\udd22",
        "Keep going: 54 \u00d7 3 = 162.",
        "The next number is 162! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What comes next? <span class='math'>1, 4, 9, 16, 25, \\boxed{?}</span>",
      choices: [],
      answer: "36",
      hints: [
        "These are perfect squares: 1\u00b2, 2\u00b2, 3\u00b2, 4\u00b2, 5\u00b2.",
        "The next one is 6\u00b2.",
        "6\u00b2 = 36."
      ],
      explanation: [
        "The pattern is perfect squares: 1, 4, 9, 16, 25 = 1\u00b2, 2\u00b2, 3\u00b2, 4\u00b2, 5\u00b2.",
        "The next term is 6\u00b2 = 36.",
        "The answer is 36."
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "What comes next? <span class='math'>2, 6, 18, 54, \\boxed{?}</span>",
      choices: [],
      answer: "162",
      hints: [
        "Find the pattern: how do you get from one number to the next?",
        "Each number is multiplied by 3: 2\u00d73=6, 6\u00d73=18, 18\u00d73=54.",
        "54 \u00d7 3 = 162."
      ],
      explanation: [
        "Each number is times 3!",
        "Just keep multiplying by 3!",
        "54 \u00d7 3 = 162."
      ]
    },

    // --- Topic 2: Magic squares (difficulty 2-3) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "In a 3\u00d73 magic square, each row, column, and diagonal sums to <span class='math'>15</span>. The top row is <span class='math'>8, 1, \\boxed{?}</span>. What is the missing number?",
      choices: [],
      answer: "6",
      hints: [
        "Every row adds up to 15! \ud83e\udde9",
        "8 + 1 + ? = 15. So 9 + ? = 15.",
        "? = 15 \u2212 9 = 6! \u2b50"
      ],
      explanation: [
        "Each row must equal 15! \ud83e\udde9",
        "8 + 1 = 9.",
        "Missing = 15 \u2212 9 = 6! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "In a 3\u00d73 magic square with magic sum <span class='math'>15</span>, the middle column is <span class='math'>1, 5, \\boxed{?}</span>. What is the missing number?",
      choices: [],
      answer: "9",
      hints: [
        "Every column adds up to 15 too! \ud83e\udde9",
        "1 + 5 + ? = 15. So 6 + ? = 15.",
        "? = 15 \u2212 6 = 9! \u2b50"
      ],
      explanation: [
        "The column must equal 15! \ud83e\udde9",
        "1 + 5 = 6.",
        "Missing = 15 \u2212 6 = 9! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A 3\u00d73 magic square uses the numbers <span class='math'>1</span> through <span class='math'>9</span>. What is the magic sum (the number each row, column, and diagonal must equal)?",
      choices: [],
      answer: "15",
      hints: [
        "Add 1+2+3+4+5+6+7+8+9 = 45! \ud83e\udde9",
        "There are 3 rows. Each row gets the same total.",
        "45 \u00f7 3 = 15! That\u2019s the magic number! \u2b50"
      ],
      explanation: [
        "All numbers 1-9 add to 45. \ud83e\udde9",
        "3 rows share that equally: 45 \u00f7 3 = 15.",
        "The magic sum is 15! \u2705"
      ]
    },

    // --- Topic 3: Logic puzzles (if-then reasoning) (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "If it is raining, then Sam carries an umbrella. Today Sam does NOT have an umbrella. What can you conclude?",
      choices: [
        "It is raining",
        "It is not raining",
        "Sam forgot his umbrella",
        "Nothing can be concluded"
      ],
      answer: "It is not raining",
      hints: [
        "The rule: if it rains, Sam has an umbrella. \u2614",
        "Sam does NOT have an umbrella today.",
        "No umbrella means no rain! \u2b50"
      ],
      explanation: [
        "Rule: rain \u2192 umbrella. \u2614",
        "No umbrella = it can\u2019t be raining!",
        "It is NOT raining! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "All dogs are animals. Buddy is a dog. Which conclusion is correct?",
      choices: [
        "Buddy is an animal",
        "All animals are dogs",
        "Buddy is not an animal",
        "Buddy might not be a dog"
      ],
      answer: "Buddy is an animal",
      hints: [
        "ALL dogs are animals. \ud83d\udc36",
        "Buddy IS a dog.",
        "So Buddy MUST be an animal! \u2b50"
      ],
      explanation: [
        "All dogs are animals. \ud83d\udc36",
        "Buddy is a dog.",
        "So Buddy is an animal! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Anna, Ben, and Cara each like a different color: red, blue, or green. Anna does not like red. Ben does not like red or green. What color does Cara like?",
      choices: ["Red", "Blue", "Green", "Cannot tell"],
      answer: "Red",
      hints: [
        "Ben can\u2019t pick red or green. So Ben picks blue! \ud83d\udfe6",
        "Anna can\u2019t pick red, and blue is taken. So Anna picks green! \ud83d\udfe9",
        "That leaves red for Cara! \ud83d\udfe5\u2b50"
      ],
      explanation: [
        "Ben = blue (only choice left). \ud83d\udfe6",
        "Anna = green (can\u2019t be red, blue is taken). \ud83d\udfe9",
        "Cara = red! \ud83d\udfe5\u2705"
      ]
    },

    // --- Topic 4: Guess and check strategy (difficulty 2-3) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "I am thinking of two numbers that add up to <span class='math'>20</span> and multiply to <span class='math'>96</span>. What is the larger number?",
      choices: [],
      answer: "12",
      hints: [
        "Two numbers that add to 20 and times to 96! \ud83e\udd14",
        "Try some pairs! 10+10: 10\u00d710=100 (nope). 8+12: 8\u00d712=96 (yes!)",
        "8 and 12! The bigger one is 12! \u2b50"
      ],
      explanation: [
        "Need: add to 20 AND times to 96. \ud83e\udd14",
        "8 + 12 = 20\u2713, 8 \u00d7 12 = 96\u2713!",
        "The bigger number is 12! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "I am thinking of a number. If I multiply it by <span class='math'>5</span> and subtract <span class='math'>3</span>, I get <span class='math'>22</span>. What is the number?",
      choices: [],
      answer: "5",
      hints: [
        "Mystery number \u00d7 5, then take away 3 = 22. \ud83e\udd14",
        "Add 3 back: ? \u00d7 5 = 25.",
        "25 \u00f7 5 = 5! The number is 5! \u2b50"
      ],
      explanation: [
        "? \u00d7 5 \u2212 3 = 22. \ud83e\udd14",
        "? \u00d7 5 = 25.",
        "? = 5! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A farmer has chickens and cows. There are <span class='math'>10</span> animals and <span class='math'>28</span> legs in total. How many cows are there?",
      choices: [],
      answer: "4",
      hints: [
        "Chickens have 2 legs, cows have 4 legs! \ud83d\udc14\ud83d\udc04",
        "If all 10 were chickens: 20 legs. But we need 28! That\u2019s 8 extra!",
        "Each cow adds 2 extra legs: 8 \u00f7 2 = 4 cows! \u2b50"
      ],
      explanation: [
        "Chickens = 2 legs, cows = 4 legs. \ud83d\udc14\ud83d\udc04",
        "10 chickens = 20 legs. Need 8 more. Each cow adds 2 extra.",
        "8 \u00f7 2 = 4 cows! \u2705"
      ]
    },

    // --- Topic 5: Multi-step word problems (difficulty 2-3) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "Maria has <span class='math'>$50</span>. She buys <span class='math'>3</span> books at <span class='math'>$8</span> each and a notebook for <span class='math'>$5</span>. How much money does she have left?",
      choices: [],
      answer: "21",
      hints: [
        "Books: 3 \u00d7 $8 = $24. Notebook: $5. \ud83d\udcda",
        "Total spent: $24 + $5 = $29.",
        "$50 \u2212 $29 = $21 left! \u2b50"
      ],
      explanation: [
        "Books: 3 \u00d7 $8 = $24. Plus $5 notebook = $29. \ud83d\udcda",
        "$50 \u2212 $29 = $21.",
        "Maria has $21 left! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A bus has <span class='math'>45</span> passengers. At the first stop, <span class='math'>12</span> get off and <span class='math'>8</span> get on. At the second stop, <span class='math'>15</span> get off and <span class='math'>6</span> get on. How many passengers are on the bus now?",
      choices: [],
      answer: "32",
      hints: [
        "Stop 1: 45 \u2212 12 + 8 = 41 people. \ud83d\ude8c",
        "Stop 2: 41 \u2212 15 + 6 = 32 people.",
        "32 people on the bus! \u2b50"
      ],
      explanation: [
        "Start: 45. Stop 1: 45\u221212+8 = 41. \ud83d\ude8c",
        "Stop 2: 41\u221215+6 = 32.",
        "32 passengers on the bus! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A bakery makes <span class='math'>120</span> muffins. They sell <span class='math'>\\frac{1}{3}</span> in the morning and <span class='math'>\\frac{1}{4}</span> of the remaining in the afternoon. How many muffins are left?",
      choices: [],
      answer: "60",
      hints: [
        "Morning: 1/3 of 120 = 40 sold. 80 left! \ud83e\uddc1",
        "Afternoon: 1/4 of 80 = 20 sold. 60 left!",
        "60 muffins still there! \u2b50"
      ],
      explanation: [
        "Morning: 120 \u00f7 3 = 40 sold. 80 left. \ud83e\uddc1",
        "Afternoon: 80 \u00f7 4 = 20 sold. 60 left.",
        "60 muffins are left! \u2705"
      ]
    }
  ],

  // ── BOSS (10 questions, difficulty 2-3) ─────────────────────────────────
  boss: [
    {
      type: "numeric",
      difficulty: 2,
      question: "What comes next in the pattern? <span class='math'>100, 90, 81, 73, 66, \\boxed{?}</span>",
      choices: [],
      answer: "60",
      hints: [
        "The gaps get smaller: 10, 9, 8, 7... \ud83d\udd22",
        "Next gap is 6!",
        "66 \u2212 6 = 60! \u2b50"
      ],
      explanation: [
        "Gaps: 10, 9, 8, 7... going down by 1! \ud83d\udd22",
        "Next gap = 6.",
        "66 \u2212 6 = 60! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A function machine rule is: <span class='math'>\\text{output} = 3 \\times \\text{input} \u2212 2</span>. If the output is <span class='math'>13</span>, what was the input?",
      choices: ["3", "4", "5", "6"],
      answer: "5",
      hints: [
        "Something \u00d7 3 \u2212 2 = 13. \ud83e\udd16",
        "Add 2 back: ? \u00d7 3 = 15.",
        "15 \u00f7 3 = 5! \u2b50"
      ],
      explanation: [
        "? \u00d7 3 \u2212 2 = 13. \ud83e\udd16",
        "? \u00d7 3 = 15.",
        "? = 5! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "In a 3\u00d73 magic square with sum <span class='math'>15</span>, the diagonal contains <span class='math'>2, 5,</span> and <span class='math'>\\boxed{?}</span>. What is the missing number?",
      choices: [],
      answer: "8",
      hints: [
        "The diagonal adds to 15! \ud83e\udde9",
        "2 + 5 + ? = 15. So 7 + ? = 15.",
        "? = 15 \u2212 7 = 8! \u2b50"
      ],
      explanation: [
        "Each diagonal = 15! \ud83e\udde9",
        "2 + 5 = 7.",
        "Missing = 15 \u2212 7 = 8! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Emma, Finn, and Grace finished a race in 1st, 2nd, and 3rd. Emma did not finish 1st. Grace finished before Emma. Finn finished after Grace. Who came in 1st?",
      choices: ["Emma", "Finn", "Grace", "Cannot tell"],
      answer: "Grace",
      hints: [
        "Emma wasn\u2019t 1st. So it\u2019s Finn or Grace! \ud83c\udfc3",
        "Grace was ahead of Emma AND Finn.",
        "Grace was first! \u2b50"
      ],
      explanation: [
        "Emma \u2260 1st. Grace beat both of them! \ud83c\udfc3",
        "Grace is ahead of everyone.",
        "Grace came in 1st! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "I think of a number, multiply it by <span class='math'>4</span>, and add <span class='math'>7</span>. I get <span class='math'>31</span>. What was the number?",
      choices: [],
      answer: "6",
      hints: [
        "Go backwards from 31! \u23ea",
        "Undo \u201cadd 7\u201d: 31 \u2212 7 = 24.",
        "Undo \u201ctimes 4\u201d: 24 \u00f7 4 = 6! \u2b50"
      ],
      explanation: [
        "Start at 31, go backwards! \u23ea",
        "31 \u2212 7 = 24. Then 24 \u00f7 4 = 6.",
        "The number was 6! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "Find two numbers that add up to <span class='math'>15</span> and have a difference of <span class='math'>3</span>. What is the larger number?",
      choices: [],
      answer: "9",
      hints: [
        "Two numbers add to 15 and are 3 apart! \ud83e\udd14",
        "Try some pairs! 9 + 6 = 15\u2713 and 9 \u2212 6 = 3\u2713!",
        "The bigger one is 9! \u2b50"
      ],
      explanation: [
        "Need: add to 15, difference of 3. \ud83e\udd14",
        "9 + 6 = 15\u2713, 9 \u2212 6 = 3\u2713!",
        "The bigger number is 9! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "What comes next in the Fibonacci-like pattern? <span class='math'>2, 5, 7, 12, 19, \\boxed{?}</span>",
      choices: [],
      answer: "31",
      hints: [
        "Add the last two to get the next! \ud83e\udde9",
        "2+5=7, 5+7=12, 7+12=19.",
        "12 + 19 = 31! \u2b50"
      ],
      explanation: [
        "Add the last two each time! \ud83e\udde9",
        "12 + 19 = 31.",
        "The next number is 31! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A store has a sale: buy <span class='math'>2</span> get <span class='math'>1</span> free. Each item costs <span class='math'>$6</span>. How much do <span class='math'>6</span> items cost?",
      choices: ["$24", "$30", "$36", "$18"],
      answer: "$24",
      hints: [
        "Buy 2, get 1 free = pay for 2 out of every 3! \ud83d\udecf\ufe0f",
        "6 items = 2 groups of 3. You pay for 4!",
        "4 \u00d7 $6 = $24! \u2b50"
      ],
      explanation: [
        "Every 3 items, you only pay for 2! \ud83d\udecf\ufe0f",
        "6 items = 2 groups. Pay for 4 items.",
        "4 \u00d7 $6 = $24! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A garden has rows of flowers. Row 1: <span class='math'>3</span> flowers. Row 2: <span class='math'>7</span> flowers. Row 3: <span class='math'>11</span> flowers. How many flowers in Row 8?",
      choices: [],
      answer: "31",
      hints: [
        "Each row gets 4 more: 3, 7, 11... \ud83c\udf3b",
        "Keep adding 4! Row 4=15, 5=19, 6=23, 7=27, 8=31!",
        "Row 8 has 31 flowers! \u2b50"
      ],
      explanation: [
        "Pattern: +4 each row. 3, 7, 11, 15, 19, 23, 27, 31. \ud83c\udf3b",
        "Row 8 = 31.",
        "31 flowers in Row 8! \u2705"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A number is halved, then <span class='math'>9</span> is added, then the result is doubled, giving <span class='math'>38</span>. What was the original number?",
      choices: [],
      answer: "20",
      hints: [
        "Go backwards from 38! \u23ea",
        "Undo doubled: 38 \u00f7 2 = 19. Undo add 9: 19 \u2212 9 = 10.",
        "Undo halved: 10 \u00d7 2 = 20! \u2b50"
      ],
      explanation: [
        "Start at 38, go backwards! \u23ea",
        "38\u00f72=19. 19\u22129=10. 10\u00d72=20.",
        "The original number was 20! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A function machine rule is: <span class='math'>\\text{output} = 3 \\times \\text{input} \u2212 2</span>. If the output is <span class='math'>13</span>, what was the input?",
      choices: ["3", "4", "5", "6"],
      answer: "5",
      hints: [
        "Set up: 3 \u00d7 input \u2212 2 = 13.",
        "3 \u00d7 input = 15.",
        "Input = 15 \u00f7 3 = 5."
      ],
      explanation: [
        "3n \u2212 2 = 13.",
        "3n = 15.",
        "n = 5."
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "In a 3\u00d73 magic square with sum <span class='math'>15</span>, the diagonal contains <span class='math'>2, 5,</span> and <span class='math'>\\boxed{?}</span>. What is the missing number?",
      choices: [],
      answer: "8",
      hints: [
        "The diagonal must sum to 15.",
        "2 + 5 + ? = 15.",
        "? = 15 \u2212 7 = 8."
      ],
      explanation: [
        "Each diagonal sums to 15.",
        "2 + 5 = 7.",
        "Missing = 15 \u2212 7 = 8."
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Emma, Finn, and Grace finished a race in 1st, 2nd, and 3rd. Emma did not finish 1st. Grace finished before Emma. Finn finished after Grace. Who came in 1st?",
      choices: ["Emma", "Finn", "Grace", "Cannot tell"],
      answer: "Grace",
      hints: [
        "Emma did not finish 1st, so 1st is either Finn or Grace.",
        "Grace finished before Emma, and Finn finished after Grace.",
        "Grace is ahead of both, so Grace is 1st."
      ],
      explanation: [
        "Emma \u2260 1st. Grace is before Emma, and Grace is before Finn.",
        "Grace is ahead of everyone.",
        "Grace came in 1st."
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "I think of a number, multiply it by <span class='math'>4</span>, and add <span class='math'>7</span>. I get <span class='math'>31</span>. What was the number?",
      choices: [],
      answer: "6",
      hints: [
        "Work backwards: start with 31.",
        "Undo 'add 7': 31 \u2212 7 = 24.",
        "Undo 'multiply by 4': 24 \u00f7 4 = 6."
      ],
      explanation: [
        "4n + 7 = 31.",
        "4n = 24.",
        "n = 6."
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "Find two numbers that add up to <span class='math'>15</span> and have a difference of <span class='math'>3</span>. What is the larger number?",
      choices: [],
      answer: "9",
      hints: [
        "Let the numbers be a and b where a > b.",
        "a + b = 15 and a \u2212 b = 3.",
        "Add the equations: 2a = 18, so a = 9."
      ],
      explanation: [
        "a + b = 15 and a \u2212 b = 3.",
        "Add both equations: 2a = 18, a = 9.",
        "Check: b = 15 \u2212 9 = 6. 9 \u2212 6 = 3 \u2713. The larger number is 9."
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "What comes next in the Fibonacci-like pattern? <span class='math'>2, 5, 7, 12, 19, \\boxed{?}</span>",
      choices: [],
      answer: "31",
      hints: [
        "Each number is the sum of the two before it.",
        "2+5=7, 5+7=12, 7+12=19.",
        "12 + 19 = 31."
      ],
      explanation: [
        "The rule: each term = sum of the previous two terms.",
        "12 + 19 = 31.",
        "The next number is 31! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A store has a sale: buy <span class='math'>2</span> get <span class='math'>1</span> free. Each item costs <span class='math'>$6</span>. How much do <span class='math'>6</span> items cost?",
      choices: ["$24", "$30", "$36", "$18"],
      answer: "$24",
      hints: [
        "For every 3 items, you pay for 2.",
        "6 items = 2 groups of 3.",
        "You pay for 4 items: 4 \u00d7 $6 = $24."
      ],
      explanation: [
        "Buy 2 get 1 free means you pay for 2 out of every 3.",
        "6 items = 2 groups of (buy 2, get 1 free) = pay for 4.",
        "4 \u00d7 $6 = $24."
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A garden has rows of flowers. Row 1: <span class='math'>3</span> flowers. Row 2: <span class='math'>7</span> flowers. Row 3: <span class='math'>11</span> flowers. How many flowers in Row 8?",
      choices: [],
      answer: "31",
      hints: [
        "The pattern increases by 4: 3, 7, 11, ...",
        "Rule: flowers = 4 \u00d7 row \u2212 1.",
        "Row 8: 4 \u00d7 8 \u2212 1 = 31."
      ],
      explanation: [
        "Pattern: +4 each row. Row 1: 3, Row 2: 7, Row 3: 11, ...",
        "Formula: flowers = 4n \u2212 1, where n is the row number.",
        "Row 8: 4(8) \u2212 1 = 32 \u2212 1 = 31 flowers."
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A number is halved, then <span class='math'>9</span> is added, then the result is doubled, giving <span class='math'>38</span>. What was the original number?",
      choices: [],
      answer: "20",
      hints: [
        "Work backwards from 38.",
        "Undo 'doubled': 38 \u00f7 2 = 19. Undo 'add 9': 19 \u2212 9 = 10.",
        "Undo 'halved': 10 \u00d7 2 = 20."
      ],
      explanation: [
        "Start at 38. Undo double: 38 \u00f7 2 = 19.",
        "Undo add 9: 19 \u2212 9 = 10.",
        "Undo halved: 10 \u00d7 2 = 20. The original number was 20."
      ]
    }
  ]
};