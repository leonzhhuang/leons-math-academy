// ============================================================================
// Leon's Math Academy — Extra Questions: Worlds 3-5
// 3 extra questions per topic, 10 topics per world = 90 total
// ============================================================================
if (typeof EXTRA_QUESTIONS === "undefined") var EXTRA_QUESTIONS = {};

// ============================================================================
// WORLD 3 — Multiplication Mountain
// ============================================================================
EXTRA_QUESTIONS[3] = [

  // Topic 0: Multiplication as Groups
  [
    {
      type: "mc",
      difficulty: 1,
      question: "There are <span class='math'>4</span> baskets with <span class='math'>3</span> oranges in each. How many oranges in total?",
      choices: ["7", "10", "12", "15"],
      answer: "12",
      hints: [
        "Picture 4 baskets. Each has 3 oranges 🍊.",
        "Add them up: 3 + 3 + 3 + 3.",
        "3 + 3 = 6, then 6 + 3 = 9, then 9 + 3 = 12!"
      ],
      explanation: [
        "4 groups of 3 means 4 times 3. ✖️",
        "3 + 3 + 3 + 3 = 12.",
        "There are <span class='math'>12</span> oranges! 🍊⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "A parking lot has <span class='math'>6</span> rows with <span class='math'>5</span> cars in each row. How many cars are there?",
      choices: [],
      answer: "30",
      hints: [
        "There are 6 rows of 5 cars. 🚗",
        "Count by 5s: 5, 10, 15, 20, 25, 30!",
        "6 times 5 = 30. You got this!"
      ],
      explanation: [
        "6 groups of 5 cars each. 🚗",
        "6 times 5 = 30.",
        "There are <span class='math'>30</span> cars! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which multiplication matches '3 groups of 7'?",
      choices: ["3 + 7", "3 × 7", "7 − 3", "7 ÷ 3"],
      answer: "3 × 7",
      hints: [
        "\"Groups of\" means times! ✖️",
        "3 groups of 7 = 3 times 7.",
        "The × sign means \"times.\""
      ],
      explanation: [
        "\"Groups of\" always means times! ✖️",
        "3 groups of 7 = 3 × 7 = 21.",
        "The answer is <span class='math'>3 × 7</span>. ✅"
      ]
    }
  ],

  // Topic 1: Times Tables: 2s, 5s, 10s
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>9 × 5</span>?",
      choices: [],
      answer: "45",
      hints: [
        "Count by 5s on your fingers! ✋",
        "5, 10, 15, 20, 25, 30, 35, 40, 45!",
        "9 times 5 = 45. Great job!"
      ],
      explanation: [
        "Count by 5s nine times. ✋",
        "5, 10, 15, 20, 25, 30, 35, 40, 45!",
        "9 × 5 = <span class='math'>45</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>8 × 10</span>?",
      choices: ["18", "80", "800", "88"],
      answer: "80",
      hints: [
        "Times 10 is easy! Just add a zero. 🔟",
        "Take the 8 and put a 0 after it.",
        "8 becomes 80!"
      ],
      explanation: [
        "Times 10 trick: add a zero! 🔟",
        "8 times 10 = 80.",
        "The answer is <span class='math'>80</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>6 × 2</span>?",
      choices: ["8", "10", "12", "14"],
      answer: "12",
      hints: [
        "Times 2 means double it! ✌️",
        "Double 6 means 6 + 6.",
        "6 + 6 = 12!"
      ],
      explanation: [
        "6 times 2 = double 6. ✌️",
        "6 + 6 = 12.",
        "The answer is <span class='math'>12</span>. ⭐"
      ]
    }
  ],

  // Topic 2: Times Tables: 3s, 4s, 6s
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>7 × 3</span>?",
      choices: [],
      answer: "21",
      hints: [
        "Count by 3s seven times! 🎶",
        "3, 6, 9, 12, 15, 18, 21!",
        "7 times 3 = 21. You got this!"
      ],
      explanation: [
        "Count by 3s seven times. 🎶",
        "3, 6, 9, 12, 15, 18, 21!",
        "7 × 3 = <span class='math'>21</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>6 × 4</span>?",
      choices: ["20", "22", "24", "28"],
      answer: "24",
      hints: [
        "Think of 6 times 2, then double it!",
        "6 times 2 = 12. Now double 12!",
        "12 + 12 = 24. Nice work! 🎉"
      ],
      explanation: [
        "Trick: double 6 times 2! ✖️",
        "6 times 2 = 12, and 12 + 12 = 24.",
        "6 × 4 = <span class='math'>24</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>8 × 6</span>?",
      choices: ["42", "46", "48", "54"],
      answer: "48",
      hints: [
        "Break 6 into 5 + 1. Easy! 🧩",
        "8 times 5 = 40 and 8 times 1 = 8.",
        "40 + 8 = 48!"
      ],
      explanation: [
        "Split it up: 8 × 5 = 40 and 8 × 1 = 8. 🧩",
        "40 + 8 = 48.",
        "8 × 6 = <span class='math'>48</span>. ✅"
      ]
    }
  ],

  // Topic 3: Multi-Digit Multiplication
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>14 × 3</span>?",
      choices: [],
      answer: "42",
      hints: [
        "Break 14 into 10 and 4. 🧩",
        "10 times 3 = 30. And 4 times 3 = 12.",
        "30 + 12 = 42!"
      ],
      explanation: [
        "Split 14: 10 times 3 = 30, 4 times 3 = 12. 🧩",
        "30 + 12 = 42.",
        "The answer is <span class='math'>42</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>25 × 4</span>?",
      choices: ["80", "90", "100", "125"],
      answer: "100",
      hints: [
        "Think of quarters! 🪙 Four quarters = one dollar!",
        "25 + 25 = 50. Then 50 + 50 = 100!",
        "25 times 4 = 100!"
      ],
      explanation: [
        "Like 4 quarters make a dollar! 🪙",
        "25 + 25 = 50, and 50 + 50 = 100.",
        "25 × 4 = <span class='math'>100</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>32 × 5</span>?",
      choices: ["150", "155", "160", "165"],
      answer: "160",
      hints: [
        "Break 32 into 30 and 2. 🧩",
        "30 times 5 = 150.",
        "2 times 5 = 10. So 150 + 10 = 160!"
      ],
      explanation: [
        "Split it: 30 times 5 = 150, 2 times 5 = 10. 🧩",
        "150 + 10 = 160.",
        "The answer is <span class='math'>160</span>. ✅"
      ]
    }
  ],

  // Topic 4: Multiplication Properties
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which property says <span class='math'>4 × 9 = 9 × 4</span>?",
      choices: ["Commutative", "Associative", "Identity", "Zero"],
      answer: "Commutative",
      hints: [
        "You can swap the numbers around! 🔄",
        "4 times 9 = 36. And 9 times 4 = 36 too!",
        "Commutative means you can switch them."
      ],
      explanation: [
        "Commutative means the order doesn\u2019t matter! 🔄",
        "4 × 9 = 9 × 4 = 36.",
        "This is the <span class='math'>commutative</span> property. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>15 × 0</span>?",
      choices: ["0", "1", "15", "150"],
      answer: "0",
      hints: [
        "Anything times zero = zero! 🕳️",
        "Zero groups of cookies = no cookies! 🍪",
        "15 times 0 = 0."
      ],
      explanation: [
        "Any number times 0 is always 0! 🕳️",
        "15 times 0 = 0. No groups = nothing!",
        "The answer is <span class='math'>0</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>23 × 1</span>?",
      choices: ["0", "1", "23", "24"],
      answer: "23",
      hints: [
        "Any number times 1 stays the same! ☝️",
        "One group of 23 = just 23.",
        "23 times 1 = 23!"
      ],
      explanation: [
        "Times 1 means the number stays the same! ☝️",
        "23 times 1 = 23.",
        "The answer is <span class='math'>23</span>. ⭐"
      ]
    }
  ],

  // Topic 5: Times Tables: 7s, 8s, 9s
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>7 × 8</span>?",
      choices: [],
      answer: "56",
      hints: [
        "Fun trick: 5, 6, 7, 8! So 56 = 7 × 8! 🎉",
        "Or try: 7 times 4 = 28. Double it!",
        "28 + 28 = 56!"
      ],
      explanation: [
        "Cool trick: 5-6-7-8! So 7 × 8 = 56! 🎉",
        "You can also do 28 + 28 = 56.",
        "The answer is <span class='math'>56</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>9 × 6</span>?",
      choices: ["48", "52", "54", "56"],
      answer: "54",
      hints: [
        "9s finger trick! Hold up 10 fingers. ✋✋",
        "Put down finger #6. See 5 on the left, 4 on the right!",
        "That makes 54! So 9 times 6 = 54."
      ],
      explanation: [
        "9s trick: put down finger 6. ✋",
        "5 fingers left, then 4. That\u2019s 54!",
        "9 × 6 = <span class='math'>54</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>8 × 8</span>?",
      choices: ["56", "62", "64", "72"],
      answer: "64",
      hints: [
        "8 times 8 is a special one! 🌟",
        "Think: 8 times 4 = 32. Now double 32!",
        "32 + 32 = 64!"
      ],
      explanation: [
        "8 times 8 is fun to remember! 🌟",
        "8 times 4 = 32, and 32 + 32 = 64.",
        "8 × 8 = <span class='math'>64</span>. ✅"
      ]
    }
  ],

  // Topic 6: Two-Digit × Two-Digit Multiplication
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>12 × 11</span>?",
      choices: [],
      answer: "132",
      hints: [
        "Break 11 into 10 + 1. 🧩",
        "12 times 10 = 120.",
        "12 times 1 = 12. So 120 + 12 = 132!"
      ],
      explanation: [
        "Split it up: 12 × 10 = 120, 12 × 1 = 12. 🧩",
        "120 + 12 = 132.",
        "The answer is <span class='math'>132</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>15 × 13</span>?",
      choices: ["185", "190", "195", "200"],
      answer: "195",
      hints: [
        "Break 13 into 10 + 3. 🧩",
        "15 times 10 = 150. And 15 times 3 = 45.",
        "150 + 45 = 195! Great work!"
      ],
      explanation: [
        "Split it: 15 × 10 = 150, 15 × 3 = 45. 🧩",
        "150 + 45 = 195.",
        "The answer is <span class='math'>195</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>21 × 14</span>?",
      choices: ["274", "284", "294", "304"],
      answer: "294",
      hints: [
        "Break 14 into 10 + 4. 🧩",
        "21 times 10 = 210. And 21 times 4 = 84.",
        "210 + 84 = 294!"
      ],
      explanation: [
        "Split it: 21 × 10 = 210, 21 × 4 = 84. 🧩",
        "210 + 84 = 294.",
        "The answer is <span class='math'>294</span>. ✅"
      ]
    }
  ],

  // Topic 7: Missing Factor
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>___ × 8 = 72</span>",
      choices: [],
      answer: "9",
      hints: [
        "What times 8 makes 72? 🤔",
        "Count by 8s: 8, 16, 24, 32, 40, 48, 56, 64, 72!",
        "That\u2019s 9 jumps! So the answer is 9."
      ],
      explanation: [
        "What times 8 = 72? Think backwards! 🔙",
        "72 shared into groups of 8 = 9 groups.",
        "Check: 9 × 8 = 72 ✓ The answer is <span class='math'>9</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing factor: <span class='math'>7 × ___ = 63</span>",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "What number times 7 makes 63? 🤔",
        "Try 9: does 7 times 9 = 63?",
        "Yes! 7 times 9 = 63!"
      ],
      explanation: [
        "7 times what = 63? Try 9!",
        "Check: 7 × 9 = 63. ✓",
        "The missing number is <span class='math'>9</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "If <span class='math'>___ × 6 = 54</span>, what is the missing number?",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "What times 6 makes 54? 🤔",
        "Share 54 into groups of 6.",
        "54 shared into 6s = 9 groups!"
      ],
      explanation: [
        "54 split into groups of 6 = 9. ➗",
        "Check: 9 × 6 = 54. ✓",
        "The answer is <span class='math'>9</span>. ✅"
      ]
    }
  ],

  // Topic 8: Mental Multiplication
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Use mental math: <span class='math'>5 × 18</span>. (Hint: multiply by 10, then halve.)",
      choices: [],
      answer: "90",
      hints: [
        "Here\u2019s a cool trick! 🧠",
        "First do 10 times 18 = 180.",
        "Now cut 180 in half: 90!"
      ],
      explanation: [
        "Trick: times 5 = times 10, then half! 🧠",
        "10 × 18 = 180, then half of 180 = 90.",
        "5 × 18 = <span class='math'>90</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Use 'double and halve': what is <span class='math'>4 × 35</span>?",
      choices: ["120", "130", "140", "150"],
      answer: "140",
      hints: [
        "Let\u2019s make this easier! 🧠",
        "Cut 4 in half = 2. Double 35 = 70.",
        "Now just do 2 times 70 = 140!"
      ],
      explanation: [
        "Halve 4 = 2. Double 35 = 70. 🧠",
        "2 times 70 = 140. So much easier!",
        "4 × 35 = <span class='math'>140</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Use break apart: <span class='math'>6 × 15</span> = ?",
      choices: ["80", "85", "90", "95"],
      answer: "90",
      hints: [
        "Break 15 into 10 + 5. 🧩",
        "6 times 10 = 60. And 6 times 5 = 30.",
        "60 + 30 = 90!"
      ],
      explanation: [
        "Split 15: 6 × 10 = 60 and 6 × 5 = 30. 🧩",
        "60 + 30 = 90.",
        "The answer is <span class='math'>90</span>. ✅"
      ]
    }
  ],

  // Topic 9: Multiplication Word Problems
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "Each box contains <span class='math'>8</span> crayons. If you have <span class='math'>5</span> boxes, how many crayons do you have?",
      choices: [],
      answer: "40",
      hints: [
        "5 boxes with 8 crayons in each. 🖍️",
        "Count by 8s: 8, 16, 24, 32, 40!",
        "5 times 8 = 40. You got this!"
      ],
      explanation: [
        "5 groups of 8 = 5 times 8. 🖍️",
        "5 × 8 = 40.",
        "You have <span class='math'>40</span> crayons! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A movie ticket costs <span class='math'>$9</span>. How much do <span class='math'>7</span> tickets cost?",
      choices: ["$56", "$63", "$72", "$81"],
      answer: "$63",
      hints: [
        "7 tickets at $9 each = 7 times 9. 🎬",
        "9s finger trick! Put down finger 7. ✋",
        "6 on the left, 3 on the right = 63!"
      ],
      explanation: [
        "7 times $9 = $63. 🎬",
        "9s trick: 6 and 3 → 63!",
        "The tickets cost <span class='math'>$63</span>. ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A garden has <span class='math'>4</span> rows with <span class='math'>12</span> flowers in each row. How many flowers are there?",
      choices: [],
      answer: "48",
      hints: [
        "4 rows of 12 flowers. 🌸",
        "4 times 10 = 40. And 4 times 2 = 8.",
        "40 + 8 = 48!"
      ],
      explanation: [
        "Split 12: 4 × 10 = 40 and 4 × 2 = 8. 🌸",
        "40 + 8 = 48.",
        "There are <span class='math'>48</span> flowers! 🎯"
      ]
    }
  ]
];

