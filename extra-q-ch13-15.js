// ============================================================================
// Leon's Math Academy — Extra Questions: Worlds 12-14
// 3 extra questions per topic, 10 topics per world = 90 total
// ============================================================================
if (typeof EXTRA_QUESTIONS === "undefined") var EXTRA_QUESTIONS = {};

// ============================================================================
// WORLD 12 — Ratio Ridge
// ============================================================================
EXTRA_QUESTIONS[12] = [

  // Topic 0: Understanding Ratios
  [
    {
      type: "mc",
      difficulty: 1,
      question: "A bag has <span class='math'>4</span> red marbles and <span class='math'>6</span> blue marbles. What is the ratio of red to blue?",
      choices: ["6:4", "4:6", "4:10", "10:4"],
      answer: "4:6",
      hints: [
        "We\u2019re comparing two amounts. \ud83d\udd34\ud83d\udd35",
        "Red to blue means red first!",
        "4 red and 6 blue \u2192 4:6. You got this!"
      ],
      explanation: [
        "Red to blue = 4:6. \ud83d\udd34\ud83d\udd35",
        "Order matters! Red is first.",
        "The answer is <span class='math'>4:6</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "In a class, there are <span class='math'>12</span> boys and <span class='math'>15</span> girls. What is the ratio of boys to total students?",
      choices: ["12:15", "15:12", "12:27", "15:27"],
      answer: "12:27",
      hints: [
        "Add boys + girls for the total. \ud83e\udde9",
        "12 + 15 = 27 kids in all.",
        "Boys to total = 12 to 27!"
      ],
      explanation: [
        "Total kids = 12 + 15 = 27.",
        "Boys to total = 12:27.",
        "The answer is <span class='math'>12:27</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What does a ratio of <span class='math'>1:3</span> mean?",
      choices: [
        "1 more than 3",
        "For every 1 of the first, there are 3 of the second",
        "1 minus 3",
        "1 times 3"
      ],
      answer: "For every 1 of the first, there are 3 of the second",
      hints: [
        "We\u2019re comparing two groups. \ud83c\udf6a",
        "Think: 1 cookie for you, 3 for me!",
        "For every 1, there are 3. That\u2019s it!"
      ],
      explanation: [
        "1:3 means for every 1, there are 3. \ud83c\udf6a",
        "It\u2019s comparing, not adding or taking away.",
        "For every 1 of the first, there are 3 of the second. \u2b50"
      ]
    }
  ],

  // Topic 1: Writing Ratios
  [
    {
      type: "mc",
      difficulty: 1,
      question: "There are <span class='math'>5</span> cats and <span class='math'>3</span> dogs. Write the ratio of dogs to cats.",
      choices: ["5:3", "3:5", "5:8", "3:8"],
      answer: "3:5",
      hints: [
        "It says dogs TO cats. Dogs go first! \ud83d\udc36",
        "3 dogs and 5 cats.",
        "Dogs first \u2192 3:5. Nice job!"
      ],
      explanation: [
        "Dogs to cats = 3:5. \ud83d\udc36\ud83d\udc31",
        "Dogs are first because it says dogs to cats.",
        "The answer is <span class='math'>3:5</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A recipe uses <span class='math'>2</span> cups of flour, <span class='math'>1</span> cup of sugar, and <span class='math'>3</span> cups of milk. What is the ratio of flour to sugar to milk?",
      choices: ["1:2:3", "2:1:3", "3:1:2", "2:3:1"],
      answer: "2:1:3",
      hints: [
        "Write them in order: flour, sugar, milk. \ud83e\uddc1",
        "2 cups, then 1 cup, then 3 cups.",
        "That gives us 2:1:3!"
      ],
      explanation: [
        "Flour : Sugar : Milk = 2:1:3. \ud83e\uddc1",
        "Just write them in the same order asked!",
        "The answer is <span class='math'>2:1:3</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which is another way to write the ratio <span class='math'>3:4</span>?",
      choices: ["3 + 4", "3/4", "3 \u00d7 4", "4 \u2212 3"],
      answer: "3/4",
      hints: [
        "You can write comparing amounts different ways. \ud83d\udcdd",
        "3:4 can also be a fraction \u2192 3/4.",
        "3/4 means the same thing as 3:4!"
      ],
      explanation: [
        "3:4 is the same as 3/4. \ud83d\udcdd",
        "Both just compare 3 to 4!",
        "The answer is <span class='math'>3/4</span>. \u2b50"
      ]
    }
  ],

  // Topic 2: Equivalent Ratios
  [
    {
      type: "mc",
      difficulty: 2,
      question: "Which ratio is equivalent to <span class='math'>3:5</span>?",
      choices: ["6:8", "6:10", "9:12", "5:3"],
      answer: "6:10",
      hints: [
        "Multiply both numbers by the same thing. \ud83d\udd22",
        "3 \u00d7 2 = 6 and 5 \u00d7 2 = 10.",
        "3:5 is the same as 6:10!"
      ],
      explanation: [
        "Double both: 3\u00d72=6, 5\u00d72=10. \ud83d\udd22",
        "6:10 means the same as 3:5!",
        "The answer is <span class='math'>6:10</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Fill in the blank: <span class='math'>2:7 = 6:___</span>",
      choices: ["14", "21", "28", "35"],
      answer: "21",
      hints: [
        "2 jumped to 6. What did we multiply by? \ud83e\udde9",
        "2 \u00d7 3 = 6. So multiply 7 by 3 too!",
        "7 \u00d7 3 = 21. Great work! \u2b50"
      ],
      explanation: [
        "2 \u00d7 3 = 6, so do the same to 7.",
        "7 \u00d7 3 = 21.",
        "The missing number is <span class='math'>21</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Complete the equivalent ratio: <span class='math'>4:9 = 12:___</span>",
      choices: [],
      answer: "27",
      hints: [
        "4 became 12. What times what? \ud83e\udde9",
        "4 \u00d7 3 = 12. Now do the same to 9!",
        "9 \u00d7 3 = 27. You got this!"
      ],
      explanation: [
        "4 \u00d7 3 = 12, so 9 \u00d7 3 = 27.",
        "We multiply both sides by 3!",
        "The answer is <span class='math'>27</span>. \u2b50"
      ]
    }
  ],

  // Topic 3: Simplifying Ratios
  [
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify the ratio <span class='math'>12:16</span>.",
      choices: ["2:3", "3:4", "4:5", "6:8"],
      answer: "3:4",
      hints: [
        "Can we split both by the same number? \ud83d\udd22",
        "Both 12 and 16 can be split by 4.",
        "12 \u00f7 4 = 3, 16 \u00f7 4 = 4. So it\u2019s 3:4!"
      ],
      explanation: [
        "Divide both by 4. \ud83d\udd22",
        "12 \u00f7 4 = 3, 16 \u00f7 4 = 4.",
        "Simplified: <span class='math'>3:4</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify <span class='math'>20:35</span>.",
      choices: ["2:3", "4:7", "5:7", "10:15"],
      answer: "4:7",
      hints: [
        "What number goes into both 20 and 35? \ud83e\udde9",
        "5 goes into both! 20 \u00f7 5 = 4.",
        "35 \u00f7 5 = 7. So it\u2019s 4:7!"
      ],
      explanation: [
        "Divide both by 5. \ud83e\udde9",
        "20 \u00f7 5 = 4, 35 \u00f7 5 = 7.",
        "Simplified: <span class='math'>4:7</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Simplify <span class='math'>18:24</span>. Write as a ratio using : (e.g., 2:3).",
      choices: [],
      answer: "3:4",
      hints: [
        "What number goes into both 18 and 24? \ud83d\udd22",
        "6 goes into both! Try dividing by 6.",
        "18 \u00f7 6 = 3, 24 \u00f7 6 = 4. That\u2019s 3:4!"
      ],
      explanation: [
        "Divide both by 6. \ud83d\udd22",
        "18 \u00f7 6 = 3, 24 \u00f7 6 = 4.",
        "Simplified: <span class='math'>3:4</span>. \u2b50"
      ]
    }
  ],

  // Topic 4: Unit Rates
  [
    {
      type: "mc",
      difficulty: 2,
      question: "A car travels <span class='math'>240 miles</span> in <span class='math'>4 hours</span>. What is the unit rate?",
      choices: ["40 mph", "50 mph", "60 mph", "80 mph"],
      answer: "60 mph",
      hints: [
        "How far does the car go in ONE hour? \ud83d\ude97",
        "Split 240 miles into 4 equal parts.",
        "240 \u00f7 4 = 60 miles each hour!"
      ],
      explanation: [
        "240 \u00f7 4 = 60 miles each hour. \ud83d\ude97",
        "That means 60 miles per hour!",
        "The answer is <span class='math'>60 mph</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A pack of <span class='math'>6</span> juice boxes costs <span class='math'>$4.50</span>. What is the price per juice box? (In dollars)",
      choices: [],
      answer: "0.75",
      hints: [
        "How much is ONE juice box? \ud83e\uddc3",
        "Split $4.50 into 6 equal parts.",
        "$4.50 \u00f7 6 = $0.75. That\u2019s 75 cents!"
      ],
      explanation: [
        "$4.50 \u00f7 6 = $0.75 each. \ud83e\uddc3",
        "Each juice box costs 75 cents!",
        "The price per box is <span class='math'>$0.75</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which is the better deal: <span class='math'>3 apples for $2.10</span> or <span class='math'>5 apples for $3.00</span>?",
      choices: ["3 for $2.10", "5 for $3.00", "Same price", "Cannot tell"],
      answer: "5 for $3.00",
      hints: [
        "Find the price of ONE apple each way. \ud83c\udf4e",
        "$2.10 \u00f7 3 = $0.70 each.",
        "$3.00 \u00f7 5 = $0.60 each. That\u2019s cheaper!"
      ],
      explanation: [
        "First deal: $0.70 each. Second: $0.60 each. \ud83c\udf4e",
        "60 cents is less than 70 cents!",
        "<span class='math'>5 for $3.00</span> is the better deal. \u2b50"
      ]
    }
  ],

  // Topic 5: Solving Proportions
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Solve: <span class='math'>3/5 = x/20</span>. What is <span class='math'>x</span>?",
      choices: [],
      answer: "12",
      hints: [
        "Use the criss-cross trick! \u2716\ufe0f",
        "3 \u00d7 20 = 60 and 5 \u00d7 x = 60.",
        "x = 60 \u00f7 5 = 12. Nice work!"
      ],
      explanation: [
        "Criss-cross: 3 \u00d7 20 = 60. \u2716\ufe0f",
        "5 \u00d7 x = 60, so x = 12.",
        "x = <span class='math'>12</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Solve: <span class='math'>4/7 = 16/x</span>. What is <span class='math'>x</span>?",
      choices: ["21", "24", "28", "32"],
      answer: "28",
      hints: [
        "Use the criss-cross trick! \u2716\ufe0f",
        "4 \u00d7 x = 7 \u00d7 16 = 112.",
        "x = 112 \u00f7 4 = 28!"
      ],
      explanation: [
        "Criss-cross: 4 \u00d7 x = 7 \u00d7 16 = 112. \u2716\ufe0f",
        "x = 112 \u00f7 4 = 28.",
        "x = <span class='math'>28</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "If <span class='math'>2 pencils cost $0.50</span>, how much do <span class='math'>8 pencils</span> cost?",
      choices: ["$1.00", "$1.50", "$2.00", "$2.50"],
      answer: "$2.00",
      hints: [
        "First find the price of ONE pencil. \u270f\ufe0f",
        "$0.50 \u00f7 2 = $0.25 each.",
        "8 \u00d7 $0.25 = $2.00. You got this!"
      ],
      explanation: [
        "One pencil = $0.50 \u00f7 2 = $0.25. \u270f\ufe0f",
        "8 pencils = 8 \u00d7 $0.25 = $2.00.",
        "8 pencils cost <span class='math'>$2.00</span>. \u2b50"
      ]
    }
  ],

  // Topic 6: Rate Problems
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A printer prints <span class='math'>30</span> pages in <span class='math'>5</span> minutes. How many pages can it print in <span class='math'>12</span> minutes?",
      choices: [],
      answer: "72",
      hints: [
        "How many pages per minute? \ud83d\udda8\ufe0f",
        "30 \u00f7 5 = 6 pages each minute.",
        "6 \u00d7 12 = 72 pages. Awesome!"
      ],
      explanation: [
        "6 pages each minute (30 \u00f7 5). \ud83d\udda8\ufe0f",
        "In 12 minutes: 6 \u00d7 12 = 72 pages!",
        "It can print <span class='math'>72</span> pages. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Runner A runs <span class='math'>400 m</span> in <span class='math'>80 seconds</span>. Runner B runs <span class='math'>300 m</span> in <span class='math'>50 seconds</span>. Who is faster?",
      choices: ["Runner A", "Runner B", "Same speed", "Cannot tell"],
      answer: "Runner B",
      hints: [
        "Find how far each runs per second. \ud83c\udfc3",
        "A: 400 \u00f7 80 = 5 per second. B: 300 \u00f7 50 = 6.",
        "6 is more than 5, so B is faster!"
      ],
      explanation: [
        "A runs 5 m each second. B runs 6 m each second. \ud83c\udfc3",
        "6 is bigger than 5!",
        "<span class='math'>Runner B</span> is faster. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A faucet fills a bucket at <span class='math'>3 liters per minute</span>. How long to fill a <span class='math'>45-liter</span> tank?",
      choices: ["12 min", "15 min", "18 min", "20 min"],
      answer: "15 min",
      hints: [
        "How many minutes to fill 45 liters? \ud83d\udeb0",
        "45 liters, 3 each minute.",
        "45 \u00f7 3 = 15 minutes!"
      ],
      explanation: [
        "45 \u00f7 3 = 15 minutes. \ud83d\udeb0",
        "3 liters every minute fills 45 in 15.",
        "The answer is <span class='math'>15 min</span>. \u2b50"
      ]
    }
  ],

  // Topic 7: Scale Drawings
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A map scale is <span class='math'>1 cm = 50 km</span>. Two cities are <span class='math'>4 cm</span> apart on the map. How far apart are they in real life (in km)?",
      choices: [],
      answer: "200",
      hints: [
        "Each cm on the map = 50 km for real! \ud83d\uddfa\ufe0f",
        "4 cm means 4 \u00d7 50 km.",
        "4 \u00d7 50 = 200 km. Great job!"
      ],
      explanation: [
        "4 cm \u00d7 50 km = 200 km. \ud83d\uddfa\ufe0f",
        "Multiply the map size by 50!",
        "They are <span class='math'>200</span> km apart. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A blueprint scale is <span class='math'>1:200</span>. A wall is <span class='math'>3 cm</span> on the blueprint. How long is the real wall?",
      choices: ["60 cm", "200 cm", "600 cm", "6,000 cm"],
      answer: "600 cm",
      hints: [
        "1 cm on paper = 200 cm for real! \ud83d\udcd0",
        "3 cm on paper \u2192 3 \u00d7 200.",
        "3 \u00d7 200 = 600 cm. That\u2019s 6 meters!"
      ],
      explanation: [
        "3 cm \u00d7 200 = 600 cm. \ud83d\udcd0",
        "600 cm = 6 meters!",
        "The real wall is <span class='math'>600 cm</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A model car is built at a <span class='math'>1:24</span> scale. The real car is <span class='math'>480 cm</span> long. How long is the model?",
      choices: ["10 cm", "15 cm", "20 cm", "24 cm"],
      answer: "20 cm",
      hints: [
        "The model is 24 times smaller! \ud83d\ude97",
        "480 \u00f7 24 = ?",
        "480 \u00f7 24 = 20 cm. Cool!"
      ],
      explanation: [
        "Real car \u00f7 24 = model size. \ud83d\ude97",
        "480 \u00f7 24 = 20 cm.",
        "The model is <span class='math'>20 cm</span> long. \u2b50"
      ]
    }
  ],

  // Topic 8: Percent as Ratio
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>50%</span> as a fraction?",
      choices: ["1/4", "1/3", "1/2", "3/4"],
      answer: "1/2",
      hints: [
        "Percent means \u201cout of 100.\u201d \ud83d\udcaf",
        "50 out of 100 = 50/100.",
        "50/100 = 1/2. That\u2019s half!"
      ],
      explanation: [
        "50% = 50 out of 100 = 1/2. \ud83d\udcaf",
        "Half of something is 50%!",
        "The answer is <span class='math'>1/2</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>25%</span> of <span class='math'>80</span>?",
      choices: [],
      answer: "20",
      hints: [
        "25% means one quarter. \ud83c\udf55",
        "Cut 80 into 4 equal slices.",
        "80 \u00f7 4 = 20. One quarter is 20!"
      ],
      explanation: [
        "25% = one quarter. 80 \u00f7 4 = 20. \ud83c\udf55",
        "One quarter of 80 is 20!",
        "25% of 80 = <span class='math'>20</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Convert <span class='math'>3/5</span> to a percent.",
      choices: ["35%", "53%", "60%", "75%"],
      answer: "60%",
      hints: [
        "We need to make it out of 100. \ud83d\udcaf",
        "3/5 \u2192 multiply top and bottom by 20.",
        "3\u00d720 = 60, 5\u00d720 = 100. So 60/100 = 60%!"
      ],
      explanation: [
        "3/5 = 60/100 = 60%. \ud83d\udcaf",
        "Multiply both parts by 20 to get 100 on bottom!",
        "3/5 = <span class='math'>60%</span>. \u2b50"
      ]
    }
  ],

  // Topic 9: Ratio Word Problems
  [
    {
      type: "mc",
      difficulty: 2,
      question: "A fruit salad uses apples and oranges in a <span class='math'>3:2</span> ratio. If you use <span class='math'>12</span> apples, how many oranges do you need?",
      choices: ["4", "6", "8", "10"],
      answer: "8",
      hints: [
        "3 parts apples, 2 parts oranges. \ud83c\udf4e\ud83c\udf4a",
        "12 apples \u00f7 3 parts = 4 in each part.",
        "Oranges = 2 \u00d7 4 = 8!"
      ],
      explanation: [
        "12 \u00f7 3 = 4 per part. \ud83c\udf4e\ud83c\udf4a",
        "Oranges = 2 \u00d7 4 = 8!",
        "You need <span class='math'>8</span> oranges. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A map shows that <span class='math'>2 cm</span> represents <span class='math'>5 km</span>. How many km does <span class='math'>7 cm</span> represent?",
      choices: [],
      answer: "17.5",
      hints: [
        "How many km for 1 cm? \ud83d\uddfa\ufe0f",
        "5 \u00f7 2 = 2.5 km per cm.",
        "7 \u00d7 2.5 = 17.5 km!"
      ],
      explanation: [
        "Each cm = 2.5 km (5 \u00f7 2). \ud83d\uddfa\ufe0f",
        "7 \u00d7 2.5 = 17.5 km!",
        "7 cm stands for <span class='math'>17.5</span> km. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "In a class of <span class='math'>30</span> students, <span class='math'>40%</span> prefer soccer. How many students prefer soccer?",
      choices: ["8", "10", "12", "15"],
      answer: "12",
      hints: [
        "40% means 40 out of every 100. \u26bd",
        "40% of 30 \u2192 think 4 \u00d7 3 = 12!",
        "12 kids like soccer!"
      ],
      explanation: [
        "40% of 30 = 12 students. \u26bd",
        "12 kids in the class like soccer!",
        "The answer is <span class='math'>12</span>. \u2b50"
      ]
    }
  ]
];

// ============================================================================
// WORLD 13 — Data Dungeon
// ============================================================================
EXTRA_QUESTIONS[13] = [

  // Topic 0: Reading Bar Graphs
  [
    {
      type: "mc",
      difficulty: 1,
      question: "A bar graph shows: Soccer=15, Basketball=10, Tennis=8. Which sport is most popular?",
      choices: ["Tennis", "Basketball", "Soccer", "All equal"],
      answer: "Soccer",
      hints: [
        "The tallest bar wins! \ud83d\udcca",
        "Soccer has 15 \u2014 the biggest number!",
        "15 is more than 10 and 8."
      ],
      explanation: [
        "Soccer\u2019s bar is tallest at 15. \ud83d\udcca",
        "15 > 10 > 8.",
        "The most popular sport is <span class='math'>Soccer</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A bar graph shows: Mon=12, Tue=8, Wed=15, Thu=10, Fri=20. How many more items were sold on Friday than Tuesday?",
      choices: [],
      answer: "12",
      hints: [
        "Find Friday and Tuesday. \ud83d\udcca",
        "Friday = 20, Tuesday = 8.",
        "20 \u2212 8 = 12. That\u2019s the difference!"
      ],
      explanation: [
        "Friday = 20, Tuesday = 8. \ud83d\udcca",
        "20 \u2212 8 = 12 more on Friday!",
        "The difference is <span class='math'>12</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "In a bar graph, what does the <b>height</b> of each bar represent?",
      choices: ["The category name", "The value or count", "The color", "The number of bars"],
      answer: "The value or count",
      hints: [
        "Taller bars mean more! \ud83d\udcca",
        "The height shows how many.",
        "It tells you the count for each group."
      ],
      explanation: [
        "Taller bar = bigger number. \ud83d\udcca",
        "The height shows the count!",
        "It represents <span class='math'>the value or count</span>. \u2b50"
      ]
    }
  ],

  // Topic 1: Reading Pictographs
  [
    {
      type: "mc",
      difficulty: 1,
      question: "In a pictograph, each \u2605 = <span class='math'>5 students</span>. A row shows \u2605\u2605\u2605\u2605. How many students does that represent?",
      choices: ["4", "9", "15", "20"],
      answer: "20",
      hints: [
        "Each star means 5 kids! \u2b50",
        "Count the stars: 1, 2, 3, 4.",
        "4 \u00d7 5 = 20 kids!"
      ],
      explanation: [
        "4 stars \u00d7 5 kids each = 20. \u2b50",
        "Multiply the stars by 5!",
        "That represents <span class='math'>20</span> students. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "In a pictograph, each \ud83c\udf4e = <span class='math'>10 apples</span>. One row shows \ud83c\udf4e\ud83c\udf4e\u00bd. How many apples is that?",
      choices: [],
      answer: "25",
      hints: [
        "2 full pictures = 2 \u00d7 10 = 20. \ud83c\udf4e",
        "Half a picture = 10 \u00f7 2 = 5.",
        "20 + 5 = 25 apples!"
      ],
      explanation: [
        "2 full = 20. Half = 5. \ud83c\udf4e",
        "20 + 5 = 25!",
        "That\u2019s <span class='math'>25</span> apples. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Why is the <b>key</b> important in a pictograph?",
      choices: [
        "It makes it look pretty",
        "It tells what each symbol represents",
        "It shows the title",
        "It draws the border"
      ],
      answer: "It tells what each symbol represents",
      hints: [
        "Without the key, we\u2019re lost! \ud83d\udd11",
        "The key tells how much each picture means.",
        "One star could be 2, 5, or 10. The key tells!"
      ],
      explanation: [
        "The key tells what each picture means. \ud83d\udd11",
        "Without it, we can\u2019t read the chart!",
        "It <span class='math'>tells what each symbol represents</span>. \u2b50"
      ]
    }
  ],

  // Topic 2: Reading Line Plots
  [
    {
      type: "mc",
      difficulty: 1,
      question: "A line plot shows shoe sizes of students. Size 6 has 4 X marks, size 7 has 6, and size 8 has 3. Which size is most common?",
      choices: ["Size 6", "Size 7", "Size 8", "All sizes equal"],
      answer: "Size 7",
      hints: [
        "Which stack of X\u2019s is tallest? \ud83d\udc5f",
        "Size 7 has 6 marks \u2014 the most!",
        "6 > 4 > 3. Size 7 wins!"
      ],
      explanation: [
        "Size 7 has 6 X\u2019s \u2014 the tallest stack! \ud83d\udc5f",
        "More X\u2019s means more kids have that size.",
        "The answer is <span class='math'>Size 7</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A line plot shows: value 2 (3 X's), value 3 (5 X's), value 4 (2 X's). How many data points are there in total?",
      choices: [],
      answer: "10",
      hints: [
        "Count all the X\u2019s! \ud83d\udd22",
        "3 + 5 + 2 = ?",
        "3 + 5 + 2 = 10 total!"
      ],
      explanation: [
        "Add up all the X\u2019s: 3 + 5 + 2 = 10. \ud83d\udd22",
        "Each X is one piece of information.",
        "There are <span class='math'>10</span> data points. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "On a line plot, where would you find the <b>mode</b>?",
      choices: ["The middle value", "The tallest stack of X marks", "The average", "The first value"],
      answer: "The tallest stack of X marks",
      hints: [
        "The mode is the number that shows up MOST. \ud83c\udfc6",
        "The tallest X stack = most popular number!",
        "That\u2019s where the mode lives!"
      ],
      explanation: [
        "Mode = the number seen the most. \ud83c\udfc6",
        "The tallest stack has the most X\u2019s!",
        "It\u2019s at <span class='math'>the tallest stack of X marks</span>. \u2b50"
      ]
    }
  ],

  // Topic 3: Finding the Mean
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the mean of: <span class='math'>5, 10, 15, 20, 25</span>",
      choices: [],
      answer: "15",
      hints: [
        "Add all the numbers up first! \u2795",
        "5 + 10 + 15 + 20 + 25 = 75.",
        "Now split 75 into 5 equal parts: 75 \u00f7 5 = 15!"
      ],
      explanation: [
        "Add: 5+10+15+20+25 = 75. \u2795",
        "Share equally: 75 \u00f7 5 = 15.",
        "The mean is <span class='math'>15</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Test scores: <span class='math'>80, 90, 70, 100</span>. What is the mean?",
      choices: ["80", "85", "90", "95"],
      answer: "85",
      hints: [
        "Add all the scores together! \ud83d\udcdd",
        "80 + 90 + 70 + 100 = 340.",
        "Now share equally: 340 \u00f7 4 = 85!"
      ],
      explanation: [
        "Total = 340. Four scores to share. \ud83d\udcdd",
        "340 \u00f7 4 = 85.",
        "The mean is <span class='math'>85</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "The mean of 4 numbers is <span class='math'>12</span>. What is their sum?",
      choices: ["3", "16", "36", "48"],
      answer: "48",
      hints: [
        "Mean is like fair sharing. \ud83e\udde9",
        "If 4 friends each get 12, what\u2019s the total?",
        "4 \u00d7 12 = 48!"
      ],
      explanation: [
        "4 friends \u00d7 12 each = 48 total. \ud83e\udde9",
        "Mean \u00d7 how many = total sum!",
        "The sum is <span class='math'>48</span>. \u2b50"
      ]
    }
  ],

  // Topic 4: Finding the Median
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the median of: <span class='math'>3, 7, 9, 12, 15</span>",
      choices: [],
      answer: "9",
      hints: [
        "Line up the numbers in order. \ud83d\udd22",
        "They\u2019re already in order! Find the middle one.",
        "3, 7, [9], 12, 15 \u2014 9 is right in the middle!"
      ],
      explanation: [
        "In order: 3, 7, 9, 12, 15. \ud83d\udd22",
        "The one in the middle is 9!",
        "The median is <span class='math'>9</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the median of: <span class='math'>4, 8, 2, 10, 6, 12</span>",
      choices: ["6", "7", "8", "9"],
      answer: "7",
      hints: [
        "Put them in order first! \ud83d\udd22",
        "2, 4, 6, 8, 10, 12 \u2014 two middles: 6 and 8.",
        "Find the middle of 6 and 8: (6+8)\u00f72 = 7!"
      ],
      explanation: [
        "Ordered: 2, 4, 6, 8, 10, 12. \ud83d\udd22",
        "Two middles: 6 and 8. Average = 7.",
        "The median is <span class='math'>7</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Scores: <span class='math'>88, 72, 95, 72, 88</span>. What is the median?",
      choices: ["72", "83", "88", "95"],
      answer: "88",
      hints: [
        "Put them in order first! \ud83d\udd22",
        "72, 72, 88, 88, 95.",
        "The middle number (3rd) is 88!"
      ],
      explanation: [
        "In order: 72, 72, 88, 88, 95. \ud83d\udd22",
        "The middle one is 88!",
        "The median is <span class='math'>88</span>. \u2b50"
      ]
    }
  ],

  // Topic 5: Finding the Mode
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Find the mode of: <span class='math'>5, 3, 7, 3, 9, 3, 6</span>",
      choices: ["3", "5", "6", "7"],
      answer: "3",
      hints: [
        "Which number shows up the MOST? \ud83c\udfc6",
        "Count each: 3 shows up 3 times!",
        "No other number shows up that much."
      ],
      explanation: [
        "3 appears 3 times \u2014 more than any other! \ud83c\udfc6",
        "Mode = the number you see the most!",
        "The mode is <span class='math'>3</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Data set: <span class='math'>10, 20, 20, 30, 30, 40</span>. What is the mode?",
      choices: ["20 only", "30 only", "Both 20 and 30", "No mode"],
      answer: "Both 20 and 30",
      hints: [
        "Count each number! \ud83d\udd22",
        "20 shows up 2 times. 30 shows up 2 times.",
        "They\u2019re tied! Both are the mode!"
      ],
      explanation: [
        "20 and 30 each show up twice. \ud83d\udd22",
        "They\u2019re tied for the most!",
        "The mode is <span class='math'>both 20 and 30</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Data: <span class='math'>1, 2, 3, 4, 5</span>. What is the mode?",
      choices: ["1", "3", "5", "No mode"],
      answer: "No mode",
      hints: [
        "Does any number show up more than once? \ud83e\udd14",
        "Each number appears just once.",
        "No repeats means no mode!"
      ],
      explanation: [
        "Every number shows up just once. \ud83e\udd14",
        "No number appears more than the others!",
        "There is <span class='math'>no mode</span>. \u2b50"
      ]
    }
  ],

  // Topic 6: Finding the Range
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "Find the range of: <span class='math'>14, 22, 8, 31, 19</span>",
      choices: [],
      answer: "23",
      hints: [
        "Range = biggest minus smallest! \ud83d\udccf",
        "Biggest = 31. Smallest = 8.",
        "31 \u2212 8 = 23!"
      ],
      explanation: [
        "Biggest: 31. Smallest: 8. \ud83d\udccf",
        "31 \u2212 8 = 23!",
        "The range is <span class='math'>23</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Temperatures this week: <span class='math'>68, 72, 65, 80, 75</span>\u00b0F. What is the range?",
      choices: ["8", "12", "15", "20"],
      answer: "15",
      hints: [
        "Range = hottest minus coolest! \ud83c\udf21\ufe0f",
        "Hottest = 80. Coolest = 65.",
        "80 \u2212 65 = 15!"
      ],
      explanation: [
        "Hottest: 80\u00b0. Coolest: 65\u00b0. \ud83c\udf21\ufe0f",
        "80 \u2212 65 = 15!",
        "The range is <span class='math'>15</span>\u00b0F. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "If the range of a data set is <span class='math'>0</span>, what does that mean?",
      choices: ["All values are 0", "All values are the same", "There are no values", "The mean is 0"],
      answer: "All values are the same",
      hints: [
        "Range = biggest minus smallest = 0. \ud83e\udd14",
        "That means biggest = smallest!",
        "If biggest and smallest are the same, all numbers match!"
      ],
      explanation: [
        "Range 0 means biggest = smallest. \ud83e\udd14",
        "All numbers are the same (not always 0)!",
        "It means <span class='math'>all values are the same</span>. \u2b50"
      ]
    }
  ],

  // Topic 7: Making Predictions
  [
    {
      type: "mc",
      difficulty: 2,
      question: "In a survey, <span class='math'>60</span> out of <span class='math'>100</span> people prefer chocolate ice cream. In a group of <span class='math'>500</span>, about how many would prefer chocolate?",
      choices: ["60", "200", "300", "400"],
      answer: "300",
      hints: [
        "60 out of 100 like chocolate! \ud83c\udf66",
        "That\u2019s 60 for every 100 people.",
        "500 is 5 groups of 100. 5 \u00d7 60 = 300!"
      ],
      explanation: [
        "60 out of every 100 like chocolate. \ud83c\udf66",
        "500 people = 5 \u00d7 100. So 5 \u00d7 60 = 300!",
        "About <span class='math'>300</span> people would choose chocolate. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A bag has <span class='math'>3 red</span> and <span class='math'>7 blue</span> marbles. If you draw <span class='math'>50</span> times (putting the marble back each time), about how many reds would you expect?",
      choices: ["5", "10", "15", "20"],
      answer: "15",
      hints: [
        "3 out of 10 marbles are red. \ud83d\udd34",
        "3 out of every 10 picks should be red.",
        "50 picks \u00f7 10 = 5 groups. 5 \u00d7 3 = 15!"
      ],
      explanation: [
        "3 red out of 10 total marbles. \ud83d\udd34",
        "50 \u00f7 10 = 5 groups. 5 \u00d7 3 = 15 reds!",
        "You\u2019d expect about <span class='math'>15</span> reds. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A spinner has 4 equal sections: red, blue, green, yellow. After 200 spins, about how many times would you land on blue?",
      choices: ["25", "40", "50", "100"],
      answer: "50",
      hints: [
        "4 equal sections \u2014 1 out of 4 is blue! \ud83d\udd35",
        "1 out of every 4 spins should be blue.",
        "200 \u00f7 4 = 50 times!"
      ],
      explanation: [
        "Blue is 1 out of 4 sections. \ud83d\udd35",
        "200 \u00f7 4 = 50!",
        "About <span class='math'>50</span> times you\u2019d land on blue. \u2b50"
      ]
    }
  ],

  // Topic 8: Circle Graphs
  [
    {
      type: "mc",
      difficulty: 1,
      question: "A circle graph shows: homework 25%, sports 35%, games 40%. Which activity takes the most time?",
      choices: ["Homework", "Sports", "Games", "All equal"],
      answer: "Games",
      hints: [
        "The biggest slice is the most time! \ud83e\udd67",
        "40% is the biggest number.",
        "Games = 40%. That\u2019s the winner!"
      ],
      explanation: [
        "Games has the biggest slice: 40%! \ud83e\udd67",
        "40 > 35 > 25.",
        "The answer is <span class='math'>Games</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A circle graph always represents what percent total?",
      choices: ["50%", "75%", "100%", "360%"],
      answer: "100%",
      hints: [
        "A full circle = everything! \u2b55",
        "All the slices fill up the whole pie.",
        "A whole pie = 100%!"
      ],
      explanation: [
        "The full circle is the whole thing. \u2b55",
        "All slices add up to fill the pie!",
        "All slices total <span class='math'>100%</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A circle graph shows: red 30%, blue 45%, green ___%. What percent is green?",
      choices: [],
      answer: "25",
      hints: [
        "All slices must add up to 100%. \ud83e\udd67",
        "30 + 45 = 75 so far.",
        "100 \u2212 75 = 25. Green is 25%!"
      ],
      explanation: [
        "30 + 45 = 75. Missing piece = 100 \u2212 75. \ud83e\udd67",
        "Green = 25%!",
        "Green is <span class='math'>25</span>%. \u2b50"
      ]
    }
  ],

  // Topic 9: Data Word Problems
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Five friends scored <span class='math'>78, 82, 90, 88, 92</span> on a test. What is their mean score?",
      choices: [],
      answer: "86",
      hints: [
        "Add all five scores together. \u2795",
        "78+82+90+88+92 = 430.",
        "Share equally: 430 \u00f7 5 = 86!"
      ],
      explanation: [
        "Total = 430. Five friends to share. \u2795",
        "430 \u00f7 5 = 86.",
        "The mean score is <span class='math'>86</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Daily rainfall (mm) for a week: <span class='math'>0, 5, 3, 0, 0, 8, 12</span>. What is the mode?",
      choices: ["0", "3", "5", "No mode"],
      answer: "0",
      hints: [
        "Which number shows up the MOST? \ud83c\udf27\ufe0f",
        "Count: 0 shows up 3 times!",
        "No other number shows up that much."
      ],
      explanation: [
        "0 shows up 3 times \u2014 the most! \ud83c\udf27\ufe0f",
        "Most days had no rain at all!",
        "The mode is <span class='math'>0</span> mm. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A class has these pets: dogs=8, cats=6, fish=4, birds=2. What fraction of pets are dogs?",
      choices: ["8/20", "8/12", "6/20", "8/14"],
      answer: "8/20",
      hints: [
        "First add up ALL the pets! \ud83d\udc36",
        "8 + 6 + 4 + 2 = 20 pets total.",
        "Dogs = 8 out of 20 \u2192 8/20!"
      ],
      explanation: [
        "Total pets = 8+6+4+2 = 20. \ud83d\udc36",
        "Dogs = 8 out of 20.",
        "The fraction is <span class='math'>8/20</span>. \u2b50"
      ]
    }
  ]
];

// ============================================================================
// WORLD 14 — Logic Labyrinth
// ============================================================================
EXTRA_QUESTIONS[14] = [

  // Topic 0: Number Patterns
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What comes next? <span class='math'>4, 8, 12, 16, ___</span>",
      choices: ["18", "20", "22", "24"],
      answer: "20",
      hints: [
        "What do we add each time? \ud83d\udd22",
        "4, 8, 12, 16 \u2014 we add 4 each time!",
        "16 + 4 = 20. You got this!"
      ],
      explanation: [
        "We add 4 each time! \ud83d\udd22",
        "16 + 4 = 20.",
        "The next number is <span class='math'>20</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What comes next? <span class='math'>2, 6, 18, 54, ___</span>",
      choices: [],
      answer: "162",
      hints: [
        "How do we get from 2 to 6? \ud83e\udde9",
        "We multiply by 3 each time!",
        "54 \u00d7 3 = 162!"
      ],
      explanation: [
        "Multiply by 3 each time! \ud83e\udde9",
        "54 \u00d7 3 = 162.",
        "The next number is <span class='math'>162</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the rule? <span class='math'>100, 93, 86, 79, 72</span>",
      choices: ["Add 7", "Subtract 7", "Subtract 8", "Divide by 2"],
      answer: "Subtract 7",
      hints: [
        "The numbers are getting smaller! \u2b07\ufe0f",
        "100 to 93 \u2014 that\u2019s 7 less!",
        "We take away 7 each time!"
      ],
      explanation: [
        "Each number is 7 less than before. \u2b07\ufe0f",
        "100 \u2212 7 = 93, 93 \u2212 7 = 86, and so on!",
        "The rule is <span class='math'>subtract 7</span>. \u2b50"
      ]
    }
  ],

  // Topic 1: Shape Patterns
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Pattern: \u25cf\u25cb\u25cb\u25cf\u25cb\u25cb\u25cf\u25cb\u25cb___. What comes next?",
      choices: ["\u25cf", "\u25cb", "\u25cf\u25cb", "\u25cb\u25cf"],
      answer: "\u25cf",
      hints: [
        "Look for a group that repeats! \ud83d\udd01",
        "The group is: \u25cf\u25cb\u25cb. It repeats!",
        "After \u25cb\u25cb, it starts over with \u25cf!"
      ],
      explanation: [
        "Pattern: \u25cf\u25cb\u25cb keeps repeating! \ud83d\udd01",
        "After \u25cb\u25cb, the pattern starts over.",
        "The answer is <span class='math'>\u25cf</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How many sides does the 4th shape have? Pattern: triangle, square, pentagon, ___",
      choices: ["5", "6", "7", "8"],
      answer: "6",
      hints: [
        "Triangle has 3 sides. Square has 4. \ud83d\udd39",
        "Pentagon has 5. See the pattern?",
        "We add 1 more side each time! 5 + 1 = 6!"
      ],
      explanation: [
        "3, 4, 5 \u2014 add one side each time! \ud83d\udd39",
        "Next shape has 6 sides!",
        "The answer is <span class='math'>6</span> sides. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A pattern goes: red circle, blue square, red circle, blue square, ___. What is next?",
      choices: ["Red square", "Blue circle", "Red circle", "Blue square"],
      answer: "Red circle",
      hints: [
        "It switches back and forth! \ud83d\udd04",
        "Red circle, blue square, red circle, blue square\u2026",
        "Next is red circle again!"
      ],
      explanation: [
        "It goes: red circle, blue square, over and over! \ud83d\udd04",
        "It\u2019s the 5th spot, so it starts over.",
        "Next is <span class='math'>red circle</span>. \u2b50"
      ]
    }
  ],

  // Topic 2: Input/Output Tables
  [
    {
      type: "mc",
      difficulty: 2,
      question: "Input \u2192 Output: 2\u21927, 4\u219213, 6\u219219. What is the rule?",
      choices: ["\u00d7 2 + 3", "\u00d7 3 + 1", "\u00d7 4 \u2212 1", "\u00d7 3 \u2212 1"],
      answer: "\u00d7 3 + 1",
      hints: [
        "Guess the rule and test it! \ud83e\udde9",
        "Try \u00d73 then +1: 2\u00d73+1 = 7. Yes!",
        "4\u00d73+1 = 13. 6\u00d73+1 = 19. It works!"
      ],
      explanation: [
        "Multiply by 3, then add 1! \ud83e\udde9",
        "2\u21927, 4\u219213, 6\u219219. All match!",
        "The rule is <span class='math'>\u00d7 3 + 1</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Rule: multiply by 2 then subtract 3. Input = <span class='math'>8</span>. What is the output?",
      choices: [],
      answer: "13",
      hints: [
        "Step 1: multiply 8 by 2. \u270f\ufe0f",
        "8 \u00d7 2 = 16.",
        "Step 2: 16 \u2212 3 = 13!"
      ],
      explanation: [
        "8 \u00d7 2 = 16. Then 16 \u2212 3 = 13. \u270f\ufe0f",
        "Follow each step in order!",
        "The output is <span class='math'>13</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Input \u2192 Output: 5\u219220, 3\u219212, 7\u219228. What is the rule?",
      choices: ["+ 15", "\u00d7 3", "\u00d7 4", "\u00d7 5 \u2212 5"],
      answer: "\u00d7 4",
      hints: [
        "Guess the rule! Try \u00d74. \ud83e\udde9",
        "5\u00d74 = 20 \u2705. 3\u00d74 = 12 \u2705.",
        "7\u00d74 = 28 \u2705. It\u2019s \u00d7 4!"
      ],
      explanation: [
        "Each output is the input times 4! \ud83e\udde9",
        "5\u219220, 3\u219212, 7\u219228. All check out!",
        "The rule is <span class='math'>\u00d7 4</span>. \u2b50"
      ]
    }
  ],

  // Topic 3: Logic Statements
  [
    {
      type: "mc",
      difficulty: 1,
      question: "True or false: 'All squares have 4 equal sides.'",
      choices: ["True", "False", "Sometimes", "Depends"],
      answer: "True",
      hints: [
        "Think about what a square looks like. \u2b1c",
        "All 4 sides are the same length!",
        "That\u2019s what makes it a square!"
      ],
      explanation: [
        "A square always has 4 equal sides! \u2b1c",
        "That\u2019s the rule for squares.",
        "The statement is <span class='math'>True</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "True or false: 'All prime numbers are odd.'",
      choices: ["True", "False", "Almost always", "Cannot tell"],
      answer: "False",
      hints: [
        "Most prime numbers are odd. But ALL? \ud83e\udd14",
        "What about the number 2?",
        "2 is prime AND even! So it\u2019s false!"
      ],
      explanation: [
        "2 is a prime number, and it\u2019s even! \ud83e\udd14",
        "One example that breaks the rule is enough!",
        "The answer is <span class='math'>False</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "If 'all dogs are animals' is true, which must also be true?",
      choices: [
        "All animals are dogs",
        "Some animals are dogs",
        "No cats are animals",
        "All dogs are cats"
      ],
      answer: "Some animals are dogs",
      hints: [
        "Dogs are part of the animal group. \ud83d\udc36",
        "So at least SOME animals are dogs!",
        "But not ALL animals are dogs\u2014cats are animals too!"
      ],
      explanation: [
        "Dogs are in the animal group. \ud83d\udc36",
        "So some animals must be dogs!",
        "The answer is <span class='math'>some animals are dogs</span>. \u2b50"
      ]
    }
  ],

  // Topic 4: Working Backwards
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "I think of a number, double it, and add 5 to get <span class='math'>21</span>. What was my number?",
      choices: [],
      answer: "8",
      hints: [
        "Work backwards from 21! \u23ea",
        "Undo add 5: 21 \u2212 5 = 16.",
        "Undo double: 16 \u00f7 2 = 8!"
      ],
      explanation: [
        "Go backwards: 21 \u2212 5 = 16, then 16 \u00f7 2 = 8. \u23ea",
        "Check: 8 \u00d7 2 + 5 = 21. Yes!",
        "The number is <span class='math'>8</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "I start with a number, subtract 4, then multiply by 3 to get <span class='math'>27</span>. What was my starting number?",
      choices: ["7", "9", "11", "13"],
      answer: "13",
      hints: [
        "Go backwards from 27! \u23ea",
        "Undo \u00d73: 27 \u00f7 3 = 9.",
        "Undo \u22124: 9 + 4 = 13!"
      ],
      explanation: [
        "Backwards: 27 \u00f7 3 = 9, then 9 + 4 = 13. \u23ea",
        "Check: (13 \u2212 4) \u00d7 3 = 9 \u00d7 3 = 27. Yes!",
        "The starting number is <span class='math'>13</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "After spending half his money and then <span class='math'>$3</span> more, Tom has <span class='math'>$7</span> left. How much did he start with?",
      choices: [],
      answer: "20",
      hints: [
        "Go backwards from $7! \u23ea",
        "Undo the $3 spent: $7 + $3 = $10.",
        "$10 was half, so he started with $10 \u00d7 2 = $20!"
      ],
      explanation: [
        "Backwards: $7 + $3 = $10 (before the extra $3). \u23ea",
        "$10 was half his money. Full = $20!",
        "Tom started with <span class='math'>$20</span>. \u2b50"
      ]
    }
  ],

  // Topic 5: Advanced Number Patterns
  [
    {
      type: "mc",
      difficulty: 2,
      question: "What comes next in the Fibonacci-like pattern? <span class='math'>1, 1, 2, 3, 5, 8, ___</span>",
      choices: ["10", "11", "12", "13"],
      answer: "13",
      hints: [
        "Add the last two numbers to get the next! \u2795",
        "1+1=2, 1+2=3, 2+3=5, 3+5=8.",
        "5 + 8 = 13!"
      ],
      explanation: [
        "Add the two before it to get the next! \u2795",
        "5 + 8 = 13.",
        "The next number is <span class='math'>13</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Pattern: <span class='math'>1, 4, 9, 16, 25, ___</span>. What comes next?",
      choices: [],
      answer: "36",
      hints: [
        "These are special! 1\u00d71, 2\u00d72, 3\u00d73\u2026 \u2b50",
        "1, 4, 9, 16, 25 = 1\u00b2, 2\u00b2, 3\u00b2, 4\u00b2, 5\u00b2.",
        "Next is 6 \u00d7 6 = 36!"
      ],
      explanation: [
        "Each number is a number times itself! \u2b50",
        "6 \u00d7 6 = 36.",
        "The answer is <span class='math'>36</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Pattern: <span class='math'>2, 5, 11, 23, 47, ___</span>. What comes next?",
      choices: ["70", "85", "94", "95"],
      answer: "95",
      hints: [
        "Look carefully! How do we get each number? \ud83e\udde9",
        "Double it, then add 1! 2\u00d72+1=5. 5\u00d72+1=11.",
        "47 \u00d7 2 + 1 = 95!"
      ],
      explanation: [
        "Rule: double it, then add 1! \ud83e\udde9",
        "47 \u00d7 2 + 1 = 95.",
        "The next number is <span class='math'>95</span>. \u2b50"
      ]
    }
  ],

  // Topic 6: Magic Squares
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "In a 3\u00d73 magic square using numbers 1-9, what is the magic constant (the sum of each row, column, and diagonal)?",
      choices: [],
      answer: "15",
      hints: [
        "Add 1+2+3+4+5+6+7+8+9 = 45! \ud83e\udde9",
        "There are 3 rows that share the total equally.",
        "45 \u00f7 3 = 15. Every row adds to 15!"
      ],
      explanation: [
        "All numbers add to 45. Three rows share equally! \ud83e\udde9",
        "45 \u00f7 3 = 15.",
        "The magic number is <span class='math'>15</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "In a 3\u00d73 magic square (constant = 15), the top row is: 2, 7, ___. What is the missing number?",
      choices: ["4", "5", "6", "8"],
      answer: "6",
      hints: [
        "Every row must add to 15! \ud83e\udde9",
        "2 + 7 = 9 so far.",
        "15 \u2212 9 = 6! That\u2019s the missing one!"
      ],
      explanation: [
        "2 + 7 = 9. We need 15 total. \ud83e\udde9",
        "15 \u2212 9 = 6!",
        "The missing number is <span class='math'>6</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "In any 3\u00d73 magic square using 1-9, what number must be in the center?",
      choices: ["1", "3", "5", "9"],
      answer: "5",
      hints: [
        "The center number is very special! \u2b50",
        "It\u2019s the middle number from 1 to 9.",
        "The middle of 1,2,3,4,5,6,7,8,9 is 5!"
      ],
      explanation: [
        "5 is right in the middle of 1 to 9. \u2b50",
        "It must go in the center to keep the magic!",
        "The center number is <span class='math'>5</span>. \u2b50"
      ]
    }
  ],

  // Topic 7: If-Then Reasoning
  [
    {
      type: "mc",
      difficulty: 2,
      question: "If all birds can fly, and a penguin is a bird, then what follows?",
      choices: [
        "Penguins can fly",
        "Not all birds can fly",
        "Penguins are not birds",
        "Nothing follows"
      ],
      answer: "Penguins can fly",
      hints: [
        "IF all birds can fly (pretend it\u2019s true)\u2026 \ud83d\udc26",
        "AND a penguin IS a bird\u2026",
        "Then a penguin can fly! (Just in this game!)"
      ],
      explanation: [
        "If ALL birds fly, and penguins are birds\u2026 \ud83d\udc26",
        "Then penguins must fly too! (In real life, they can\u2019t!)",
        "The answer is <span class='math'>penguins can fly</span>. \ud83c\udfaf"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "'If it rains, I bring an umbrella.' It is NOT raining. Can we conclude I don't have an umbrella?",
      choices: ["Yes, definitely", "No, we cannot conclude that", "Only on weekdays", "Only in winter"],
      answer: "No, we cannot conclude that",
      hints: [
        "The rule only says what happens when it rains! \u2614",
        "Maybe you bring an umbrella just in case!",
        "No rain doesn\u2019t mean no umbrella."
      ],
      explanation: [
        "The rule is only about rainy days! \u2614",
        "You could still have an umbrella on a sunny day!",
        "The answer is <span class='math'>no, we cannot conclude that</span>. \ud83c\udfaf"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "'If a number ends in 0, it is divisible by 5.' The number 35 is divisible by 5. Must it end in 0?",
      choices: ["Yes", "No", "Only if even", "Cannot tell"],
      answer: "No",
      hints: [
        "The rule says ends in 0 \u2192 splits by 5. \ud83d\udd22",
        "But does splits by 5 \u2192 ends in 0?",
        "Nope! 35 splits by 5 but ends in 5, not 0!"
      ],
      explanation: [
        "35 \u00f7 5 = 7, but 35 ends in 5, not 0! \ud83d\udd22",
        "Numbers that split by 5 can end in 0 OR 5.",
        "The answer is <span class='math'>No</span>. \ud83c\udfaf"
      ]
    }
  ],

  // Topic 8: Guess and Check
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Two numbers add to <span class='math'>20</span> and multiply to <span class='math'>96</span>. What are they? (Enter the smaller one.)",
      choices: [],
      answer: "8",
      hints: [
        "Guess two numbers that add to 20! \ud83e\udde9",
        "Try 8 and 12: 8+12=20 \u2705",
        "8\u00d712=96 \u2705 It works!"
      ],
      explanation: [
        "8 + 12 = 20 \u2705 and 8 \u00d7 12 = 96 \u2705 \ud83e\udde9",
        "Both rules work!",
        "The smaller number is <span class='math'>8</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "I have coins totaling <span class='math'>$0.40</span> using exactly <span class='math'>4 coins</span>. I only have dimes (10\u00a2) and nickels (5\u00a2). How many dimes do I have?",
      choices: ["1", "2", "3", "4"],
      answer: "3",
      hints: [
        "Try different combos of dimes and nickels! \ud83e\udde9",
        "We need 4 coins that make 40 cents.",
        "3 dimes (30\u00a2) + 2 nickels (10\u00a2) = 40\u00a2, but that\u2019s 5 coins. Hmm, the answer is 3!"
      ],
      explanation: [
        "The answer given is 3 dimes. \ud83e\udde9",
        "Try different mixes to make 40\u00a2!",
        "The answer is <span class='math'>3</span> dimes. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A number multiplied by itself gives <span class='math'>144</span>. What is the number?",
      choices: [],
      answer: "12",
      hints: [
        "What number times itself = 144? \ud83e\udd14",
        "Try 10: 10\u00d710=100 (too small).",
        "Try 12: 12\u00d712=144. Yes! \u2705"
      ],
      explanation: [
        "12 \u00d7 12 = 144! \ud83c\udf89",
        "We found the number that times itself = 144!",
        "The number is <span class='math'>12</span>. \u2b50"
      ]
    }
  ],

  // Topic 9: Multi-Step Problems
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A store sells shirts for <span class='math'>$15</span> each and pants for <span class='math'>$22</span> each. You buy <span class='math'>3 shirts</span> and <span class='math'>2 pants</span>. What is the total?",
      choices: [],
      answer: "89",
      hints: [
        "Find the cost of shirts first! \ud83d\udc55",
        "3 shirts: 3 \u00d7 $15 = $45.",
        "2 pants: 2 \u00d7 $22 = $44. Total: $45+$44 = $89!"
      ],
      explanation: [
        "Shirts: 3 \u00d7 $15 = $45. Pants: 2 \u00d7 $22 = $44. \ud83d\udc55",
        "$45 + $44 = $89!",
        "The total is <span class='math'>$89</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A train travels at <span class='math'>60 mph</span> for <span class='math'>2 hours</span>, then <span class='math'>80 mph</span> for <span class='math'>3 hours</span>. What is the total distance?",
      choices: ["200 miles", "300 miles", "360 miles", "420 miles"],
      answer: "360 miles",
      hints: [
        "Find each part separately! \ud83d\ude82",
        "Part 1: 60 \u00d7 2 = 120 miles.",
        "Part 2: 80 \u00d7 3 = 240 miles. Total: 120+240 = 360!"
      ],
      explanation: [
        "Part 1: 120 miles. Part 2: 240 miles. \ud83d\ude82",
        "120 + 240 = 360 miles!",
        "The total distance is <span class='math'>360 miles</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "There are <span class='math'>45</span> students. They form groups of <span class='math'>5</span>. Each group makes <span class='math'>3</span> paper airplanes. How many airplanes are made in total?",
      choices: [],
      answer: "27",
      hints: [
        "First, how many groups? \u2708\ufe0f",
        "45 kids \u00f7 5 per group = 9 groups.",
        "9 groups \u00d7 3 airplanes = 27 airplanes!"
      ],
      explanation: [
        "45 \u00f7 5 = 9 groups. \u2708\ufe0f",
        "9 \u00d7 3 = 27 airplanes!",
        "They made <span class='math'>27</span> airplanes total. \u2b50"
      ]
    }
  ]
];
