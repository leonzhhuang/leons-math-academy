// ============================================================================
//  Leon's Math Academy — Chapters 4-6: Multiplication, Division, Fractions
//  Populates WORLDS[3], WORLDS[4], WORLDS[5]
// ============================================================================

// ── World 3: Multiplication Mountain ────────────────────────────────────────
WORLDS[3].pool = {

  // ── TUTORIAL (5 topics × 3 = 15 questions) ──────────────────────────────
  tutorial: [

    // --- Topic 1: Multiplication as groups (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "There are <span class='math'>3</span> bags with <span class='math'>4</span> apples in each bag. How many apples in total?",
      choices: ["7", "12", "10", "14"],
      answer: "12",
      hints: [
        "You have 3 bags. Each bag has 4 apples. \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e",
        "Add them up: 4 + 4 + 4.",
        "4 + 4 = 8, then 8 + 4 = 12! \ud83c\udf89"
      ],
      explanation: [
        "Think of 3 groups of 4 apples. \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e | \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e | \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e",
        "3 \\times 4 means 4 + 4 + 4.",
        "That makes 12 apples! \ud83c\udf1f"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A shelf has <span class='math'>5</span> rows with <span class='math'>2</span> books in each row. How many books are there?",
      choices: ["7", "8", "10", "12"],
      answer: "10",
      hints: [
        "Picture 5 rows of books. \ud83d\udcda\ud83d\udcda",
        "Add 2 five times: 2+2+2+2+2.",
        "That\u2019s 10 books! \ud83d\udcda"
      ],
      explanation: [
        "5 rows with 2 books each. \ud83d\udcda\ud83d\udcda \ud83d\udcda\ud83d\udcda \ud83d\udcda\ud83d\udcda \ud83d\udcda\ud83d\udcda \ud83d\udcda\ud83d\udcda",
        "5 \\times 2 = 2+2+2+2+2.",
        "That\u2019s 10 books in all! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A farmer has <span class='math'>2</span> pens with <span class='math'>6</span> chickens in each pen. How many chickens altogether?",
      choices: ["8", "10", "12", "14"],
      answer: "12",
      hints: [
        "There are 2 pens. \ud83d\udc14\ud83d\udc14\ud83d\udc14\ud83d\udc14\ud83d\udc14\ud83d\udc14",
        "Add: 6 + 6.",
        "6 + 6 = 12 chickens! \ud83d\udc14"
      ],
      explanation: [
        "2 groups of 6 chickens. \ud83d\udc14\ud83d\udc14\ud83d\udc14\ud83d\udc14\ud83d\udc14\ud83d\udc14 | \ud83d\udc14\ud83d\udc14\ud83d\udc14\ud83d\udc14\ud83d\udc14\ud83d\udc14",
        "2 \\times 6 = 6 + 6.",
        "That\u2019s 12 chickens total! \ud83c\udf1f"
      ]
    },

    // --- Topic 2: Times tables (2s, 5s, 10s) (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>7 \\times 2</span>?",
      choices: ["12", "14", "16", "9"],
      answer: "14",
      hints: [
        "Times 2 means double it! \u270c\ufe0f",
        "Double 7 means 7 + 7.",
        "7 + 7 = 14! Nice job! \ud83c\udf1f"
      ],
      explanation: [
        "7 \\times 2 means two groups of 7.",
        "7 + 7 = 14.",
        "So 7 \\times 2 = 14! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>6 \\times 5</span>?",
      choices: ["25", "30", "35", "11"],
      answer: "30",
      hints: [
        "Count by 5s! \ud83d\udd90\ufe0f Use your hand!",
        "5, 10, 15, 20, 25, 30. Stop at 6!",
        "6 \\times 5 = 30! \ud83c\udf89"
      ],
      explanation: [
        "Skip count by 5s six times. \ud83d\udd90\ufe0f",
        "5, 10, 15, 20, 25, 30!",
        "6 \\times 5 = 30! Great work! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>8 \\times 10</span>?",
      choices: ["18", "80", "88", "70"],
      answer: "80",
      hints: [
        "Times 10 is easy! Just add a 0!",
        "Take 8 and stick a 0 on the end.",
        "8 \\times 10 = 80! \ud83c\udf1f"
      ],
      explanation: [
        "When you times any number by 10, add a zero!",
        "8 with a 0 after it is 80.",
        "8 \\times 10 = 80! So cool! \ud83d\ude80"
      ]
    },

    // --- Topic 3: Times tables (3s, 4s, 6s) (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>4 \\times 3</span>?",
      choices: ["7", "9", "12", "15"],
      answer: "12",
      hints: [
        "Think of 4 groups of 3. \ud83c\udf53\ud83c\udf53\ud83c\udf53",
        "3 + 3 + 3 + 3 = ?",
        "6 + 6 = 12! You got this! \ud83c\udf1f"
      ],
      explanation: [
        "4 \\times 3 = 3 + 3 + 3 + 3.",
        "3 + 3 = 6, and 6 + 6 = 12.",
        "So 4 \\times 3 = 12! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>7 \\times 4</span>?",
      choices: ["24", "28", "32", "21"],
      answer: "28",
      hints: [
        "Here\u2019s a trick: times 4 = double, double! \ud83d\udca1",
        "First double 7: 7 + 7 = 14.",
        "Now double 14: 14 + 14 = 28! \ud83c\udf89"
      ],
      explanation: [
        "7 \\times 4 means double 7, then double again!",
        "7 + 7 = 14, then 14 + 14 = 28.",
        "So 7 \\times 4 = 28! \ud83c\udf1f"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>6 \\times 6</span>?",
      choices: ["30", "36", "42", "32"],
      answer: "36",
      hints: [
        "Think of 6 groups of 6. \ud83c\udfb2\ud83c\udfb2",
        "6 \\times 5 = 30. Add one more 6!",
        "30 + 6 = 36! \ud83c\udf1f"
      ],
      explanation: [
        "6 \\times 6 means 6 rows of 6.",
        "Start with 6 \\times 5 = 30.",
        "Add one more 6: 30 + 6 = 36! \u2b50"
      ]
    },

    // --- Topic 4: Two-digit × one-digit (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>23 \\times 4</span>?",
      choices: ["82", "92", "88", "96"],
      answer: "92",
      hints: [
        "Break 23 into 20 and 3. \ud83e\udde9",
        "20 \\times 4 = 80 and 3 \\times 4 = 12.",
        "80 + 12 = 92! \ud83c\udf89"
      ],
      explanation: [
        "Split 23 into 20 + 3. \ud83e\udde9",
        "20 \\times 4 = 80, and 3 \\times 4 = 12.",
        "Put them together: 80 + 12 = 92! \ud83c\udf1f"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>15 \\times 3</span>?",
      choices: ["35", "40", "45", "50"],
      answer: "45",
      hints: [
        "Break 15 into 10 and 5. \ud83e\udde9",
        "10 \\times 3 = 30 and 5 \\times 3 = 15.",
        "30 + 15 = 45! Nice! \ud83c\udf1f"
      ],
      explanation: [
        "Split 15 into 10 + 5.",
        "10 \\times 3 = 30, and 5 \\times 3 = 15.",
        "30 + 15 = 45! You did it! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>32 \\times 3</span>?",
      choices: ["93", "96", "99", "90"],
      answer: "96",
      hints: [
        "Break 32 into 30 and 2. \ud83e\udde9",
        "30 \\times 3 = 90 and 2 \\times 3 = 6.",
        "90 + 6 = 96! Great job! \ud83c\udf89"
      ],
      explanation: [
        "Split 32 into 30 + 2.",
        "30 \\times 3 = 90, and 2 \\times 3 = 6.",
        "90 + 6 = 96! \ud83c\udf1f"
      ]
    },

    // --- Topic 5: Multiplication properties (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "If <span class='math'>5 \\times 8 = 40</span>, what is <span class='math'>8 \\times 5</span>?",
      choices: ["35", "40", "45", "48"],
      answer: "40",
      hints: [
        "You can flip the numbers around! \ud83d\udd04",
        "5 \\times 8 and 8 \\times 5 are the same!",
        "So 8 \\times 5 = 40 too! \ud83c\udf1f"
      ],
      explanation: [
        "You can swap the numbers when you times! \ud83d\udd04",
        "5 \\times 8 = 40, so 8 \\times 5 = 40 too!",
        "The order does not matter! Cool, right? \ud83c\udf89"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>47 \\times 1</span>?",
      choices: ["1", "47", "48", "46"],
      answer: "47",
      hints: [
        "Times 1 means just one group.",
        "One group of 47 is still 47!",
        "47 \\times 1 = 47! Easy! \ud83c\udf1f"
      ],
      explanation: [
        "Any number times 1 stays the same! \ud83d\udc46",
        "One group of 47 is just 47.",
        "47 \\times 1 = 47! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>83 \\times 0</span>?",
      choices: ["0", "83", "1", "830"],
      answer: "0",
      hints: [
        "Zero groups means\u2026 nothing! \ud83d\ude2e",
        "If you have no groups, you have zero!",
        "Any number times 0 = 0! \ud83c\udf1f"
      ],
      explanation: [
        "Zero groups of anything is nothing! \ud83d\ude2e",
        "No bags, no apples! Zero!",
        "83 \\times 0 = 0! \u2b50"
      ]
    }
  ],

  // ── CHALLENGE (5 topics × 3 = 15 questions) ────────────────────────────
  challenge: [

    // --- Topic 1: Times tables (7s, 8s, 9s) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>7 \\times 8</span>?",
      choices: ["54", "56", "58", "48"],
      answer: "56",
      hints: [
        "Fun trick: 5, 6, 7, 8! \ud83c\udfb6",
        "56 = 7 \\times 8. Like counting up!",
        "7 \\times 8 = 56! Remember that song! \ud83c\udf1f"
      ],
      explanation: [
        "This is a tricky one! \ud83e\udde0",
        "Fun way to remember: 5, 6, 7, 8 \u2192 56 = 7 \\times 8!",
        "7 \\times 8 = 56! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>9 \\times 6</span>?",
      choices: ["48", "54", "56", "63"],
      answer: "54",
      hints: [
        "Try the 9s finger trick! \u270b Hold up 10 fingers.",
        "Put down finger #6. Count what\u2019s left!",
        "5 on one side, 4 on the other: 54! \ud83c\udf1f"
      ],
      explanation: [
        "Use your hands! \u270b Put down finger 6.",
        "You see 5 fingers, then 4 fingers.",
        "9 \\times 6 = 54! The finger trick works! \ud83c\udf89"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>8 \\times 8</span>?",
      choices: ["56", "62", "64", "72"],
      answer: "64",
      hints: [
        "8 \\times 8 is a fun one to know! \ud83e\udde0",
        "Double 8 is 16. Double 16 is 32. Double 32 is 64!",
        "8 \\times 8 = 64! \ud83c\udf1f"
      ],
      explanation: [
        "8 \\times 8 means 8 groups of 8.",
        "Think: 8 \\times 4 = 32, then double it!",
        "32 + 32 = 64. So 8 \\times 8 = 64! \u2b50"
      ]
    },

    // --- Topic 2: Two-digit × two-digit (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>12 \\times 15</span>?",
      choices: ["150", "170", "180", "192"],
      answer: "180",
      hints: [
        "Break 12 into 10 + 2. \ud83e\udde9",
        "10 \\times 15 = 150 and 2 \\times 15 = 30.",
        "150 + 30 = 180! \ud83c\udf89"
      ],
      explanation: [
        "Split 12 into 10 + 2.",
        "10 \\times 15 = 150, and 2 \\times 15 = 30.",
        "150 + 30 = 180! You\u2019re so smart! \ud83c\udf1f"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>14 \\times 13</span>?",
      choices: ["172", "178", "182", "186"],
      answer: "182",
      hints: [
        "Break 14 into 10 + 4. \ud83e\udde9",
        "10 \\times 13 = 130 and 4 \\times 13 = 52.",
        "130 + 52 = 182! \ud83c\udf1f"
      ],
      explanation: [
        "Split 14 into 10 + 4.",
        "10 \\times 13 = 130, and 4 \\times 13 = 52.",
        "130 + 52 = 182! Great thinking! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>11 \\times 16</span>?",
      choices: ["166", "170", "176", "186"],
      answer: "176",
      hints: [
        "Times 11 is a cool trick! \ud83d\udca1",
        "10 \\times 16 = 160. Then add one more 16.",
        "160 + 16 = 176! \ud83c\udf89"
      ],
      explanation: [
        "11 groups of 16 = 10 groups + 1 more group.",
        "10 \\times 16 = 160, and 1 \\times 16 = 16.",
        "160 + 16 = 176! \ud83c\udf1f"
      ]
    },

    // --- Topic 3: Missing factor (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>\\_ \\times 6 = 42</span>",
      choices: ["6", "7", "8", "9"],
      answer: "7",
      hints: [
        "What number times 6 makes 42? \ud83e\udd14",
        "Count by 6s: 6, 12, 18, 24, 30, 36, 42!",
        "That\u2019s 7 sixes! The answer is 7! \ud83c\udf1f"
      ],
      explanation: [
        "We need: ? \\times 6 = 42.",
        "Count by 6s up to 42. That\u2019s 7 jumps!",
        "7 \\times 6 = 42. Yes! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>9 \\times \\_ = 72</span>",
      choices: ["6", "7", "8", "9"],
      answer: "8",
      hints: [
        "9 times what number makes 72? \ud83e\udd14",
        "Count by 9s: 9, 18, 27, 36, 45, 54, 63, 72!",
        "That\u2019s 8 nines! The answer is 8! \ud83c\udf1f"
      ],
      explanation: [
        "We need: 9 \\times ? = 72.",
        "Count by 9s up to 72. That\u2019s 8 jumps!",
        "9 \\times 8 = 72. You got it! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>\\_ \\times 5 = 35</span>",
      choices: ["5", "6", "7", "8"],
      answer: "7",
      hints: [
        "What number times 5 makes 35? \ud83e\udd14",
        "Count by 5s: 5, 10, 15, 20, 25, 30, 35!",
        "That\u2019s 7 fives! The answer is 7! \ud83c\udf1f"
      ],
      explanation: [
        "We need: ? \\times 5 = 35.",
        "Count by 5s: 5, 10, 15, 20, 25, 30, 35.",
        "7 jumps! So 7 \\times 5 = 35. \u2705"
      ]
    },

    // --- Topic 4: Mental multiplication strategies (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Use a strategy to find <span class='math'>25 \\times 4</span>.",
      choices: ["75", "80", "100", "120"],
      answer: "100",
      hints: [
        "Think of money! \ud83d\udcb0 25 cents is a quarter.",
        "4 quarters make one dollar!",
        "25 \\times 4 = 100! Like $1.00! \ud83c\udf1f"
      ],
      explanation: [
        "Think of quarters! \ud83e\ude99\ud83e\ude99\ud83e\ude99\ud83e\ude99",
        "4 quarters = 1 dollar = 100 cents!",
        "25 \\times 4 = 100! \ud83d\udcb0"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>19 \\times 5</span>? (Hint: use a nearby friendly number.)",
      choices: ["85", "90", "95", "100"],
      answer: "95",
      hints: [
        "19 is almost 20! Start with 20 \\times 5. \ud83d\udca1",
        "20 \\times 5 = 100.",
        "Take away one 5: 100 - 5 = 95! \ud83c\udf1f"
      ],
      explanation: [
        "19 is one less than 20. \ud83d\udca1",
        "20 \\times 5 = 100. Take away one 5.",
        "100 - 5 = 95! Smart trick! \ud83c\udf89"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>50 \\times 6</span>?",
      choices: ["250", "300", "350", "400"],
      answer: "300",
      hints: [
        "Start easy: 5 \\times 6 = 30. \ud83d\udca1",
        "Now make it ten times bigger!",
        "30 \\times 10 = 300! So 50 \\times 6 = 300! \ud83c\udf1f"
      ],
      explanation: [
        "Think: 5 \\times 6 = 30.",
        "50 is 5 with a zero. Add that zero!",
        "300! So 50 \\times 6 = 300! \u2b50"
      ]
    },

    // --- Topic 5: Word problems (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A movie theater has <span class='math'>8</span> rows with <span class='math'>9</span> seats in each row. How many seats are there in total?",
      choices: ["63", "72", "81", "64"],
      answer: "72",
      hints: [
        "8 rows with 9 seats each. \ud83d\udcba",
        "8 groups of 9. What\u2019s 8 \\times 9?",
        "8 \\times 9 = 72 seats! \ud83c\udf1f"
      ],
      explanation: [
        "8 rows \\times 9 seats = total seats. \ud83d\udcba",
        "8 \\times 9 = 72.",
        "The theater has 72 seats! \ud83c\udfac"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A baker makes <span class='math'>12</span> cupcakes every hour. How many cupcakes does she make in <span class='math'>5</span> hours?",
      choices: ["50", "55", "60", "65"],
      answer: "60",
      hints: [
        "12 cupcakes each hour for 5 hours. \ud83e\uddc1",
        "12 \\times 5 = ?",
        "10\\times5=50, 2\\times5=10. 50+10=60! \ud83c\udf1f"
      ],
      explanation: [
        "12 cupcakes \\times 5 hours. \ud83e\uddc1",
        "12 \\times 5 = 60.",
        "She makes 60 yummy cupcakes! \ud83c\udf89"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Each notebook costs <span class='math'>3</span> coins. If Aria buys <span class='math'>7</span> notebooks, how many coins does she spend?",
      choices: ["10", "18", "21", "24"],
      answer: "21",
      hints: [
        "Each notebook is 3 coins. She buys 7. \ud83d\udcd3",
        "3 \\times 7 = ?",
        "3 \\times 7 = 21 coins! \ud83c\udf1f"
      ],
      explanation: [
        "3 coins for each of 7 notebooks. \ud83d\udcd3",
        "3 \\times 7 = 21.",
        "Aria spends 21 coins! \ud83e\ude99"
      ]
    }
  ],

  // ── BOSS (10 questions, difficulty 2-3) ─────────────────────────────────
  boss: [
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>9 \\times 7</span>?",
      choices: ["54", "56", "63", "72"],
      answer: "63",
      hints: [
        "Use your hands! \u270b Put down finger 7.",
        "You see 6 fingers, then 3 fingers.",
        "6 and 3 makes 63! \ud83c\udf1f"
      ],
      explanation: [
        "9 \\times 7: hold up 10 fingers. \u270b",
        "Put finger 7 down. 6 on left, 3 on right.",
        "9 \\times 7 = 63! The finger trick is awesome! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>24 \\times 5</span>?",
      choices: ["100", "110", "120", "130"],
      answer: "120",
      hints: [
        "Here\u2019s a cool trick for times 5! \ud83d\udca1",
        "Cut 24 in half: 24 \u00f7 2 = 12.",
        "Now times 10: 12 \\times 10 = 120! \ud83c\udf1f"
      ],
      explanation: [
        "Times 5 trick: cut in half, then times 10!",
        "Half of 24 = 12. Then 12 \\times 10 = 120.",
        "24 \\times 5 = 120! \ud83c\udf89"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>13 \\times 12</span>?",
      choices: ["144", "148", "152", "156"],
      answer: "156",
      hints: [
        "Break 13 into 10 + 3. \ud83e\udde9",
        "10 \\times 12 = 120 and 3 \\times 12 = 36.",
        "120 + 36 = 156! \ud83c\udf1f"
      ],
      explanation: [
        "Split 13 into 10 + 3. \ud83e\udde9",
        "10 \\times 12 = 120, and 3 \\times 12 = 36.",
        "120 + 36 = 156! Amazing! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>\\_ \\times 8 = 56</span>",
      choices: ["6", "7", "8", "9"],
      answer: "7",
      hints: [
        "What times 8 makes 56? \ud83e\udd14",
        "Remember: 5, 6, 7, 8 \u2192 56 = 7 \\times 8!",
        "The answer is 7! \ud83c\udf1f"
      ],
      explanation: [
        "We need: ? \\times 8 = 56.",
        "Think: 7 \\times 8 = 56!",
        "The missing number is 7! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A parking lot has <span class='math'>6</span> rows with <span class='math'>11</span> spaces each. How many parking spaces?",
      choices: ["60", "66", "72", "77"],
      answer: "66",
      hints: [
        "6 rows of 11 parking spots. \ud83d\ude97",
        "6 \\times 11: think 6 \\times 10 + 6 \\times 1.",
        "60 + 6 = 66! \ud83c\udf1f"
      ],
      explanation: [
        "6 \\times 11 = 6 \\times 10 + 6 \\times 1. \ud83d\ude97",
        "60 + 6 = 66.",
        "There are 66 parking spaces! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>15 \\times 15</span>?",
      choices: ["200", "210", "215", "225"],
      answer: "225",
      hints: [
        "Break 15 into 10 + 5. \ud83e\udde9",
        "15 \\times 10 = 150 and 15 \\times 5 = 75.",
        "150 + 75 = 225! You\u2019re a star! \ud83c\udf1f"
      ],
      explanation: [
        "Split: 15 \\times 15 = 15 \\times 10 + 15 \\times 5.",
        "150 + 75 = 225.",
        "15 \\times 15 = 225! Great work! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which multiplication property is shown? <span class='math'>4 \\times (3 \\times 2) = (4 \\times 3) \\times 2</span>",
      choices: ["Commutative", "Associative", "Distributive", "Identity"],
      answer: "Associative",
      hints: [
        "The numbers stay in the same order. \ud83d\udd0d",
        "Only the grouping (the brackets) moved!",
        "Changing the groups is called Associative. \ud83c\udf1f"
      ],
      explanation: [
        "The numbers are in the same order!",
        "Only the brackets moved around.",
        "That\u2019s the Associative rule! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A dragon has <span class='math'>4</span> legs. How many legs do <span class='math'>9</span> dragons have?",
      choices: ["32", "36", "40", "44"],
      answer: "36",
      hints: [
        "Each dragon has 4 legs. \ud83d\udc09",
        "9 dragons means 9 groups of 4.",
        "4 \\times 9 = 36 legs! \ud83c\udf1f"
      ],
      explanation: [
        "4 legs on each dragon \\times 9 dragons. \ud83d\udc09",
        "4 \\times 9 = 36.",
        "9 dragons have 36 legs! Wow! \ud83d\udd25"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>25 \\times 8</span>?",
      choices: ["175", "190", "200", "225"],
      answer: "200",
      hints: [
        "Think of money! 25 cents is a quarter. \ud83e\ude99",
        "25 \\times 4 = 100. That\u2019s one dollar!",
        "Now double it: 100 \\times 2 = 200! \ud83c\udf1f"
      ],
      explanation: [
        "Break 8 into 4 \\times 2. \ud83e\udde9",
        "25 \\times 4 = 100 (like 4 quarters!).",
        "100 \\times 2 = 200! \ud83d\udcb0"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A school orders <span class='math'>16</span> boxes of pencils. Each box has <span class='math'>12</span> pencils. How many pencils is that?",
      choices: ["172", "182", "192", "202"],
      answer: "192",
      hints: [
        "16 boxes with 12 pencils each. \u270f\ufe0f",
        "16 \\times 10 = 160 and 16 \\times 2 = 32.",
        "160 + 32 = 192 pencils! \ud83c\udf1f"
      ],
      explanation: [
        "16 \\times 12: split 12 into 10 + 2. \u270f\ufe0f",
        "16 \\times 10 = 160, and 16 \\times 2 = 32.",
        "160 + 32 = 192 pencils! \u2b50"
      ]
    }
  ]
};


// ── World 4: Division Den ───────────────────────────────────────────────────
WORLDS[4].pool = {

  // ── TUTORIAL (5 topics × 3 = 15 questions) ──────────────────────────────
  tutorial: [

    // --- Topic 1: Division as sharing equally (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "You have <span class='math'>12</span> cookies and share them equally among <span class='math'>3</span> friends. How many cookies does each friend get?",
      choices: ["3", "4", "5", "6"],
      answer: "4",
      hints: [
        "Sharing means giving the same to each! \ud83c\udf6a",
        "Pass out 12 cookies to 3 friends evenly.",
        "Each friend gets 4 cookies! \ud83c\udf1f"
      ],
      explanation: [
        "Share 12 cookies with 3 friends. \ud83c\udf6a\ud83c\udf6a\ud83c\udf6a\ud83c\udf6a",
        "12 split into 3 groups = 4 each.",
        "Each friend gets 4 cookies! Yum! \ud83c\udf89"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "There are <span class='math'>10</span> stickers shared equally between <span class='math'>2</span> children. How many stickers does each child get?",
      choices: ["3", "4", "5", "6"],
      answer: "5",
      hints: [
        "Split 10 stickers between 2 kids. \u2b50",
        "Give one to you, one to me\u2026 keep going!",
        "Each child gets 5 stickers! \ud83c\udf1f"
      ],
      explanation: [
        "10 stickers shared with 2 kids. \u2b50\u2b50\u2b50\u2b50\u2b50",
        "10 split in half = 5 each.",
        "Each child gets 5 stickers! \ud83c\udf89"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A teacher has <span class='math'>20</span> pencils and puts them into <span class='math'>4</span> equal groups. How many pencils in each group?",
      choices: ["4", "5", "6", "7"],
      answer: "5",
      hints: [
        "Split 20 pencils into 4 groups. \u270f\ufe0f",
        "Think: 4 times what = 20?",
        "4 \\times 5 = 20! So 5 in each group! \ud83c\udf1f"
      ],
      explanation: [
        "20 pencils in 4 equal piles. \u270f\ufe0f",
        "4 \\times 5 = 20.",
        "So each group gets 5 pencils! \u2b50"
      ]
    },

    // --- Topic 2: Basic division facts (÷2, ÷5, ÷10) (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>16 \\div 2</span>?",
      choices: ["6", "7", "8", "9"],
      answer: "8",
      hints: [
        "Sharing by 2 means cutting in half! \u2702\ufe0f",
        "What\u2019s half of 16?",
        "Half of 16 is 8! \ud83c\udf1f"
      ],
      explanation: [
        "16 split in half. \u2702\ufe0f",
        "Half of 16 = 8.",
        "16 \\div 2 = 8! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>45 \\div 5</span>?",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "Count by 5s to get to 45! \ud83d\udd90\ufe0f",
        "5, 10, 15, 20, 25, 30, 35, 40, 45!",
        "That\u2019s 9 jumps! So 45 \\div 5 = 9! \ud83c\udf1f"
      ],
      explanation: [
        "How many 5s make 45? \ud83d\udd90\ufe0f",
        "Count by 5s: you jump 9 times to reach 45.",
        "45 \\div 5 = 9! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>70 \\div 10</span>?",
      choices: ["5", "6", "7", "8"],
      answer: "7",
      hints: [
        "Sharing by 10? Just drop the zero! \ud83d\udca1",
        "Take the 0 off the end of 70.",
        "70 without the 0 is 7! \ud83c\udf1f"
      ],
      explanation: [
        "When you share by 10, remove the zero!",
        "70 \u2192 take off the 0 \u2192 7!",
        "70 \\div 10 = 7! Easy peasy! \u2b50"
      ]
    },

    // --- Topic 3: Division facts (÷3, ÷4, ÷6) (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>18 \\div 3</span>?",
      choices: ["4", "5", "6", "7"],
      answer: "6",
      hints: [
        "How many groups of 3 make 18? \ud83e\udd14",
        "Count by 3s: 3, 6, 9, 12, 15, 18!",
        "That\u2019s 6 jumps! So 18 \\div 3 = 6! \ud83c\udf1f"
      ],
      explanation: [
        "How many 3s fit inside 18?",
        "Count by 3s: 3, 6, 9, 12, 15, 18. Six jumps!",
        "18 \\div 3 = 6! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>36 \\div 4</span>?",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "Think: 4 times what = 36? \ud83e\udd14",
        "4 \\times 9 = 36!",
        "So 36 \\div 4 = 9! \ud83c\udf1f"
      ],
      explanation: [
        "Flip it around: 4 \\times ? = 36.",
        "4 \\times 9 = 36!",
        "36 \\div 4 = 9! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>48 \\div 6</span>?",
      choices: ["6", "7", "8", "9"],
      answer: "8",
      hints: [
        "Think: 6 times what = 48? \ud83e\udd14",
        "6 \\times 8 = 48!",
        "So 48 \\div 6 = 8! \ud83c\udf1f"
      ],
      explanation: [
        "Flip it: 6 \\times ? = 48.",
        "6 \\times 8 = 48!",
        "48 \\div 6 = 8! You\u2019re doing great! \u2b50"
      ]
    },

    // --- Topic 4: Division with remainders (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>17 \\div 5</span>?",
      choices: ["3 R 1", "3 R 2", "3 R 3", "4 R 2"],
      answer: "3 R 2",
      hints: [
        "5 goes into 17 how many times? \ud83e\udd14",
        "5 \\times 3 = 15. That fits! 17 - 15 = 2 left over.",
        "3 with 2 left over! 3 R 2! \ud83c\udf1f"
      ],
      explanation: [
        "5 \\times 3 = 15. That\u2019s close to 17! \ud83c\udf6a",
        "17 - 15 = 2 left over.",
        "17 \\div 5 = 3 R 2! (R means \u201cleft over\u201d) \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>23 \\div 4</span>?",
      choices: ["5 R 1", "5 R 2", "5 R 3", "6 R 1"],
      answer: "5 R 3",
      hints: [
        "4 \\times 5 = 20. That fits in 23! \ud83d\udca1",
        "4 \\times 6 = 24. Too big!",
        "23 - 20 = 3 left over. So 5 R 3! \ud83c\udf1f"
      ],
      explanation: [
        "4 fits into 23 five times: 4 \\times 5 = 20.",
        "23 - 20 = 3 left over.",
        "23 \\div 4 = 5 R 3! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>29 \\div 6</span>?",
      choices: ["4 R 3", "4 R 5", "5 R 1", "5 R 2"],
      answer: "4 R 5",
      hints: [
        "6 \\times 4 = 24. That fits in 29! \ud83d\udca1",
        "6 \\times 5 = 30. Too big!",
        "29 - 24 = 5 left over. So 4 R 5! \ud83c\udf1f"
      ],
      explanation: [
        "6 fits into 29 four times: 6 \\times 4 = 24.",
        "29 - 24 = 5 left over.",
        "29 \\div 6 = 4 R 5! \u2b50"
      ]
    },

    // --- Topic 5: Relating multiplication and division (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "If <span class='math'>7 \\times 8 = 56</span>, what is <span class='math'>56 \\div 8</span>?",
      choices: ["6", "7", "8", "9"],
      answer: "7",
      hints: [
        "Times and sharing are opposites! \ud83d\udd04",
        "If 7 \\times 8 = 56, flip it around!",
        "56 \\div 8 = 7! \ud83c\udf1f"
      ],
      explanation: [
        "Times and sharing undo each other! \ud83d\udd04",
        "7 \\times 8 = 56, so 56 \\div 8 = 7.",
        "They\u2019re a number family: 7, 8, and 56! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which multiplication fact helps solve <span class='math'>63 \\div 9</span>?",
      choices: ["9 \\times 6 = 54", "9 \\times 7 = 63", "9 \\times 8 = 72", "9 \\times 9 = 81"],
      answer: "9 \\times 7 = 63",
      hints: [
        "Think: 9 times what = 63? \ud83e\udd14",
        "Try it: 9 \\times 7 = 63. Yes!",
        "So 63 \\div 9 = 7! \ud83c\udf1f"
      ],
      explanation: [
        "To share, think about times tables! \ud83d\udca1",
        "9 \\times 7 = 63, so 63 \\div 9 = 7.",
        "Times tables help with sharing! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Complete the fact family: <span class='math'>5 \\times 9 = 45</span>, <span class='math'>9 \\times 5 = 45</span>, <span class='math'>45 \\div 5 = 9</span>, <span class='math'>45 \\div 9 = \\_</span>",
      choices: ["4", "5", "6", "9"],
      answer: "5",
      hints: [
        "A number family uses the same 3 numbers. \ud83c\udfe0",
        "The numbers are 5, 9, and 45.",
        "45 \\div 9 = 5! \ud83c\udf1f"
      ],
      explanation: [
        "This family has 5, 9, and 45. \ud83c\udfe0",
        "45 \\div 9 gives us the other number: 5!",
        "45 \\div 9 = 5! \u2b50"
      ]
    }
  ],

  // ── CHALLENGE (5 topics × 3 = 15 questions) ────────────────────────────
  challenge: [

    // --- Topic 1: Long division (2-digit ÷ 1-digit) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>84 \\div 7</span>?",
      choices: ["11", "12", "13", "14"],
      answer: "12",
      hints: [
        "Think: 7 times what = 84? \ud83e\udd14",
        "7 \\times 12 = 84!",
        "So 84 \\div 7 = 12! \ud83c\udf1f"
      ],
      explanation: [
        "7 \\times 10 = 70. Still need 84 - 70 = 14 more.",
        "7 \\times 2 = 14. So 10 + 2 = 12!",
        "84 \\div 7 = 12! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>96 \\div 8</span>?",
      choices: ["11", "12", "13", "14"],
      answer: "12",
      hints: [
        "Think: 8 times what = 96? \ud83e\udd14",
        "8 \\times 12 = 96!",
        "So 96 \\div 8 = 12! \ud83c\udf1f"
      ],
      explanation: [
        "8 \\times 10 = 80. Still need 96 - 80 = 16.",
        "8 \\times 2 = 16. So 10 + 2 = 12!",
        "96 \\div 8 = 12! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>78 \\div 6</span>?",
      choices: ["11", "12", "13", "14"],
      answer: "13",
      hints: [
        "Think: 6 times what = 78? \ud83e\udd14",
        "6 \\times 10 = 60. Still need 78 - 60 = 18.",
        "6 \\times 3 = 18. So 10 + 3 = 13! \ud83c\udf1f"
      ],
      explanation: [
        "6 \\times 10 = 60. Left over: 78 - 60 = 18.",
        "6 \\times 3 = 18. Nothing left!",
        "78 \\div 6 = 13! Great job! \u2b50"
      ]
    },

    // --- Topic 2: Division facts (÷7, ÷8, ÷9) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>49 \\div 7</span>?",
      choices: ["6", "7", "8", "9"],
      answer: "7",
      hints: [
        "Think: 7 times what = 49? \ud83e\udd14",
        "7 \\times 7 = 49!",
        "49 \\div 7 = 7! \ud83c\udf1f"
      ],
      explanation: [
        "7 \\times 7 = 49. Same number twice! \ud83c\udfb2",
        "So 49 \\div 7 = 7.",
        "49 \\div 7 = 7! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>72 \\div 8</span>?",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "Think: 8 times what = 72? \ud83e\udd14",
        "8 \\times 9 = 72!",
        "72 \\div 8 = 9! \ud83c\udf1f"
      ],
      explanation: [
        "Use your times table: 8 \\times 9 = 72.",
        "So 72 \\div 8 = 9!",
        "72 \\div 8 = 9! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>81 \\div 9</span>?",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "Think: 9 times what = 81? \ud83e\udd14",
        "9 \\times 9 = 81!",
        "81 \\div 9 = 9! \ud83c\udf1f"
      ],
      explanation: [
        "9 \\times 9 = 81. Same number twice! \ud83c\udfb2",
        "So 81 \\div 9 = 9.",
        "81 \\div 9 = 9! \u2b50"
      ]
    },

    // --- Topic 3: Missing dividend/divisor (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>\\_ \\div 4 = 8</span>",
      choices: ["24", "28", "32", "36"],
      answer: "32",
      hints: [
        "Something shared by 4 = 8. \ud83e\udd14",
        "Go backwards! 8 \\times 4 = ?",
        "8 \\times 4 = 32! The answer is 32! \ud83c\udf1f"
      ],
      explanation: [
        "To find what was shared, times it back!",
        "8 \\times 4 = 32.",
        "Check: 32 \\div 4 = 8. Yes! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>54 \\div \\_ = 6</span>",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "54 shared into some groups = 6 each. \ud83e\udd14",
        "Think: 54 \\div 6 = ?",
        "54 \\div 6 = 9! The missing number is 9! \ud83c\udf1f"
      ],
      explanation: [
        "How many groups of 6 fit in 54?",
        "54 \\div 6 = 9.",
        "Check: 54 \\div 9 = 6. Yes! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>\\_ \\div 7 = 9</span>",
      choices: ["54", "56", "63", "72"],
      answer: "63",
      hints: [
        "Something shared by 7 = 9. \ud83e\udd14",
        "Go backwards! 9 \\times 7 = ?",
        "9 \\times 7 = 63! The answer is 63! \ud83c\udf1f"
      ],
      explanation: [
        "To find the big number, times it back!",
        "9 \\times 7 = 63.",
        "Check: 63 \\div 7 = 9. Yes! \u2705"
      ]
    },

    // --- Topic 4: Divisibility rules (by 2, 5, 10) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Which number is divisible by <span class='math'>2</span>?",
      choices: ["33", "47", "58", "71"],
      answer: "58",
      hints: [
        "A number shares evenly by 2 if it\u2019s even!",
        "Even numbers end in 0, 2, 4, 6, or 8.",
        "58 ends in 8. That\u2019s even! \ud83c\udf1f"
      ],
      explanation: [
        "Can you share it by 2 with nothing left?",
        "Look at the last number: 33\u21927, 47\u21927, 58\u21928, 71\u21921.",
        "58 ends in 8 (even!). It shares by 2! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which number is divisible by <span class='math'>5</span>?",
      choices: ["42", "53", "65", "78"],
      answer: "65",
      hints: [
        "Numbers that share by 5 end in 0 or 5!",
        "Check each last number.",
        "65 ends in 5! That\u2019s the one! \ud83c\udf1f"
      ],
      explanation: [
        "Shares evenly by 5? Look at the end!",
        "Must end in 0 or 5.",
        "65 ends in 5. So yes, 65 shares by 5! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which number is divisible by both <span class='math'>2</span> and <span class='math'>5</span>?",
      choices: ["25", "34", "50", "65"],
      answer: "50",
      hints: [
        "Must share by 2 (even) AND by 5 (ends in 0 or 5).",
        "What number is even AND ends in 0 or 5?",
        "50 ends in 0! Even and ends in 0! \ud83c\udf1f"
      ],
      explanation: [
        "Shares by 2 = even. Shares by 5 = ends in 0 or 5.",
        "To do both, it must end in 0!",
        "50 ends in 0. It works for both! \u2b50"
      ]
    },

    // --- Topic 5: Word problems (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A dragon has <span class='math'>42</span> gold coins and wants to split them equally into <span class='math'>6</span> treasure chests. How many coins in each chest?",
      choices: ["6", "7", "8", "9"],
      answer: "7",
      hints: [
        "Share 42 coins into 6 chests. \ud83d\udc09\ud83d\udcb0",
        "42 shared by 6 = ?",
        "42 \\div 6 = 7 coins each! \ud83c\udf1f"
      ],
      explanation: [
        "42 coins split into 6 chests. \ud83e\uddf3\ud83d\udcb0",
        "42 \\div 6 = 7.",
        "Each chest gets 7 gold coins! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "There are <span class='math'>35</span> students going on a field trip. Each van holds <span class='math'>8</span> students. How many vans are needed?",
      choices: ["4", "5", "6", "7"],
      answer: "5",
      hints: [
        "35 kids need rides. Each van holds 8. \ud83d\ude90",
        "4 vans hold 32 kids. 3 kids still need a ride!",
        "We need 5 vans so no one is left behind! \ud83c\udf1f"
      ],
      explanation: [
        "35 \\div 8 = 4 with 3 left over. \ud83d\ude90",
        "4 vans fit 32 kids. 3 kids still need a van!",
        "Round up! We need 5 vans! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A baker has <span class='math'>96</span> muffins to pack into boxes of <span class='math'>8</span>. How many full boxes can she make?",
      choices: ["10", "11", "12", "13"],
      answer: "12",
      hints: [
        "96 muffins, 8 in each box. \ud83e\uddc1",
        "8 \\times 12 = 96. Perfect fit!",
        "She makes 12 full boxes! \ud83c\udf1f"
      ],
      explanation: [
        "96 \\div 8 = 12 with nothing left over!",
        "8 \\times 12 = 96. \ud83e\uddc1",
        "She fills exactly 12 boxes! \u2b50"
      ]
    }
  ],

  // ── BOSS (10 questions, difficulty 2-3) ─────────────────────────────────
  boss: [
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>56 \\div 7</span>?",
      choices: ["6", "7", "8", "9"],
      answer: "8",
      hints: [
        "Think: 7 times what = 56? \ud83e\udd14",
        "7 \\times 8 = 56!",
        "56 \\div 7 = 8! \ud83c\udf1f"
      ],
      explanation: [
        "Use your times table: 7 \\times 8 = 56.",
        "So 56 \\div 7 = 8!",
        "56 \\div 7 = 8! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>91 \\div 7</span>?",
      choices: ["11", "12", "13", "14"],
      answer: "13",
      hints: [
        "7 \\times 10 = 70. Need more! \ud83e\udd14",
        "91 - 70 = 21 left. 7 \\times 3 = 21!",
        "10 + 3 = 13! So 91 \\div 7 = 13! \ud83c\udf1f"
      ],
      explanation: [
        "7 \\times 10 = 70. Left over: 91 - 70 = 21.",
        "7 \\times 3 = 21. So 10 + 3 = 13!",
        "91 \\div 7 = 13! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>38 \\div 5</span>?",
      choices: ["7 R 1", "7 R 2", "7 R 3", "8 R 2"],
      answer: "7 R 3",
      hints: [
        "5 \\times 7 = 35. Close to 38! \ud83d\udca1",
        "5 \\times 8 = 40. Too much!",
        "38 - 35 = 3 left over. 7 R 3! \ud83c\udf1f"
      ],
      explanation: [
        "5 \\times 7 = 35. Left over: 38 - 35 = 3.",
        "5 \\times 8 = 40 is too big!",
        "38 \\div 5 = 7 R 3! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>\\_ \\div 6 = 12</span>",
      choices: ["66", "68", "72", "78"],
      answer: "72",
      hints: [
        "Something shared by 6 = 12. \ud83e\udd14",
        "Go backwards! 12 \\times 6 = ?",
        "12 \\times 6 = 72! That\u2019s it! \ud83c\udf1f"
      ],
      explanation: [
        "To find the big number, times it back!",
        "12 \\times 6 = 72.",
        "Check: 72 \\div 6 = 12. Yes! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>108 \\div 9</span>?",
      choices: ["10", "11", "12", "13"],
      answer: "12",
      hints: [
        "9 \\times 10 = 90. Need more! \ud83e\udd14",
        "108 - 90 = 18 left. 9 \\times 2 = 18!",
        "10 + 2 = 12! So 108 \\div 9 = 12! \ud83c\udf1f"
      ],
      explanation: [
        "9 \\times 10 = 90. Left over: 108 - 90 = 18.",
        "9 \\times 2 = 18. So 10 + 2 = 12!",
        "108 \\div 9 = 12! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A school has <span class='math'>64</span> students split into <span class='math'>8</span> equal teams. How many students per team?",
      choices: ["6", "7", "8", "9"],
      answer: "8",
      hints: [
        "64 kids in 8 teams. \ud83c\udfc0",
        "8 \\times 8 = 64!",
        "Each team has 8 students! \ud83c\udf1f"
      ],
      explanation: [
        "64 \\div 8 = 8. \ud83c\udfc0",
        "8 \\times 8 = 64. Same number twice!",
        "Each team gets 8 students! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Which number is divisible by <span class='math'>2</span>, <span class='math'>5</span>, and <span class='math'>10</span>?",
      choices: ["35", "42", "55", "90"],
      answer: "90",
      hints: [
        "Shares by 10 means it ends in 0!",
        "If it ends in 0, it also shares by 2 and 5!",
        "90 ends in 0! That\u2019s the one! \ud83c\udf1f"
      ],
      explanation: [
        "Ends in 0 = shares by 10, 5, AND 2!",
        "Only 90 ends in 0.",
        "90 shares evenly by 2, 5, and 10! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "There are <span class='math'>50</span> apples. Each basket holds <span class='math'>7</span>. How many baskets are completely filled?",
      choices: ["5", "6", "7", "8"],
      answer: "7",
      hints: [
        "50 apples, 7 in each basket. \ud83c\udf4e\ud83e\udea3",
        "7 \\times 7 = 49. One apple left over!",
        "7 baskets are full! The last apple waits. \ud83c\udf1f"
      ],
      explanation: [
        "50 \\div 7 = 7 with 1 left over. \ud83c\udf4e",
        "7 full baskets use 49 apples. 1 apple is extra.",
        "7 baskets are completely filled! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Find the missing number: <span class='math'>\\_ \\div 8 = 11</span> remainder <span class='math'>5</span>",
      choices: ["88", "89", "91", "93"],
      answer: "93",
      hints: [
        "Think backwards! 8 \\times 11 = 88. \ud83e\udd14",
        "Then add the 5 left over!",
        "88 + 5 = 93! That\u2019s the answer! \ud83c\udf1f"
      ],
      explanation: [
        "Start with 8 \\times 11 = 88.",
        "Add the left over part: 88 + 5 = 93.",
        "Check: 93 \\div 8 = 11 R 5. Yes! \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A farmer has <span class='math'>144</span> eggs. He packs them into cartons of <span class='math'>12</span>. How many cartons does he fill?",
      choices: ["10", "11", "12", "13"],
      answer: "12",
      hints: [
        "144 eggs, 12 in each carton. \ud83e\udd5a",
        "12 \\times 12 = 144! Perfect fit!",
        "He fills 12 cartons! \ud83c\udf1f"
      ],
      explanation: [
        "144 \\div 12 = 12. No eggs left over! \ud83e\udd5a",
        "12 \\times 12 = 144.",
        "He fills exactly 12 cartons! \u2b50"
      ]
    }
  ]
};


// ── World 5: Fraction Forest ────────────────────────────────────────────────
WORLDS[5].pool = {

  // ── TUTORIAL (5 topics × 3 = 15 questions) ──────────────────────────────
  tutorial: [

    // --- Topic 1: What is a fraction? (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "A pizza is cut into <span class='math'>4</span> equal slices. You eat <span class='math'>1</span> slice. What fraction of the pizza did you eat?",
      choices: ["\\frac{1}{2}", "\\frac{1}{3}", "\\frac{1}{4}", "\\frac{1}{5}"],
      answer: "\\frac{1}{4}",
      hints: [
        "The pizza has 4 equal slices. \ud83c\udf55",
        "You ate 1 slice out of 4.",
        "That\u2019s \\frac{1}{4} of the pizza! \ud83c\udf1f"
      ],
      explanation: [
        "4 slices total, you ate 1. \ud83c\udf55",
        "1 out of 4 = \\frac{1}{4}.",
        "You ate \\frac{1}{4} of the pizza! Yum! \ud83c\udf89"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A chocolate bar has <span class='math'>8</span> equal pieces. You eat <span class='math'>3</span> pieces. What fraction did you eat?",
      choices: ["\\frac{3}{5}", "\\frac{3}{8}", "\\frac{5}{8}", "\\frac{8}{3}"],
      answer: "\\frac{3}{8}",
      hints: [
        "8 pieces total. You ate 3 pieces. \ud83c\udf6b",
        "Put what you ate on top, total on bottom.",
        "\\frac{3}{8}! \ud83c\udf1f"
      ],
      explanation: [
        "8 pieces total, you ate 3. \ud83c\udf6b",
        "That\u2019s \\frac{3}{8}.",
        "You ate \\frac{3}{8} of the chocolate! \ud83c\udf89"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A garden is split into <span class='math'>6</span> equal sections. <span class='math'>2</span> sections have flowers. What fraction of the garden has flowers?",
      choices: ["\\frac{1}{6}", "\\frac{2}{6}", "\\frac{3}{6}", "\\frac{4}{6}"],
      answer: "\\frac{2}{6}",
      hints: [
        "6 sections total. 2 have flowers. \ud83c\udf3b",
        "Flower parts on top, total on bottom.",
        "\\frac{2}{6}! \ud83c\udf1f"
      ],
      explanation: [
        "2 out of 6 parts have flowers. \ud83c\udf3b\ud83c\udf3b",
        "That\u2019s \\frac{2}{6}.",
        "\\frac{2}{6} of the garden has flowers! \ud83c\udf3a"
      ]
    },

    // --- Topic 2: Naming fractions (numerator/denominator) (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "In the fraction <span class='math'>\\frac{3}{5}</span>, what is the numerator?",
      choices: ["2", "3", "5", "8"],
      answer: "3",
      hints: [
        "The top number is how many parts you have.",
        "Look at the top of \\frac{3}{5}. \ud83d\udc46",
        "The top number is 3! \ud83c\udf1f"
      ],
      explanation: [
        "A fraction has a top and a bottom number.",
        "In \\frac{3}{5}, the top number is 3.",
        "The top tells how many pieces you have! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "In the fraction <span class='math'>\\frac{7}{10}</span>, what is the denominator?",
      choices: ["3", "7", "10", "17"],
      answer: "10",
      hints: [
        "The bottom number tells how many equal pieces.",
        "Look at the bottom of \\frac{7}{10}. \ud83d\udc47",
        "The bottom number is 10! \ud83c\udf1f"
      ],
      explanation: [
        "The bottom number tells the total pieces.",
        "In \\frac{7}{10}, the bottom is 10.",
        "10 equal pieces in the whole thing! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which fraction means 'two out of five equal parts'?",
      choices: ["\\frac{5}{2}", "\\frac{2}{5}", "\\frac{2}{3}", "\\frac{5}{5}"],
      answer: "\\frac{2}{5}",
      hints: [
        "How many parts do you have? 2! That\u2019s the top.",
        "How many total parts? 5! That\u2019s the bottom.",
        "2 on top, 5 on bottom = \\frac{2}{5}! \ud83c\udf1f"
      ],
      explanation: [
        "2 parts out of 5 total parts.",
        "2 goes on top, 5 goes on bottom.",
        "\\frac{2}{5} is the answer! \u2b50"
      ]
    },

    // --- Topic 3: Equivalent fractions (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Which fraction is equivalent to <span class='math'>\\frac{1}{2}</span>?",
      choices: ["\\frac{2}{3}", "\\frac{2}{4}", "\\frac{3}{4}", "\\frac{1}{4}"],
      answer: "\\frac{2}{4}",
      hints: [
        "Same amount, just more pieces! \ud83c\udf55",
        "Cut a half pizza into 2 more slices.",
        "\\frac{1}{2} = \\frac{2}{4}! Same amount of pizza! \ud83c\udf1f"
      ],
      explanation: [
        "\\frac{1}{2} and \\frac{2}{4} are the same size! \ud83c\udf55",
        "If you cut each half into 2, you get fourths.",
        "\\frac{1}{2} = \\frac{2}{4}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which fraction is equivalent to <span class='math'>\\frac{2}{3}</span>?",
      choices: ["\\frac{3}{4}", "\\frac{4}{6}", "\\frac{4}{9}", "\\frac{6}{8}"],
      answer: "\\frac{4}{6}",
      hints: [
        "Double both top and bottom of \\frac{2}{3}! \ud83d\udca1",
        "2 \\times 2 = 4 on top. 3 \\times 2 = 6 on bottom.",
        "\\frac{4}{6}! Same amount, more pieces! \ud83c\udf1f"
      ],
      explanation: [
        "Times top and bottom by the same number!",
        "2 \\times 2 = 4, and 3 \\times 2 = 6.",
        "\\frac{2}{3} = \\frac{4}{6}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Fill in the blank: <span class='math'>\\frac{3}{4} = \\frac{\\_}{8}</span>",
      choices: ["4", "5", "6", "7"],
      answer: "6",
      hints: [
        "The bottom went from 4 to 8. That\u2019s times 2! \ud83d\udca1",
        "Do the same to the top: 3 \\times 2.",
        "3 \\times 2 = 6! \ud83c\udf1f"
      ],
      explanation: [
        "Bottom: 4 \\times 2 = 8.",
        "Top must also times 2: 3 \\times 2 = 6.",
        "\\frac{3}{4} = \\frac{6}{8}! \u2b50"
      ]
    },

    // --- Topic 4: Comparing fractions (same denominator) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Which is greater: <span class='math'>\\frac{3}{7}</span> or <span class='math'>\\frac{5}{7}</span>?",
      choices: ["\\frac{3}{7}", "\\frac{5}{7}", "They are equal", "Cannot tell"],
      answer: "\\frac{5}{7}",
      hints: [
        "Same size pieces (sevenths). \ud83c\udf55",
        "Who has more pieces? 3 or 5?",
        "5 is more! \\frac{5}{7} is bigger! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces, just count them!",
        "5 pieces is more than 3 pieces.",
        "\\frac{5}{7} > \\frac{3}{7}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which is smaller: <span class='math'>\\frac{2}{9}</span> or <span class='math'>\\frac{7}{9}</span>?",
      choices: ["\\frac{2}{9}", "\\frac{7}{9}", "They are equal", "Cannot tell"],
      answer: "\\frac{2}{9}",
      hints: [
        "Same size pieces (ninths). \ud83c\udf55",
        "Who has fewer pieces? 2 or 7?",
        "2 is less! \\frac{2}{9} is smaller! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces! Just count them.",
        "2 pieces is less than 7 pieces.",
        "\\frac{2}{9} is smaller! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Put these fractions in order from smallest to largest: <span class='math'>\\frac{4}{5}, \\frac{1}{5}, \\frac{3}{5}</span>",
      choices: [
        "\\frac{1}{5}, \\frac{3}{5}, \\frac{4}{5}",
        "\\frac{4}{5}, \\frac{3}{5}, \\frac{1}{5}",
        "\\frac{3}{5}, \\frac{1}{5}, \\frac{4}{5}",
        "\\frac{1}{5}, \\frac{4}{5}, \\frac{3}{5}"
      ],
      answer: "\\frac{1}{5}, \\frac{3}{5}, \\frac{4}{5}",
      hints: [
        "Same size pieces (fifths). \ud83c\udf55",
        "Just put the top numbers in order: 1, 3, 4.",
        "\\frac{1}{5}, \\frac{3}{5}, \\frac{4}{5}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces! Sort by how many you have.",
        "1 piece, then 3, then 4.",
        "\\frac{1}{5}, \\frac{3}{5}, \\frac{4}{5}! \u2b50"
      ]
    },

    // --- Topic 5: Fractions on a number line (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "On a number line from 0 to 1, divided into <span class='math'>4</span> equal parts, which fraction is at the second mark?",
      choices: ["\\frac{1}{4}", "\\frac{2}{4}", "\\frac{3}{4}", "\\frac{4}{4}"],
      answer: "\\frac{2}{4}",
      hints: [
        "The line has 4 equal jumps. \ud83d\udccd",
        "First mark = \\frac{1}{4}. Second mark = ?",
        "Second mark = \\frac{2}{4}! That\u2019s also \\frac{1}{2}! \ud83c\udf1f"
      ],
      explanation: [
        "0 to 1 split into 4 parts. \ud83d\udccd",
        "Jump 1 = \\frac{1}{4}, Jump 2 = \\frac{2}{4}.",
        "\\frac{2}{4} is the same as \\frac{1}{2}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "On a number line from 0 to 1 divided into <span class='math'>3</span> equal parts, where is <span class='math'>\\frac{1}{3}</span>?",
      choices: [
        "At the first mark",
        "At the second mark",
        "At the third mark",
        "Exactly at 1"
      ],
      answer: "At the first mark",
      hints: [
        "Split 0 to 1 into 3 equal jumps. \ud83d\udccd",
        "The first jump lands at \\frac{1}{3}.",
        "\\frac{1}{3} is at the first mark! \ud83c\udf1f"
      ],
      explanation: [
        "3 equal parts make marks at \\frac{1}{3} and \\frac{2}{3}.",
        "\\frac{1}{3} is the first one you reach!",
        "\\frac{1}{3} = first mark! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which fraction is closer to <span class='math'>1</span> on the number line: <span class='math'>\\frac{3}{4}</span> or <span class='math'>\\frac{1}{4}</span>?",
      choices: ["\\frac{1}{4}", "\\frac{3}{4}", "They are the same distance", "Neither is close to 1"],
      answer: "\\frac{3}{4}",
      hints: [
        "Think of a pizza with 4 slices. \ud83c\udf55",
        "\\frac{3}{4} = almost the whole pizza!",
        "\\frac{3}{4} is way closer to 1! \ud83c\udf1f"
      ],
      explanation: [
        "\\frac{3}{4} is only 1 piece away from the whole! \ud83c\udf55",
        "\\frac{1}{4} is 3 pieces away from the whole.",
        "\\frac{3}{4} is much closer to 1! \u2b50"
      ]
    }
  ],

  // ── CHALLENGE (5 topics × 3 = 15 questions) ────────────────────────────
  challenge: [

    // --- Topic 1: Simplifying fractions (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify <span class='math'>\\frac{4}{8}</span>.",
      choices: ["\\frac{1}{4}", "\\frac{1}{3}", "\\frac{1}{2}", "\\frac{2}{3}"],
      answer: "\\frac{1}{2}",
      hints: [
        "Can you make the numbers smaller? \ud83e\udd14",
        "4 and 8 both split evenly by 4!",
        "4 \\div 4 = 1, 8 \\div 4 = 2. That\u2019s \\frac{1}{2}! \ud83c\udf1f"
      ],
      explanation: [
        "Both 4 and 8 can be split by 4. \ud83c\udf55",
        "4 \\div 4 = 1, and 8 \\div 4 = 2.",
        "\\frac{4}{8} = \\frac{1}{2}! Half! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify <span class='math'>\\frac{6}{9}</span>.",
      choices: ["\\frac{1}{3}", "\\frac{2}{3}", "\\frac{3}{4}", "\\frac{2}{9}"],
      answer: "\\frac{2}{3}",
      hints: [
        "Can you make 6 and 9 smaller? \ud83e\udd14",
        "Both 6 and 9 split evenly by 3!",
        "6 \\div 3 = 2, 9 \\div 3 = 3. That\u2019s \\frac{2}{3}! \ud83c\udf1f"
      ],
      explanation: [
        "Both 6 and 9 can be split by 3.",
        "6 \\div 3 = 2, and 9 \\div 3 = 3.",
        "\\frac{6}{9} = \\frac{2}{3}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify <span class='math'>\\frac{10}{15}</span>.",
      choices: ["\\frac{1}{3}", "\\frac{2}{5}", "\\frac{2}{3}", "\\frac{3}{5}"],
      answer: "\\frac{2}{3}",
      hints: [
        "Can you make 10 and 15 smaller? \ud83e\udd14",
        "Both split evenly by 5!",
        "10 \\div 5 = 2, 15 \\div 5 = 3. That\u2019s \\frac{2}{3}! \ud83c\udf1f"
      ],
      explanation: [
        "Both 10 and 15 can be split by 5.",
        "10 \\div 5 = 2, and 15 \\div 5 = 3.",
        "\\frac{10}{15} = \\frac{2}{3}! \u2b50"
      ]
    },

    // --- Topic 2: Comparing fractions (different denominators) (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Which is greater: <span class='math'>\\frac{1}{3}</span> or <span class='math'>\\frac{1}{4}</span>?",
      choices: ["\\frac{1}{3}", "\\frac{1}{4}", "They are equal", "Cannot tell"],
      answer: "\\frac{1}{3}",
      hints: [
        "Fewer slices = bigger pieces! \ud83c\udf55",
        "Cut a pizza into 3 or 4 slices.",
        "3 slices are bigger than 4 slices! \\frac{1}{3} wins! \ud83c\udf1f"
      ],
      explanation: [
        "Imagine two same-size pizzas. \ud83c\udf55\ud83c\udf55",
        "One cut in 3, one cut in 4. Thirds are bigger!",
        "\\frac{1}{3} > \\frac{1}{4}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Which is greater: <span class='math'>\\frac{3}{4}</span> or <span class='math'>\\frac{2}{3}</span>?",
      choices: ["\\frac{3}{4}", "\\frac{2}{3}", "They are equal", "Cannot tell"],
      answer: "\\frac{3}{4}",
      hints: [
        "Make the pieces the same size! \ud83c\udf55",
        "\\frac{3}{4} = \\frac{9}{12} and \\frac{2}{3} = \\frac{8}{12}.",
        "9 pieces > 8 pieces! \\frac{3}{4} is bigger! \ud83c\udf1f"
      ],
      explanation: [
        "Make both have 12 equal pieces. \ud83c\udf55",
        "\\frac{3}{4} = \\frac{9}{12}, \\frac{2}{3} = \\frac{8}{12}.",
        "9 > 8, so \\frac{3}{4} is bigger! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Which is greater: <span class='math'>\\frac{5}{6}</span> or <span class='math'>\\frac{7}{8}</span>?",
      choices: ["\\frac{5}{6}", "\\frac{7}{8}", "They are equal", "Cannot tell"],
      answer: "\\frac{7}{8}",
      hints: [
        "Make the pieces the same size! \ud83c\udf55",
        "\\frac{5}{6} = \\frac{20}{24} and \\frac{7}{8} = \\frac{21}{24}.",
        "21 pieces > 20 pieces! \\frac{7}{8} wins! \ud83c\udf1f"
      ],
      explanation: [
        "Make both have 24 equal pieces.",
        "\\frac{5}{6} = \\frac{20}{24}, \\frac{7}{8} = \\frac{21}{24}.",
        "21 > 20, so \\frac{7}{8} is bigger! \u2b50"
      ]
    },

    // --- Topic 3: Adding fractions (same denominator) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>\\frac{2}{7} + \\frac{3}{7}</span>?",
      choices: ["\\frac{5}{7}", "\\frac{5}{14}", "\\frac{6}{7}", "\\frac{1}{7}"],
      answer: "\\frac{5}{7}",
      hints: [
        "Same size pieces! Just add the tops! \ud83c\udf55",
        "2 pieces + 3 pieces = 5 pieces.",
        "\\frac{2}{7} + \\frac{3}{7} = \\frac{5}{7}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces (sevenths). Add the tops!",
        "2 + 3 = 5 pieces. Bottom stays 7.",
        "\\frac{2}{7} + \\frac{3}{7} = \\frac{5}{7}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>\\frac{1}{5} + \\frac{3}{5}</span>?",
      choices: ["\\frac{3}{5}", "\\frac{4}{5}", "\\frac{4}{10}", "\\frac{2}{5}"],
      answer: "\\frac{4}{5}",
      hints: [
        "Same size pieces! Just add the tops! \ud83c\udf55",
        "1 piece + 3 pieces = 4 pieces.",
        "\\frac{1}{5} + \\frac{3}{5} = \\frac{4}{5}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces (fifths). Add the tops!",
        "1 + 3 = 4. Bottom stays 5.",
        "\\frac{1}{5} + \\frac{3}{5} = \\frac{4}{5}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>\\frac{3}{8} + \\frac{4}{8}</span>?",
      choices: ["\\frac{7}{8}", "\\frac{7}{16}", "\\frac{1}{8}", "\\frac{12}{8}"],
      answer: "\\frac{7}{8}",
      hints: [
        "Same size pieces! Just add the tops! \ud83c\udf55",
        "3 pieces + 4 pieces = 7 pieces.",
        "\\frac{3}{8} + \\frac{4}{8} = \\frac{7}{8}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces (eighths). Add the tops!",
        "3 + 4 = 7. Bottom stays 8.",
        "\\frac{3}{8} + \\frac{4}{8} = \\frac{7}{8}! Almost whole! \u2b50"
      ]
    },

    // --- Topic 4: Subtracting fractions (same denominator) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>\\frac{5}{6} - \\frac{2}{6}</span>?",
      choices: ["\\frac{2}{6}", "\\frac{3}{6}", "\\frac{3}{12}", "\\frac{7}{6}"],
      answer: "\\frac{3}{6}",
      hints: [
        "Same size pieces! Take some away! \ud83c\udf55",
        "5 pieces - 2 pieces = 3 pieces.",
        "\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces. Take away from the top!",
        "5 - 2 = 3. Bottom stays 6.",
        "\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6}! That\u2019s also \\frac{1}{2}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>\\frac{7}{9} - \\frac{4}{9}</span>?",
      choices: ["\\frac{3}{0}", "\\frac{3}{9}", "\\frac{3}{18}", "\\frac{11}{9}"],
      answer: "\\frac{3}{9}",
      hints: [
        "Same size pieces! Take some away! \ud83c\udf55",
        "7 pieces - 4 pieces = 3 pieces.",
        "\\frac{7}{9} - \\frac{4}{9} = \\frac{3}{9}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces. Take away from the top!",
        "7 - 4 = 3. Bottom stays 9.",
        "\\frac{7}{9} - \\frac{4}{9} = \\frac{3}{9}! That\u2019s also \\frac{1}{3}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>\\frac{8}{10} - \\frac{3}{10}</span>?",
      choices: ["\\frac{5}{10}", "\\frac{5}{20}", "\\frac{11}{10}", "\\frac{5}{0}"],
      answer: "\\frac{5}{10}",
      hints: [
        "Same size pieces! Take some away! \ud83c\udf55",
        "8 pieces - 3 pieces = 5 pieces.",
        "\\frac{8}{10} - \\frac{3}{10} = \\frac{5}{10}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces. Take away from the top!",
        "8 - 3 = 5. Bottom stays 10.",
        "\\frac{5}{10} = \\frac{1}{2}! That\u2019s a half! \u2b50"
      ]
    },

    // --- Topic 5: Word problems with fractions (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Sam ate <span class='math'>\\frac{2}{8}</span> of a cake and Mia ate <span class='math'>\\frac{3}{8}</span>. How much cake did they eat together?",
      choices: ["\\frac{5}{8}", "\\frac{5}{16}", "\\frac{6}{8}", "\\frac{1}{8}"],
      answer: "\\frac{5}{8}",
      hints: [
        "Same size pieces! Add what they ate! \ud83c\udf82",
        "Sam ate 2 pieces + Mia ate 3 pieces = 5!",
        "They ate \\frac{5}{8} of the cake! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces (eighths). Add the tops! \ud83c\udf82",
        "2 + 3 = 5. Bottom stays 8.",
        "Together they ate \\frac{5}{8}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A water bottle was <span class='math'>\\frac{6}{7}</span> full. After drinking, it was <span class='math'>\\frac{2}{7}</span> full. What fraction of the water was drunk?",
      choices: ["\\frac{3}{7}", "\\frac{4}{7}", "\\frac{4}{14}", "\\frac{8}{7}"],
      answer: "\\frac{4}{7}",
      hints: [
        "How much water went away? \ud83d\udca7",
        "Started with 6 parts. Now has 2 parts.",
        "6 - 2 = 4. She drank \\frac{4}{7}! \ud83c\udf1f"
      ],
      explanation: [
        "Started \\frac{6}{7}, now \\frac{2}{7}. \ud83d\udca7",
        "6 - 2 = 4 parts were drunk.",
        "\\frac{4}{7} of the water was drunk! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A rope is <span class='math'>\\frac{3}{4}</span> meter long. Another rope is <span class='math'>\\frac{1}{4}</span> meter long. What is the total length?",
      choices: ["\\frac{4}{4}", "\\frac{4}{8}", "\\frac{3}{4}", "\\frac{2}{4}"],
      answer: "\\frac{4}{4}",
      hints: [
        "Add the two ropes together! \ud83e\uddf5",
        "\\frac{3}{4} + \\frac{1}{4}: add the tops! 3 + 1 = 4.",
        "\\frac{4}{4} = 1 whole meter! \ud83c\udf1f"
      ],
      explanation: [
        "\\frac{3}{4} + \\frac{1}{4} = \\frac{4}{4}. \ud83e\uddf5",
        "\\frac{4}{4} means all 4 out of 4 pieces!",
        "That\u2019s 1 whole meter! \u2b50"
      ]
    }
  ],

  // ── BOSS (10 questions, difficulty 2-3) ─────────────────────────────────
  boss: [
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify <span class='math'>\\frac{8}{12}</span>.",
      choices: ["\\frac{1}{3}", "\\frac{2}{3}", "\\frac{3}{4}", "\\frac{4}{6}"],
      answer: "\\frac{2}{3}",
      hints: [
        "Can you make 8 and 12 smaller? \ud83e\udd14",
        "Both split evenly by 4!",
        "8 \\div 4 = 2, 12 \\div 4 = 3. That\u2019s \\frac{2}{3}! \ud83c\udf1f"
      ],
      explanation: [
        "Both 8 and 12 can be split by 4.",
        "8 \\div 4 = 2, and 12 \\div 4 = 3.",
        "\\frac{8}{12} = \\frac{2}{3}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>\\frac{3}{10} + \\frac{4}{10}</span>?",
      choices: ["\\frac{7}{10}", "\\frac{7}{20}", "\\frac{1}{10}", "\\frac{12}{10}"],
      answer: "\\frac{7}{10}",
      hints: [
        "Same size pieces! Just add the tops! \ud83c\udf55",
        "3 + 4 = 7 pieces.",
        "\\frac{3}{10} + \\frac{4}{10} = \\frac{7}{10}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces (tenths). Add the tops!",
        "3 + 4 = 7. Bottom stays 10.",
        "\\frac{3}{10} + \\frac{4}{10} = \\frac{7}{10}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>\\frac{9}{11} - \\frac{5}{11}</span>?",
      choices: ["\\frac{4}{11}", "\\frac{4}{22}", "\\frac{14}{11}", "\\frac{5}{11}"],
      answer: "\\frac{4}{11}",
      hints: [
        "Same size pieces! Take some away! \ud83c\udf55",
        "9 pieces - 5 pieces = 4 pieces.",
        "\\frac{9}{11} - \\frac{5}{11} = \\frac{4}{11}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces. Take away from the top!",
        "9 - 5 = 4. Bottom stays 11.",
        "\\frac{9}{11} - \\frac{5}{11} = \\frac{4}{11}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Which is greater: <span class='math'>\\frac{2}{5}</span> or <span class='math'>\\frac{3}{7}</span>?",
      choices: ["\\frac{2}{5}", "\\frac{3}{7}", "They are equal", "Cannot tell"],
      answer: "\\frac{3}{7}",
      hints: [
        "Make the pieces the same size! \ud83c\udf55",
        "\\frac{2}{5} = \\frac{14}{35} and \\frac{3}{7} = \\frac{15}{35}.",
        "15 > 14! So \\frac{3}{7} is bigger! \ud83c\udf1f"
      ],
      explanation: [
        "Make both have 35 equal pieces. \ud83c\udf55",
        "\\frac{2}{5} = \\frac{14}{35}, \\frac{3}{7} = \\frac{15}{35}.",
        "15 > 14, so \\frac{3}{7} is bigger! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Fill in the blank: <span class='math'>\\frac{2}{3} = \\frac{\\_}{12}</span>",
      choices: ["6", "7", "8", "9"],
      answer: "8",
      hints: [
        "Bottom went from 3 to 12. That\u2019s times 4! \ud83d\udca1",
        "Do the same to the top: 2 \\times 4.",
        "2 \\times 4 = 8! \ud83c\udf1f"
      ],
      explanation: [
        "Bottom: 3 \\times 4 = 12.",
        "Top must also times 4: 2 \\times 4 = 8.",
        "\\frac{2}{3} = \\frac{8}{12}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify <span class='math'>\\frac{15}{20}</span>.",
      choices: ["\\frac{1}{4}", "\\frac{3}{5}", "\\frac{3}{4}", "\\frac{4}{5}"],
      answer: "\\frac{3}{4}",
      hints: [
        "Can you make 15 and 20 smaller? \ud83e\udd14",
        "Both split evenly by 5!",
        "15 \\div 5 = 3, 20 \\div 5 = 4. That\u2019s \\frac{3}{4}! \ud83c\udf1f"
      ],
      explanation: [
        "Both 15 and 20 can be split by 5.",
        "15 \\div 5 = 3, and 20 \\div 5 = 4.",
        "\\frac{15}{20} = \\frac{3}{4}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A jar is <span class='math'>\\frac{5}{12}</span> full of marbles. You add more until it is <span class='math'>\\frac{11}{12}</span> full. What fraction did you add?",
      choices: ["\\frac{5}{12}", "\\frac{6}{12}", "\\frac{7}{12}", "\\frac{1}{12}"],
      answer: "\\frac{6}{12}",
      hints: [
        "How many more pieces did you add? \ud83e\udde9",
        "Started with 5 pieces. Now have 11 pieces.",
        "11 - 5 = 6! You added \\frac{6}{12}! \ud83c\udf1f"
      ],
      explanation: [
        "You added: \\frac{11}{12} - \\frac{5}{12} = \\frac{6}{12}. \ud83e\udde9",
        "\\frac{6}{12} is the same as \\frac{1}{2}!",
        "You added \\frac{6}{12} (half the jar)! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which fraction is NOT equivalent to <span class='math'>\\frac{1}{2}</span>?",
      choices: ["\\frac{2}{4}", "\\frac{3}{6}", "\\frac{4}{9}", "\\frac{5}{10}"],
      answer: "\\frac{4}{9}",
      hints: [
        "\\frac{1}{2} means the top is half of the bottom. \ud83c\udf55",
        "Check: is 4 half of 9? No way!",
        "\\frac{4}{9} is NOT the same as \\frac{1}{2}! \ud83c\udf1f"
      ],
      explanation: [
        "\\frac{2}{4} = \\frac{1}{2} \u2705, \\frac{3}{6} = \\frac{1}{2} \u2705, \\frac{5}{10} = \\frac{1}{2} \u2705.",
        "But 4 is not half of 9!",
        "\\frac{4}{9} is NOT equal to \\frac{1}{2}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>\\frac{5}{9} + \\frac{2}{9} - \\frac{1}{9}</span>?",
      choices: ["\\frac{4}{9}", "\\frac{6}{9}", "\\frac{7}{9}", "\\frac{8}{9}"],
      answer: "\\frac{6}{9}",
      hints: [
        "Same size pieces! Work left to right! \ud83d\udca1",
        "5 + 2 = 7, then 7 - 1 = 6.",
        "\\frac{6}{9}! That\u2019s also \\frac{2}{3}! \ud83c\udf1f"
      ],
      explanation: [
        "Same size pieces! Just do the math on top.",
        "5 + 2 - 1 = 6. Bottom stays 9.",
        "\\frac{6}{9} = \\frac{2}{3}! \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A recipe needs <span class='math'>\\frac{3}{4}</span> cup of sugar. You only have <span class='math'>\\frac{1}{4}</span> cup. How much more sugar do you need?",
      choices: ["\\frac{1}{4}", "\\frac{2}{4}", "\\frac{3}{4}", "\\frac{1}{2}"],
      answer: "\\frac{2}{4}",
      hints: [
        "How much more do you need? \ud83c\udf6c",
        "You need 3 pieces but only have 1 piece.",
        "3 - 1 = 2. You need \\frac{2}{4} more! \ud83c\udf1f"
      ],
      explanation: [
        "Need \\frac{3}{4}, have \\frac{1}{4}. \ud83c\udf6c",
        "3 - 1 = 2. You need \\frac{2}{4} more.",
        "\\frac{2}{4} = \\frac{1}{2} cup more sugar! \u2b50"
      ]
    }
  ]
};