// ============================================================================
// WORLD 4 — Division Den
// ============================================================================
EXTRA_QUESTIONS[4] = [

  // Topic 0: Division as Sharing
  [
    {
      type: "mc",
      difficulty: 1,
      question: "You have <span class='math'>18</span> stickers to share equally among <span class='math'>3</span> friends. How many does each friend get?",
      choices: ["4", "5", "6", "9"],
      answer: "6",
      hints: [
        "Share 18 stickers with 3 friends. ⭐",
        "Give 1 to each, then another, and keep going!",
        "3 times 6 = 18. Each gets 6!"
      ],
      explanation: [
        "18 shared equally into 3 groups. ⭐",
        "3 times 6 = 18. So each group has 6!",
        "Each friend gets <span class='math'>6</span> stickers! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "<span class='math'>20</span> cookies are divided equally among <span class='math'>4</span> plates. How many cookies on each plate?",
      choices: [],
      answer: "5",
      hints: [
        "Share 20 cookies on 4 plates. 🍪",
        "Think: 4 times what = 20?",
        "4 times 5 = 20! Each plate gets 5."
      ],
      explanation: [
        "20 cookies shared on 4 plates. 🍪",
        "4 times 5 = 20. Check! ✓",
        "Each plate gets <span class='math'>5</span> cookies! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "<span class='math'>24 ÷ 6</span> = ?",
      choices: ["3", "4", "5", "6"],
      answer: "4",
      hints: [
        "How many groups of 6 in 24? 🤔",
        "Count by 6s: 6, 12, 18, 24!",
        "That\u2019s 4 groups! So 24 ÷ 6 = 4."
      ],
      explanation: [
        "Count by 6s: 6, 12, 18, 24! 🎶",
        "That\u2019s 4 jumps of 6.",
        "24 ÷ 6 = <span class='math'>4</span>. ✅"
      ]
    }
  ],

  // Topic 1: Division by 2, 5, 10
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>16 ÷ 2</span>?",
      choices: [],
      answer: "8",
      hints: [
        "Sharing by 2 means split in half! ✂️",
        "What is half of 16?",
        "Half of 16 = 8!"
      ],
      explanation: [
        "Sharing by 2 = cutting in half! ✂️",
        "Half of 16 = 8.",
        "16 ÷ 2 = <span class='math'>8</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>45 ÷ 5</span>?",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "How many 5s make 45? 🖐️",
        "Count by 5s: 5, 10, 15, 20, 25, 30, 35, 40, 45!",
        "That\u2019s 9 fives! You got this!"
      ],
      explanation: [
        "Count by 5s to 45: that\u2019s 9 hops! 🖐️",
        "5 times 9 = 45.",
        "45 ÷ 5 = <span class='math'>9</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>70 ÷ 10</span>?",
      choices: ["5", "6", "7", "10"],
      answer: "7",
      hints: [
        "Sharing by 10? Just drop the zero! 🔟",
        "70 without the zero = 7.",
        "70 ÷ 10 = 7. Easy peasy!"
      ],
      explanation: [
        "Sharing by 10: just take off the zero! 🔟",
        "70 becomes 7.",
        "70 ÷ 10 = <span class='math'>7</span>. ⭐"
      ]
    }
  ],

  // Topic 2: Division by 3, 4, 6
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>27 ÷ 3</span>?",
      choices: [],
      answer: "9",
      hints: [
        "Think: 3 times what = 27? 🤔",
        "3 times 9 = 27!",
        "So 27 ÷ 3 = 9."
      ],
      explanation: [
        "3 times 9 = 27. That\u2019s the match! 🎯",
        "So 27 ÷ 3 = 9.",
        "The answer is <span class='math'>9</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>32 ÷ 4</span>?",
      choices: ["6", "7", "8", "9"],
      answer: "8",
      hints: [
        "Think: 4 times what = 32? 🤔",
        "4 times 8 = 32!",
        "So 32 ÷ 4 = 8."
      ],
      explanation: [
        "4 times 8 = 32. It fits! ✓",
        "Sharing and times are best friends! 🤝",
        "32 ÷ 4 = <span class='math'>8</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>48 ÷ 6</span>?",
      choices: ["6", "7", "8", "9"],
      answer: "8",
      hints: [
        "Think: 6 times what = 48? 🤔",
        "6 times 8 = 48!",
        "48 ÷ 6 = 8. Nice work!"
      ],
      explanation: [
        "6 times 8 = 48. ✓",
        "So 48 ÷ 6 = 8.",
        "The answer is <span class='math'>8</span>. ⭐"
      ]
    }
  ],

  // Topic 3: Division with Remainders
  [
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>17 ÷ 5</span>?",
      choices: ["3", "3 R 1", "3 R 2", "4"],
      answer: "3 R 2",
      hints: [
        "5 times 3 = 15. Close to 17! 🤏",
        "5 times 4 = 20. Oops, too big!",
        "17 minus 15 = 2 left over!"
      ],
      explanation: [
        "5 fits into 17 three times (5 × 3 = 15). 🤏",
        "17 minus 15 = 2 left over.",
        "17 ÷ 5 = <span class='math'>3 R 2</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>23 ÷ 4</span>?",
      choices: ["5 R 1", "5 R 2", "5 R 3", "6 R 1"],
      answer: "5 R 3",
      hints: [
        "4 times 5 = 20. Close to 23! 🤏",
        "4 times 6 = 24. Too big!",
        "23 minus 20 = 3 left over!"
      ],
      explanation: [
        "4 fits in 5 times (4 × 5 = 20). 🤏",
        "23 minus 20 = 3 left over.",
        "23 ÷ 4 = <span class='math'>5 R 3</span>. ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What is the <b>remainder</b> when <span class='math'>29 ÷ 6</span>?",
      choices: [],
      answer: "5",
      hints: [
        "6 times 4 = 24. Close to 29! 🤏",
        "6 times 5 = 30. Too big!",
        "29 minus 24 = 5 left over!"
      ],
      explanation: [
        "6 goes in 4 times: 6 × 4 = 24. 🤏",
        "29 minus 24 = 5 left over.",
        "The leftover is <span class='math'>5</span>. ✅"
      ]
    }
  ],

  // Topic 4: Multiplication-Division Connection
  [
    {
      type: "mc",
      difficulty: 1,
      question: "If <span class='math'>5 × 9 = 45</span>, what is <span class='math'>45 ÷ 5</span>?",
      choices: ["5", "7", "9", "15"],
      answer: "9",
      hints: [
        "Times and sharing are a team! 🤝",
        "5 times 9 = 45. So 45 ÷ 5 = 9!",
        "They undo each other!"
      ],
      explanation: [
        "Times and sharing undo each other! 🤝",
        "5 × 9 = 45, so 45 ÷ 5 = 9.",
        "45 ÷ 5 = <span class='math'>9</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which fact does NOT belong in the same fact family as <span class='math'>6 × 7 = 42</span>?",
      choices: ["7 × 6 = 42", "42 ÷ 6 = 7", "42 ÷ 7 = 6", "42 − 6 = 36"],
      answer: "42 − 6 = 36",
      hints: [
        "A fact family uses the same 3 numbers. 👨‍👩‍👧",
        "6, 7, and 42 go together with × and ÷.",
        "Minus doesn\u2019t belong in this family!"
      ],
      explanation: [
        "The family for 6, 7, 42 uses × and ÷ only. 👨‍👩‍👧",
        "42 minus 6 uses subtraction. That\u2019s different!",
        "<span class='math'>42 − 6 = 36</span> does not belong. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "If <span class='math'>8 × 4 = 32</span>, what is <span class='math'>32 ÷ 8</span>?",
      choices: [],
      answer: "4",
      hints: [
        "Times and sharing undo each other! 🔄",
        "8 times 4 = 32.",
        "So 32 shared by 8 = 4!"
      ],
      explanation: [
        "8 × 4 = 32, so sharing 32 by 8 gives 4. 🔄",
        "32 ÷ 8 = 4.",
        "The answer is <span class='math'>4</span>. ⭐"
      ]
    }
  ],

  // Topic 5: Long Division
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Use long division: <span class='math'>96 ÷ 4</span> = ?",
      choices: [],
      answer: "24",
      hints: [
        "Start with the 9. How many 4s in 9? Two! ✌️",
        "2 times 4 = 8. Take away: 9 minus 8 = 1. Bring down the 6!",
        "Now 16. How many 4s in 16? Four! 4 × 4 = 16."
      ],
      explanation: [
        "9 ÷ 4 = 2 leftover 1. Bring down 6 → 16. ✌️",
        "16 ÷ 4 = 4. Put it together: 24!",
        "96 ÷ 4 = <span class='math'>24</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>78 ÷ 3</span>?",
      choices: ["24", "25", "26", "27"],
      answer: "26",
      hints: [
        "Start with 7. How many 3s in 7? Two! ✌️",
        "2 times 3 = 6. Left over: 1. Bring down the 8!",
        "Now 18. How many 3s? Six! 3 × 6 = 18."
      ],
      explanation: [
        "7 ÷ 3 = 2 leftover 1. Bring down 8 → 18. ✌️",
        "18 ÷ 3 = 6. Put together: 26!",
        "78 ÷ 3 = <span class='math'>26</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>156 ÷ 6</span>?",
      choices: ["24", "25", "26", "27"],
      answer: "26",
      hints: [
        "Start with 15. How many 6s in 15? Two! ✌️",
        "2 times 6 = 12. Left over: 3. Bring down the 6!",
        "Now 36. How many 6s? Six! 6 × 6 = 36."
      ],
      explanation: [
        "15 ÷ 6 = 2 leftover 3. Bring down 6 → 36. ✌️",
        "36 ÷ 6 = 6. Put together: 26!",
        "156 ÷ 6 = <span class='math'>26</span>. ⭐"
      ]
    }
  ],

  // Topic 6: Division by 7, 8, 9
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>63 ÷ 7</span>?",
      choices: [],
      answer: "9",
      hints: [
        "Think: 7 times what = 63? 🤔",
        "7 times 9 = 63!",
        "63 ÷ 7 = 9. Great job!"
      ],
      explanation: [
        "7 times 9 = 63. That\u2019s the match! 🎯",
        "So 63 ÷ 7 = 9.",
        "The answer is <span class='math'>9</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>72 ÷ 8</span>?",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "Think: 8 times what = 72? 🤔",
        "8 times 9 = 72!",
        "72 ÷ 8 = 9. You\u2019re a star! ⭐"
      ],
      explanation: [
        "8 times 9 = 72. ✓",
        "72 ÷ 8 = 9.",
        "The answer is <span class='math'>9</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>81 ÷ 9</span>?",
      choices: ["7", "8", "9", "10"],
      answer: "9",
      hints: [
        "9 times 9 = 81! A special number! 🌟",
        "81 shared into groups of 9 = 9 groups.",
        "81 ÷ 9 = 9. So cool!"
      ],
      explanation: [
        "9 times 9 = 81. Same number twice! 🌟",
        "81 ÷ 9 = 9.",
        "The answer is <span class='math'>9</span>. ✅"
      ]
    }
  ],

  // Topic 7: Missing Dividend/Divisor
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>___ ÷ 7 = 8</span>",
      choices: [],
      answer: "56",
      hints: [
        "Something shared by 7 = 8. 🤔",
        "Use times to go backwards: 8 times 7 = ?",
        "8 times 7 = 56! That\u2019s the answer!"
      ],
      explanation: [
        "Go backwards with times: 8 × 7 = 56. 🔙",
        "Check: 56 ÷ 7 = 8. ✓",
        "The missing number is <span class='math'>56</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Find the missing divisor: <span class='math'>54 ÷ ___ = 6</span>",
      choices: ["6", "7", "8", "9"],
      answer: "9",
      hints: [
        "54 shared by what number = 6? 🤔",
        "Think: 6 times what = 54?",
        "6 times 9 = 54! The missing number is 9."
      ],
      explanation: [
        "6 times what = 54? It\u2019s 9! 🎯",
        "Check: 54 ÷ 9 = 6. ✓",
        "The missing number is <span class='math'>9</span>. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>___ ÷ 4 = 12</span>",
      choices: [],
      answer: "48",
      hints: [
        "Something shared by 4 = 12. 🤔",
        "Go backwards: 12 times 4 = ?",
        "12 times 4 = 48!"
      ],
      explanation: [
        "Use times to go backwards: 12 × 4 = 48. 🔙",
        "Check: 48 ÷ 4 = 12. ✓",
        "The missing number is <span class='math'>48</span>. ⭐"
      ]
    }
  ],

  // Topic 8: Divisibility Rules
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Is <span class='math'>45</span> divisible by <span class='math'>5</span>?",
      choices: ["Yes", "No", "Only with a remainder", "Cannot tell"],
      answer: "Yes",
      hints: [
        "Can you share 45 into groups of 5 evenly? 🤔",
        "Look at the last digit. 45 ends in 5!",
        "Numbers ending in 0 or 5 can share by 5!"
      ],
      explanation: [
        "If a number ends in 0 or 5, you can share by 5! 🖐️",
        "45 ends in 5. So yes!",
        "<span class='math'>Yes</span>, 45 ÷ 5 = 9 with nothing left over! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Is <span class='math'>84</span> divisible by <span class='math'>3</span>?",
      choices: ["Yes", "No", "Only with a remainder", "Cannot tell"],
      answer: "Yes",
      hints: [
        "Here\u2019s a cool trick! Add the digits. 🧠",
        "8 + 4 = 12. Can 12 be shared by 3?",
        "12 ÷ 3 = 4. Yes it can!"
      ],
      explanation: [
        "Add the digits: 8 + 4 = 12. 🧠",
        "12 ÷ 3 = 4. So yes!",
        "<span class='math'>Yes</span>, 84 can be shared by 3 (84 ÷ 3 = 28)! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which of these is divisible by <b>both</b> 2 and 5?",
      choices: ["35", "42", "50", "55"],
      answer: "50",
      hints: [
        "Shared by 2: must be even (ends in 0, 2, 4, 6, 8).",
        "Shared by 5: must end in 0 or 5.",
        "Shared by both? Must end in 0! 🎯"
      ],
      explanation: [
        "Shared by 2 AND 5? The number must end in 0! 🎯",
        "35 and 55 are odd. 42 doesn\u2019t end in 0 or 5.",
        "<span class='math'>50</span> ends in 0, so it works for both! ✅"
      ]
    }
  ],

  // Topic 9: Division Word Problems
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "A teacher has <span class='math'>36</span> pencils and wants to give <span class='math'>4</span> to each student. How many students can get pencils?",
      choices: [],
      answer: "9",
      hints: [
        "36 pencils, 4 for each kid. ✏️",
        "How many groups of 4 in 36?",
        "4 times 9 = 36. That\u2019s 9 kids!"
      ],
      explanation: [
        "36 shared into groups of 4 = 9 groups. ✏️",
        "Check: 9 × 4 = 36. ✓",
        "<span class='math'>9</span> students get pencils! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A baker makes <span class='math'>50</span> cookies and puts them in bags of <span class='math'>8</span>. How many full bags can she make?",
      choices: ["5", "6", "7", "8"],
      answer: "6",
      hints: [
        "50 cookies in bags of 8. 🍪",
        "8 times 6 = 48. That fits! 8 times 7 = 56. Too many!",
        "6 full bags! 2 cookies are left over."
      ],
      explanation: [
        "8 × 6 = 48 (fits). 8 × 7 = 56 (too many). 🍪",
        "She makes 6 full bags with 2 extra cookies!",
        "The answer is <span class='math'>6</span> full bags. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Three friends earn <span class='math'>$63</span> together and split it equally. How much does each person get?",
      choices: [],
      answer: "21",
      hints: [
        "$63 shared with 3 friends. 💰",
        "Think: 3 times what = 63?",
        "3 times 21 = 63! Each gets $21."
      ],
      explanation: [
        "63 shared equally among 3 friends. 💰",
        "3 times 21 = 63. ✓",
        "Each person gets <span class='math'>$21</span>. 🎯"
      ]
    }
  ]
];

// ============================================================================
// WORLD 5 — Fraction Forest
// ============================================================================
EXTRA_QUESTIONS[5] = [

  // Topic 0: What is a Fraction?
  [
    {
      type: "mc",
      difficulty: 1,
      question: "A pizza is cut into <span class='math'>8</span> equal slices. You eat <span class='math'>3</span> slices. What fraction did you eat?",
      choices: ["3/5", "3/8", "5/8", "8/3"],
      answer: "3/8",
      hints: [
        "The pizza has 8 slices total. 🍕",
        "You ate 3 of those slices.",
        "So you ate 3 out of 8 = 3/8!"
      ],
      explanation: [
        "Bottom number = total slices = 8. 🍕",
        "Top number = slices you ate = 3.",
        "You ate <span class='math'>3/8</span> of the pizza! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What fraction of this group is shaded if <span class='math'>2</span> out of <span class='math'>5</span> circles are colored?",
      choices: ["5/2", "2/5", "3/5", "2/3"],
      answer: "2/5",
      hints: [
        "There are 5 circles total. ⭕",
        "2 of them are colored in.",
        "That\u2019s 2 out of 5 = 2/5!"
      ],
      explanation: [
        "2 colored out of 5 total. ⭕",
        "That\u2019s 2 over 5.",
        "The answer is <span class='math'>2/5</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which fraction represents <b>one half</b>?",
      choices: ["1/3", "1/2", "2/1", "1/4"],
      answer: "1/2",
      hints: [
        "Half means 2 equal parts. ✂️",
        "You take 1 of the 2 parts.",
        "That\u2019s 1/2!"
      ],
      explanation: [
        "Half = cut into 2 parts, take 1. ✂️",
        "That\u2019s 1 out of 2 = 1/2.",
        "One half = <span class='math'>1/2</span>. ⭐"
      ]
    }
  ],

  // Topic 1: Numerator & Denominator
  [
    {
      type: "mc",
      difficulty: 1,
      question: "In the fraction <span class='math'>5/7</span>, which number is the <b>denominator</b>?",
      choices: ["5", "7", "12", "2"],
      answer: "7",
      hints: [
        "The bottom number is under the line. ⬇️",
        "In 5/7, the bottom number is 7.",
        "It tells how many equal parts in all!"
      ],
      explanation: [
        "The bottom number tells total parts. ⬇️",
        "In 5/7, the bottom number is 7.",
        "The answer is <span class='math'>7</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "In the fraction <span class='math'>4/9</span>, what does the <span class='math'>4</span> represent?",
      choices: ["Total parts", "Parts we have", "Parts remaining", "Groups"],
      answer: "Parts we have",
      hints: [
        "The top number is above the line. ⬆️",
        "4 is the top number in 4/9.",
        "It tells how many parts we have!"
      ],
      explanation: [
        "The top number = parts we have. ⬆️",
        "The bottom number = total equal parts.",
        "4 means the <span class='math'>parts we have</span>. ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "What is the <b>numerator</b> of the fraction <span class='math'>6/11</span>?",
      choices: [],
      answer: "6",
      hints: [
        "The top number is the numerator. ⬆️",
        "Look at 6/11. What\u2019s on top?",
        "The top number is 6!"
      ],
      explanation: [
        "The top number in a fraction is the numerator. ⬆️",
        "In 6/11, the top is 6.",
        "The top number is <span class='math'>6</span>. ✅"
      ]
    }
  ],

  // Topic 2: Equivalent Fractions
  [
    {
      type: "mc",
      difficulty: 2,
      question: "Which fraction is equivalent to <span class='math'>1/3</span>?",
      choices: ["2/5", "2/6", "3/6", "1/6"],
      answer: "2/6",
      hints: [
        "Same size, different numbers! 🤯",
        "Double both the top and bottom of 1/3.",
        "1×2 = 2, 3×2 = 6. So 1/3 = 2/6!"
      ],
      explanation: [
        "Double both parts: 1/3 = 2/6. Same size! 🤯",
        "They look different but mean the same.",
        "<span class='math'>2/6</span> is the same as 1/3. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which fraction is equivalent to <span class='math'>3/4</span>?",
      choices: ["6/8", "6/12", "4/6", "9/16"],
      answer: "6/8",
      hints: [
        "Double both the top and bottom of 3/4. ✖️",
        "3 × 2 = 6 and 4 × 2 = 8.",
        "3/4 = 6/8! Same amount of pizza! 🍕"
      ],
      explanation: [
        "Double both: 3/4 = 6/8. Same size! 🍕",
        "Both fractions mean the same amount.",
        "<span class='math'>6/8</span> is the same as 3/4. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "True or false: <span class='math'>4/10 = 2/5</span>?",
      choices: ["True", "False", "Only sometimes", "Cannot tell"],
      answer: "True",
      hints: [
        "Can we make 4/10 simpler? 🤔",
        "Cut both numbers in half!",
        "4 ÷ 2 = 2 and 10 ÷ 2 = 5. So 4/10 = 2/5!"
      ],
      explanation: [
        "Cut both in half: 4/10 = 2/5. ✂️",
        "They\u2019re the same amount!",
        "This is <span class='math'>True</span>. ✅"
      ]
    }
  ],

  // Topic 3: Comparing Fractions (Same Denominator)
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which is greater: <span class='math'>5/9</span> or <span class='math'>7/9</span>?",
      choices: ["5/9", "7/9", "They are equal", "Cannot tell"],
      answer: "7/9",
      hints: [
        "Same bottom number (9). Easy! 🎉",
        "Just look at the top numbers: 5 vs 7.",
        "7 is bigger than 5. So 7/9 wins!"
      ],
      explanation: [
        "Same bottom number? Compare the tops! ⬆️",
        "7 is bigger than 5.",
        "<span class='math'>7/9</span> is greater! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Put in order from least to greatest: <span class='math'>1/6, 4/6, 2/6</span>",
      choices: ["4/6, 2/6, 1/6", "1/6, 2/6, 4/6", "2/6, 1/6, 4/6", "1/6, 4/6, 2/6"],
      answer: "1/6, 2/6, 4/6",
      hints: [
        "Same bottom number (6). Easy! 🎉",
        "Just line up the top numbers: 1, 2, 4.",
        "Smallest to biggest: 1/6, 2/6, 4/6!"
      ],
      explanation: [
        "Same bottom number! Sort the tops. ⬆️",
        "1, then 2, then 4.",
        "Order: <span class='math'>1/6, 2/6, 4/6</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which is smaller: <span class='math'>3/8</span> or <span class='math'>6/8</span>?",
      choices: ["3/8", "6/8", "They are equal", "Cannot tell"],
      answer: "3/8",
      hints: [
        "Same bottom number (8). 🎉",
        "Compare tops: 3 vs 6.",
        "3 is less than 6. So 3/8 is smaller!"
      ],
      explanation: [
        "Same bottom number? Compare the tops! ⬆️",
        "3 is less than 6.",
        "<span class='math'>3/8</span> is smaller. ⭐"
      ]
    }
  ],

  // Topic 4: Fractions on a Number Line
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Where is <span class='math'>1/4</span> on a number line between 0 and 1?",
      choices: ["Halfway", "One-quarter of the way", "Three-quarters", "At the end"],
      answer: "One-quarter of the way",
      hints: [
        "1/4 means 1 part out of 4. 📏",
        "Cut the line from 0 to 1 into 4 equal parts.",
        "1/4 is the first little mark!"
      ],
      explanation: [
        "Cut 0 to 1 into 4 equal parts. 📏",
        "1/4 is the very first mark.",
        "It\u2019s <span class='math'>one-quarter of the way</span> from 0 to 1. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "On a number line from 0 to 1 divided into 6 equal parts, what fraction is at the third mark?",
      choices: ["1/3", "1/2", "3/6", "Both 1/2 and 3/6"],
      answer: "Both 1/2 and 3/6",
      hints: [
        "6 equal parts. Each mark is 1/6. 📏",
        "The 3rd mark is 3/6.",
        "But wait\u2014 3/6 is the same as 1/2! Halfway! 😮"
      ],
      explanation: [
        "The 3rd of 6 marks = 3/6. 📏",
        "3/6 is the same as 1/2. It\u2019s halfway!",
        "The answer is <span class='math'>both 1/2 and 3/6</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which fraction is closest to 1 on the number line?",
      choices: ["1/4", "2/4", "3/4", "1/2"],
      answer: "3/4",
      hints: [
        "Think of a pizza cut into 4 slices. 🍕",
        "1/4 = 1 slice, 2/4 = 2 slices, 3/4 = 3 slices.",
        "3 out of 4 slices is the closest to eating it all!"
      ],
      explanation: [
        "3/4 means you have 3 out of 4 parts. 🍕",
        "That\u2019s almost the whole thing!",
        "<span class='math'>3/4</span> is closest to 1. ✅"
      ]
    }
  ],

  // Topic 5: Simplifying Fractions
  [
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify <span class='math'>8/12</span>.",
      choices: ["4/6", "2/3", "3/4", "1/2"],
      answer: "2/3",
      hints: [
        "Can you shrink both numbers the same way? 🤏",
        "Both 8 and 12 can be cut by 4!",
        "8 ÷ 4 = 2, 12 ÷ 4 = 3. So it\u2019s 2/3!"
      ],
      explanation: [
        "Share both by 4: 8 ÷ 4 = 2, 12 ÷ 4 = 3. 🤏",
        "8/12 becomes 2/3. Same amount, simpler!",
        "8/12 simplified = <span class='math'>2/3</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Simplify <span class='math'>15/20</span>.",
      choices: ["3/5", "5/4", "3/4", "5/7"],
      answer: "3/4",
      hints: [
        "Can you shrink both numbers? 🤏",
        "Both 15 and 20 can be cut by 5!",
        "15 ÷ 5 = 3, 20 ÷ 5 = 4. That\u2019s 3/4!"
      ],
      explanation: [
        "Share both by 5: 15 ÷ 5 = 3, 20 ÷ 5 = 4. 🤏",
        "15/20 becomes 3/4. Simpler!",
        "15/20 = <span class='math'>3/4</span>. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Simplify <span class='math'>10/25</span>. Write your answer as a fraction using / (e.g., 1/3).",
      choices: [],
      answer: "2/5",
      hints: [
        "Can you shrink both numbers? 🤏",
        "Both 10 and 25 can be cut by 5!",
        "10 ÷ 5 = 2, 25 ÷ 5 = 5. That\u2019s 2/5!"
      ],
      explanation: [
        "Share both by 5: 10 ÷ 5 = 2, 25 ÷ 5 = 5. 🤏",
        "10/25 becomes 2/5.",
        "10/25 = <span class='math'>2/5</span>. ⭐"
      ]
    }
  ],

  // Topic 6: Comparing Unlike Fractions
  [
    {
      type: "mc",
      difficulty: 2,
      question: "Which is greater: <span class='math'>1/3</span> or <span class='math'>1/4</span>?",
      choices: ["1/3", "1/4", "They are equal", "Cannot tell"],
      answer: "1/3",
      hints: [
        "Same top number. Look at the bottom! 🤔",
        "Fewer pieces = bigger pieces! 🍕",
        "3 pieces are bigger than 4. So 1/3 > 1/4!"
      ],
      explanation: [
        "Fewer slices = bigger slices! 🍕",
        "1/3 of a pizza is bigger than 1/4 of a pizza.",
        "<span class='math'>1/3</span> is greater! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which is greater: <span class='math'>2/3</span> or <span class='math'>3/5</span>?",
      choices: ["2/3", "3/5", "They are equal", "Cannot tell"],
      answer: "2/3",
      hints: [
        "Different bottoms! Let\u2019s match them. 🔧",
        "Make both have 15 on the bottom.",
        "2/3 = 10/15 and 3/5 = 9/15. 10 beats 9!"
      ],
      explanation: [
        "Match the bottoms to 15. 🔧",
        "2/3 = 10/15, 3/5 = 9/15. 10 > 9!",
        "<span class='math'>2/3</span> is greater! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which is greater: <span class='math'>3/4</span> or <span class='math'>5/6</span>?",
      choices: ["3/4", "5/6", "They are equal", "Cannot tell"],
      answer: "5/6",
      hints: [
        "Different bottoms! Let\u2019s match them. 🔧",
        "Make both have 12 on the bottom.",
        "3/4 = 9/12 and 5/6 = 10/12. 10 beats 9!"
      ],
      explanation: [
        "Match the bottoms to 12. 🔧",
        "3/4 = 9/12, 5/6 = 10/12. 10 > 9!",
        "<span class='math'>5/6</span> is greater! ⭐"
      ]
    }
  ],

  // Topic 7: Adding Fractions
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>1/5 + 3/5</span>?",
      choices: ["4/10", "4/5", "3/5", "2/5"],
      answer: "4/5",
      hints: [
        "Same bottom number! Just add the tops. ➕",
        "1 + 3 = 4.",
        "Keep the bottom: 4/5! 🎉"
      ],
      explanation: [
        "Same bottom? Just add the tops! ➕",
        "1 + 3 = 4. Keep the 5 on the bottom.",
        "The answer is <span class='math'>4/5</span>. ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>2/7 + 4/7</span>? Write as a fraction (e.g., 3/7).",
      choices: [],
      answer: "6/7",
      hints: [
        "Same bottom number (7)! ➕",
        "Add the tops: 2 + 4 = 6.",
        "The answer is 6/7!"
      ],
      explanation: [
        "Same bottom! Add tops: 2 + 4 = 6. ➕",
        "Keep the 7 on the bottom.",
        "The answer is <span class='math'>6/7</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>3/8 + 4/8</span>?",
      choices: ["7/16", "7/8", "1/8", "12/8"],
      answer: "7/8",
      hints: [
        "Same bottom number (8)! ➕",
        "Add the tops: 3 + 4 = 7.",
        "Keep the 8 on the bottom: 7/8!"
      ],
      explanation: [
        "Same bottom! Add tops: 3 + 4 = 7. ➕",
        "The bottom stays 8.",
        "The answer is <span class='math'>7/8</span>. ⭐"
      ]
    }
  ],

  // Topic 8: Subtracting Fractions
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>5/6 − 2/6</span>?",
      choices: ["3/6", "3/12", "7/6", "2/6"],
      answer: "3/6",
      hints: [
        "Same bottom number! Take away the tops. ➖",
        "5 minus 2 = 3.",
        "Keep the 6 on the bottom: 3/6!"
      ],
      explanation: [
        "Same bottom! Subtract tops: 5 − 2 = 3. ➖",
        "3/6 is the same as 1/2!",
        "The answer is <span class='math'>3/6</span> (or 1/2). ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>7/10 − 3/10</span>? Write as a fraction (e.g., 2/5).",
      choices: [],
      answer: "4/10",
      hints: [
        "Same bottom number (10)! ➖",
        "Subtract the tops: 7 minus 3 = 4.",
        "The answer is 4/10!"
      ],
      explanation: [
        "Same bottom! Subtract tops: 7 − 3 = 4. ➖",
        "4/10 can also be written as 2/5!",
        "The answer is <span class='math'>4/10</span> (or 2/5). ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>8/9 − 5/9</span>?",
      choices: ["3/0", "3/9", "13/9", "3/18"],
      answer: "3/9",
      hints: [
        "Same bottom number (9)! ➖",
        "Subtract the tops: 8 minus 5 = 3.",
        "Keep the 9 on the bottom: 3/9!"
      ],
      explanation: [
        "Same bottom! Subtract tops: 8 − 5 = 3. ➖",
        "3/9 is the same as 1/3!",
        "The answer is <span class='math'>3/9</span> (or 1/3). ⭐"
      ]
    }
  ],

  // Topic 9: Fraction Word Problems
  [
    {
      type: "mc",
      difficulty: 1,
      question: "A cake is cut into <span class='math'>6</span> pieces. You eat <span class='math'>2</span> and your friend eats <span class='math'>1</span>. What fraction of the cake is left?",
      choices: ["1/2", "1/3", "2/6", "3/6"],
      answer: "3/6",
      hints: [
        "You ate 2 pieces, your friend ate 1. 🍰",
        "That\u2019s 2 + 1 = 3 pieces eaten!",
        "6 minus 3 = 3 pieces left. That\u2019s 3/6!"
      ],
      explanation: [
        "You ate 2/6, your friend ate 1/6. Total: 3/6. 🍰",
        "Left over: 6/6 minus 3/6 = 3/6.",
        "<span class='math'>3/6</span> (or 1/2) of the cake is left! ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Sam read <span class='math'>2/5</span> of a book on Monday and <span class='math'>1/5</span> on Tuesday. What fraction has he read so far? Write as a fraction.",
      choices: [],
      answer: "3/5",
      hints: [
        "Add what Sam read! 📖",
        "Same bottom number (5). Add the tops!",
        "2 + 1 = 3. So he read 3/5!"
      ],
      explanation: [
        "2/5 + 1/5 = 3/5. Same bottom, add tops! 📖",
        "Sam read 3 out of 5 parts so far.",
        "He read <span class='math'>3/5</span> of the book! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A recipe needs <span class='math'>3/4</span> cup of flour. You only have <span class='math'>1/4</span> cup. How much more flour do you need?",
      choices: ["1/4", "2/4", "3/4", "4/4"],
      answer: "2/4",
      hints: [
        "You need 3/4 but only have 1/4. 🧁",
        "How much more? Subtract!",
        "3 minus 1 = 2. You need 2/4 more!"
      ],
      explanation: [
        "3/4 minus 1/4 = 2/4 (that\u2019s 1/2). 🧁",
        "You need 2/4 more cup of flour!",
        "The answer is <span class='math'>2/4</span> (or 1/2) cup. 🎯"
      ]
    }
  ]
];
