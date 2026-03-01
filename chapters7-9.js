// Leon's Math Academy — Chapters 7-9: Decimals, Geometry Basics, Measurement
// Populates WORLDS[6], WORLDS[7], WORLDS[8]

/* ======================================================================
   WORLD 6 — DECIMAL DEPTHS (ages 8-11)
   ====================================================================== */
WORLDS[6].pool = {

  /* ---------- TUTORIAL (15 questions) ---------- */
  tutorial: [

    // --- Topic 1: Decimal place value (tenths, hundredths) ---
    {
      type: "mc", difficulty: 1,
      question: "In the number <b>3.7</b>, what does the <b>7</b> represent?",
      choices: ["7 ones", "7 tens", "7 tenths", "7 hundredths"],
      answer: "7 tenths",
      hints: [
        "The 7 is right after the dot. \u2728",
        "The first spot after the dot is tenths.",
        "So the 7 means 7 tenths! \ud83c\udf1f"
      ],
      explanation: [
        "The 3 is before the dot. The 7 is after it.",
        "The first spot after the dot is <b>tenths</b>.",
        "So the 7 means <b>7 tenths</b>. Good job! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "In the number <b>0.46</b>, what does the <b>6</b> represent?",
      choices: ["6 tenths", "6 ones", "6 hundredths", "6 tens"],
      answer: "6 hundredths",
      hints: [
        "After the dot: first spot, second spot.",
        "The 4 is in the first spot (tenths).",
        "The 6 is in the second spot. That\u2019s hundredths! \ud83d\udca1"
      ],
      explanation: [
        "The 4 is in the first spot after the dot.",
        "The 6 is in the <b>second</b> spot after the dot.",
        "The second spot is hundredths. So it\u2019s <b>6 hundredths</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "What is the value of the digit <b>5</b> in the number <b>12.53</b>?",
      choices: ["5 ones", "5 hundredths", "5 tenths", "50 hundredths"],
      answer: "5 tenths",
      hints: [
        "Find the dot. Where is the 5?",
        "The 5 is right after the dot.",
        "That first spot means tenths! \ud83d\udc4d"
      ],
      explanation: [
        "The dot is between 2 and 5.",
        "The 5 is in the <b>first spot</b> after the dot.",
        "So the 5 means <b>5 tenths</b>. You got this! \ud83c\udf1f"
      ]
    },

    // --- Topic 2: Reading/writing decimals ---
    {
      type: "mc", difficulty: 1,
      question: "How do you read the number <b>0.5</b>?",
      choices: ["Five hundredths", "Five tenths", "Fifty", "Five ones"],
      answer: "Five tenths",
      hints: [
        "There is one number after the dot.",
        "One spot after the dot = tenths.",
        "So 0.5 is five tenths! \ud83d\ude0a"
      ],
      explanation: [
        "The 5 is in the <b>tenths</b> spot.",
        "We say <b>five tenths</b>.",
        "It\u2019s like having 5 out of 10 slices! \ud83c\udf55"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "Which decimal represents <b>two and seventy-five hundredths</b>?",
      choices: ["27.5", "2.75", "0.275", "275"],
      answer: "2.75",
      hints: [
        "\"Two and\" means 2 is before the dot.",
        "\"Seventy-five hundredths\" goes after the dot.",
        "Put them together: 2.75! \ud83e\udde9"
      ],
      explanation: [
        "\"Two\" is the big number: 2.",
        "\"Seventy-five hundredths\" is .75 after the dot.",
        "Together that\u2019s <b>2.75</b>. Nice work! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "How do you write <b>nine tenths</b> as a decimal?",
      choices: ["9.0", "0.09", "0.9", "90"],
      answer: "0.9",
      hints: [
        "Tenths = one spot after the dot.",
        "Put a 9 right after the dot.",
        "That gives us 0.9! \u2728"
      ],
      explanation: [
        "\"Nine tenths\" means 9 in the tenths spot.",
        "The tenths spot is right after the dot.",
        "So nine tenths is <b>0.9</b>. Great job! \ud83c\udf1f"
      ]
    },

    // --- Topic 3: Comparing decimals ---
    {
      type: "mc", difficulty: 2,
      question: "Which is greater: <b>0.3</b> or <b>0.29</b>?",
      choices: ["0.29", "They are equal", "0.3", "Cannot tell"],
      answer: "0.3",
      hints: [
        "Make them the same length: 0.30 and 0.29.",
        "Now compare 30 and 29.",
        "30 is bigger than 29! \ud83d\udcaa"
      ],
      explanation: [
        "Write 0.3 as <b>0.30</b>. Adding a zero is OK!",
        "Now look: 0.30 vs 0.29. That\u2019s 30 vs 29.",
        "<b>0.3 is bigger</b> than 0.29! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Put these decimals in order from <b>least to greatest</b>: <b>0.5, 0.05, 0.55</b>",
      choices: [
        "0.55, 0.5, 0.05",
        "0.05, 0.5, 0.55",
        "0.5, 0.05, 0.55",
        "0.05, 0.55, 0.5"
      ],
      answer: "0.05, 0.5, 0.55",
      hints: [
        "Make them all the same length: 0.50, 0.05, 0.55.",
        "Now compare: 5, 50, and 55.",
        "Smallest to biggest: 5, 50, 55! \ud83d\udcc8"
      ],
      explanation: [
        "Write them as: 0.50, 0.05, 0.55.",
        "Think of them as 5, 50, and 55 pennies.",
        "Least to greatest: <b>0.05, 0.5, 0.55</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which symbol makes this true? <b>0.7 ___ 0.70</b>",
      choices: ["<", ">", "=", "Cannot tell"],
      answer: "=",
      hints: [
        "Adding a zero at the end doesn\u2019t change it.",
        "0.7 is 7 tenths. 0.70 is also 7 tenths.",
        "They are the same! \ud83e\udd1d"
      ],
      explanation: [
        "0.7 and 0.70 are the same amount.",
        "The extra zero doesn\u2019t change the number.",
        "So 0.7 <b>=</b> 0.70. They\u2019re twins! \ud83d\udc6f"
      ]
    },

    // --- Topic 4: Rounding decimals ---
    {
      type: "mc", difficulty: 2,
      question: "Round <b>3.47</b> to the nearest tenth.",
      choices: ["3.4", "3.5", "3.0", "3.47"],
      answer: "3.5",
      hints: [
        "Look at the number after the 4. It\u2019s 7.",
        "7 is big (5 or more). So round UP! \u2b06\ufe0f",
        "The 4 goes up to 5. Answer: 3.5!"
      ],
      explanation: [
        "Look at the 7 (the second number after the dot).",
        "7 is 5 or more, so we round <b>up</b>. \u2b06\ufe0f",
        "The 4 goes up to 5. The answer is <b>3.5</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Round <b>6.23</b> to the nearest tenth.",
      choices: ["6.3", "6.2", "6.0", "6.20"],
      answer: "6.2",
      hints: [
        "Look at the number after the 2. It\u2019s 3.",
        "3 is small (less than 5). Round DOWN! \u2b07\ufe0f",
        "The 2 stays. Answer: 6.2!"
      ],
      explanation: [
        "Look at the 3 (the second number after the dot).",
        "3 is less than 5, so we round <b>down</b>. \u2b07\ufe0f",
        "The 2 stays the same. The answer is <b>6.2</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Round <b>0.95</b> to the nearest tenth.",
      choices: ["0.9", "1.0", "0.10", "0.90"],
      answer: "1.0",
      hints: [
        "The 5 says round UP! \u2b06\ufe0f",
        "The 9 goes up to 10. But wait\u2026",
        "10 tenths = 1 whole! So it\u2019s 1.0! \ud83c\udf89"
      ],
      explanation: [
        "The 5 tells us to round up. \u2b06\ufe0f",
        "The 9 goes up to 10, and that makes 1 whole!",
        "So 0.95 rounds to <b>1.0</b>. Cool, right? \ud83c\udf1f"
      ]
    },

    // --- Topic 5: Decimals on a number line ---
    {
      type: "mc", difficulty: 2,
      question: "On a number line from 0 to 1 divided into <b>10 equal parts</b>, which decimal is at the <b>3rd mark</b>?",
      choices: ["0.03", "0.3", "3.0", "0.33"],
      answer: "0.3",
      hints: [
        "The line has 10 little jumps. Each jump is 0.1.",
        "Count: jump 1 = 0.1, jump 2 = 0.2\u2026",
        "Jump 3 = 0.3! \ud83c\udfc3"
      ],
      explanation: [
        "Each little piece is <b>0.1</b> (one tenth).",
        "Count the marks: 0.1, 0.2, <b>0.3</b>!",
        "The 3rd mark is at <b>0.3</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which decimal is exactly <b>halfway</b> between <b>0.4</b> and <b>0.5</b>?",
      choices: ["0.40", "0.45", "0.44", "0.50"],
      answer: "0.45",
      hints: [
        "Think: 0.40 and 0.50. What\u2019s in the middle?",
        "Right between 40 and 50 is 45.",
        "So the answer is 0.45! \ud83c\udfaf"
      ],
      explanation: [
        "Think of it as 40 and 50 pennies.",
        "Halfway between 40 and 50 is 45.",
        "So halfway is <b>0.45</b>! Right in the middle! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "On a number line, which of these is closest to <b>1</b>?",
      choices: ["0.8", "0.89", "0.9", "0.98"],
      answer: "0.98",
      hints: [
        "Which number is nearest to 1?",
        "0.98 is almost 1. Just 2 tiny bits away!",
        "The closer to 1, the better! \ud83c\udfaf"
      ],
      explanation: [
        "0.98 is only 0.02 away from 1.",
        "That\u2019s the tiniest gap of all the choices!",
        "<b>0.98</b> is closest to 1! Almost there! \ud83c\udf1f"
      ]
    }
  ],

  /* ---------- CHALLENGE (15 questions) ---------- */
  challenge: [

    // --- Topic 1: Adding decimals ---
    {
      type: "numeric", difficulty: 2,
      question: "What is <b>1.5 + 2.3</b>?",
      choices: [],
      answer: "3.8",
      hints: [
        "Line up the dots! 1.5 + 2.3. \u270d\ufe0f",
        "Add the tenths: 5 + 3 = 8.",
        "Add the ones: 1 + 2 = 3. It\u2019s 3.8!"
      ],
      explanation: [
        "Line up the dots on top of each other. \u270d\ufe0f",
        "Tenths: 5 + 3 = 8. Ones: 1 + 2 = 3.",
        "The answer is <b>3.8</b>! Nice adding! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "Calculate <b>4.26 + 3.58</b>.",
      choices: [],
      answer: "7.84",
      hints: [
        "Start on the right: 6 + 8 = 14. Write 4, carry 1. \u270d\ufe0f",
        "Next: 2 + 5 + 1 = 8.",
        "Last: 4 + 3 = 7. The answer is 7.84!"
      ],
      explanation: [
        "Right side first: 6 + 8 = 14. Write 4, carry 1. \u270d\ufe0f",
        "Middle: 2 + 5 + 1 = 8.",
        "Left side: 4 + 3 = 7. The answer is <b>7.84</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "What is <b>0.7 + 0.65</b>?",
      choices: [],
      answer: "1.35",
      hints: [
        "Make them match: write 0.70 + 0.65. \u270d\ufe0f",
        "Right side: 0 + 5 = 5. Middle: 7 + 6 = 13!",
        "Write 3, carry 1. Ones: 0 + 0 + 1 = 1. It\u2019s 1.35!"
      ],
      explanation: [
        "Write it as 0.70 + 0.65. \u270d\ufe0f",
        "Right: 0 + 5 = 5. Middle: 7 + 6 = 13 (write 3, carry 1).",
        "Left: 0 + 0 + 1 = 1. The answer is <b>1.35</b>! \ud83c\udf1f"
      ]
    },

    // --- Topic 2: Subtracting decimals ---
    {
      type: "numeric", difficulty: 2,
      question: "What is <b>5.7 \u2212 2.4</b>?",
      choices: [],
      answer: "3.3",
      hints: [
        "Line up the dots! 5.7 \u2212 2.4. \u270d\ufe0f",
        "Tenths: 7 \u2212 4 = 3.",
        "Ones: 5 \u2212 2 = 3. It\u2019s 3.3!"
      ],
      explanation: [
        "Line up the dots: 5.7 \u2212 2.4. \u270d\ufe0f",
        "Tenths: 7 \u2212 4 = 3. Ones: 5 \u2212 2 = 3.",
        "The answer is <b>3.3</b>! You\u2019re a star! \u2b50"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "Calculate <b>8.05 \u2212 3.62</b>.",
      choices: [],
      answer: "4.43",
      hints: [
        "Right side: 5 \u2212 2 = 3. \u270d\ufe0f",
        "Middle: 0 \u2212 6? Too small! Borrow from the 8.",
        "Now it\u2019s 10 \u2212 6 = 4. And 7 \u2212 3 = 4. It\u2019s 4.43!"
      ],
      explanation: [
        "Right side: 5 \u2212 2 = 3. \u270d\ufe0f",
        "Middle: 0 is too small. Borrow! Now 10 \u2212 6 = 4.",
        "Left: 7 \u2212 3 = 4. The answer is <b>4.43</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "What is <b>10.0 \u2212 4.75</b>?",
      choices: [],
      answer: "5.25",
      hints: [
        "Write it as 10.00 \u2212 4.75. \u270d\ufe0f",
        "You need to borrow a few times. Take it slow!",
        "Right: 10 \u2212 5 = 5. Middle: 9 \u2212 7 = 2. Left: 9 \u2212 4 = 5."
      ],
      explanation: [
        "Write as 10.00 \u2212 4.75. \u270d\ufe0f",
        "Borrow step by step. Right: 5. Middle: 2. Left: 5.",
        "The answer is <b>5.25</b>! Great work! \ud83c\udf1f"
      ]
    },

    // --- Topic 3: Decimals to fractions ---
    {
      type: "mc", difficulty: 2,
      question: "What fraction is equal to <b>0.25</b>?",
      choices: ["1/5", "2/5", "1/4", "1/25"],
      answer: "1/4",
      hints: [
        "0.25 is like 25 pennies out of 100. \ud83e\ude99",
        "25 out of 100. Can you make that smaller?",
        "25 \u00f7 25 = 1, 100 \u00f7 25 = 4. So it\u2019s 1/4!"
      ],
      explanation: [
        "0.25 = 25 out of 100. Think of a dollar! \ud83d\udcb5",
        "25/100 gets smaller: 1/4.",
        "So <b>0.25 = 1/4</b>. That\u2019s one quarter! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which fraction equals <b>0.5</b>?",
      choices: ["1/5", "5/100", "1/2", "5/20"],
      answer: "1/2",
      hints: [
        "0.5 means 5 out of 10. \ud83c\udf55",
        "5 out of 10 is like half a pizza!",
        "Half = 1/2! \ud83c\udf89"
      ],
      explanation: [
        "0.5 = 5 out of 10.",
        "5/10 is the same as 1/2.",
        "<b>0.5 = 1/2</b>. That\u2019s half! \ud83c\udf55"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "What fraction is equal to <b>0.75</b>?",
      choices: ["7/5", "3/4", "75/10", "7/10"],
      answer: "3/4",
      hints: [
        "0.75 is like 75 pennies out of 100. \ud83e\ude99",
        "75 out of 100. Make it smaller!",
        "75 \u00f7 25 = 3, 100 \u00f7 25 = 4. It\u2019s 3/4!"
      ],
      explanation: [
        "0.75 = 75 out of 100. \ud83e\ude99",
        "75/100 gets smaller: 3/4.",
        "<b>0.75 = 3/4</b>. That\u2019s three quarters! \ud83c\udf1f"
      ]
    },

    // --- Topic 4: Fractions to decimals ---
    {
      type: "mc", difficulty: 2,
      question: "What decimal is equal to <b>3/4</b>?",
      choices: ["0.25", "0.34", "0.75", "3.4"],
      answer: "0.75",
      hints: [
        "Split 3 into 4 equal parts. \ud83c\udf55",
        "3 \u00f7 4 = ? Think of 3 pizzas shared by 4 friends.",
        "Each friend gets 0.75! \ud83c\udf1f"
      ],
      explanation: [
        "Divide 3 by 4: 3 \u00f7 4 = 0.75. \ud83c\udf55",
        "Think: 3 cookies shared by 4 kids.",
        "<b>3/4 = 0.75</b>. Yum! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Convert <b>1/5</b> to a decimal.",
      choices: ["0.15", "0.5", "0.2", "1.5"],
      answer: "0.2",
      hints: [
        "Split 1 thing into 5 equal parts. \u2702\ufe0f",
        "1 \u00f7 5 = ? Each part is small.",
        "1 \u00f7 5 = 0.2! Each piece is 0.2!"
      ],
      explanation: [
        "Divide: 1 \u00f7 5 = 0.2. \u2702\ufe0f",
        "Think: 1 candy bar cut into 5 pieces.",
        "<b>1/5 = 0.2</b>. Nice! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "What decimal is equal to <b>1/8</b>?",
      choices: ["0.8", "0.18", "0.125", "0.13"],
      answer: "0.125",
      hints: [
        "Split 1 thing into 8 equal parts. \ud83c\udf70",
        "1 \u00f7 8 is a tiny piece.",
        "1 \u00f7 8 = 0.125! A small slice! \ud83c\udf1f"
      ],
      explanation: [
        "Divide: 1 \u00f7 8 = 0.125. \ud83c\udf70",
        "It\u2019s a small number because 8 parts is a lot of pieces!",
        "<b>1/8 = 0.125</b>. You\u2019re so smart! \ud83c\udf1f"
      ]
    },

    // --- Topic 5: Word problems with decimals ---
    {
      type: "numeric", difficulty: 2,
      question: "Emma has <b>$5.50</b>. She buys a pencil for <b>$1.25</b>. How much money does she have left?",
      choices: [],
      answer: "4.25",
      hints: [
        "She spends some money. Take it away! \ud83d\udcb0",
        "$5.50 \u2212 $1.25. Line up the dots!",
        "Right: 10 \u2212 5 = 5. Middle: 4 \u2212 2 = 2. Left: 4 \u2212 1 = 4."
      ],
      explanation: [
        "Take away what she spent: $5.50 \u2212 $1.25. \ud83d\udcb0",
        "Do the math step by step from right to left.",
        "Emma has <b>$4.25</b> left! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 3,
      question: "Jake ran <b>2.4 km</b> on Monday and <b>3.75 km</b> on Tuesday. How many km did he run in total?",
      choices: [],
      answer: "6.15",
      hints: [
        "Add both days together! \ud83c\udfc3",
        "Write 2.40 + 3.75. Make them match!",
        "Right: 0 + 5 = 5. Middle: 4 + 7 = 11. Carry the 1!"
      ],
      explanation: [
        "Write as 2.40 + 3.75. \ud83c\udfc3",
        "Add from right to left. Don\u2019t forget to carry!",
        "Jake ran <b>6.15 km</b> total! Way to go, Jake! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 3,
      question: "A ribbon is <b>8.5 meters</b> long. Maria cuts off <b>3.78 meters</b>. How many meters of ribbon remain?",
      choices: [],
      answer: "4.72",
      hints: [
        "She cuts some off. Take it away! \u2702\ufe0f",
        "Write 8.50 \u2212 3.78. Line up the dots!",
        "You\u2019ll need to borrow. Take it slow!"
      ],
      explanation: [
        "Write as 8.50 \u2212 3.78. \u2702\ufe0f",
        "Subtract from right to left. Borrow when you need to!",
        "<b>4.72 meters</b> of ribbon are left! \ud83c\udf1f"
      ]
    }
  ],

  /* ---------- BOSS (10 questions) ---------- */
  boss: [
    {
      type: "mc", difficulty: 2,
      question: "Which decimal is between <b>0.6</b> and <b>0.7</b>?",
      choices: ["0.57", "0.76", "0.65", "0.8"],
      answer: "0.65",
      hints: [
        "Think: 0.60 to 0.70. \ud83d\udcca",
        "We need a number in between those two.",
        "65 is between 60 and 70! \ud83c\udfaf"
      ],
      explanation: [
        "Think of 60 to 70. \ud83d\udcca",
        "65 is right in between! That\u2019s 0.65.",
        "<b>0.65</b> is between 0.6 and 0.7! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "What is <b>3.6 + 4.48</b>?",
      choices: [],
      answer: "8.08",
      hints: [
        "Write as 3.60 + 4.48. Match the lengths! \u270d\ufe0f",
        "Right: 0 + 8 = 8. Middle: 6 + 4 = 10!",
        "Write 0, carry 1. Left: 3 + 4 + 1 = 8!"
      ],
      explanation: [
        "Write as 3.60 + 4.48. \u270d\ufe0f",
        "Add from right to left. Carry when it\u2019s 10 or more!",
        "The answer is <b>8.08</b>! Awesome! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "What is <b>7.2 \u2212 3.85</b>?",
      choices: [],
      answer: "3.35",
      hints: [
        "Write as 7.20 \u2212 3.85. \u270d\ufe0f",
        "0 \u2212 5? Too small! Borrow!",
        "Keep going step by step. You can do it! \ud83d\udcaa"
      ],
      explanation: [
        "Write as 7.20 \u2212 3.85. \u270d\ufe0f",
        "Borrow when the top number is too small.",
        "The answer is <b>3.35</b>! Great job! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Round <b>4.86</b> to the nearest tenth.",
      choices: ["4.8", "4.9", "4.80", "5.0"],
      answer: "4.9",
      hints: [
        "Look at the 6 after the 8. \ud83d\udc40",
        "6 is big (5 or more). Round UP! \u2b06\ufe0f",
        "The 8 goes up to 9!"
      ],
      explanation: [
        "The 6 tells us to round UP. \u2b06\ufe0f",
        "The 8 in the tenths spot goes up to 9.",
        "4.86 rounds to <b>4.9</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 3,
      question: "Which shows these in order from <b>greatest to least</b>? <b>0.4, 0.44, 0.04, 0.404</b>",
      choices: [
        "0.44, 0.404, 0.4, 0.04",
        "0.04, 0.4, 0.404, 0.44",
        "0.44, 0.4, 0.404, 0.04",
        "0.404, 0.44, 0.4, 0.04"
      ],
      answer: "0.44, 0.404, 0.4, 0.04",
      hints: [
        "Make them all the same length with zeros. \u270d\ufe0f",
        "0.400, 0.440, 0.040, 0.404.",
        "Biggest to smallest: 440, 404, 400, 40! \ud83d\udcca"
      ],
      explanation: [
        "Add zeros to make them even: 0.400, 0.440, 0.040, 0.404.",
        "Now sort: 440, 404, 400, 40.",
        "Biggest to smallest: <b>0.44, 0.404, 0.4, 0.04</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "What fraction equals <b>0.6</b> in simplest form?",
      choices: ["6/100", "3/5", "6/5", "1/6"],
      answer: "3/5",
      hints: [
        "0.6 means 6 out of 10. \ud83c\udf55",
        "Can you make 6/10 smaller?",
        "Cut both in half: 3/5! \u2702\ufe0f"
      ],
      explanation: [
        "0.6 = 6 out of 10. \ud83c\udf55",
        "Cut both in half: 6/10 becomes 3/5.",
        "<b>0.6 = 3/5</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 3,
      question: "A book costs <b>$12.49</b>. Tax is <b>$0.87</b>. You pay with a <b>$20</b> bill. What is your change?",
      choices: [],
      answer: "6.64",
      hints: [
        "First add the cost + tax. \ud83d\udcb0",
        "$12.49 + $0.87 = $13.36.",
        "Now: $20.00 \u2212 $13.36 = your change!"
      ],
      explanation: [
        "Total cost: $12.49 + $0.87 = $13.36. \ud83d\udcb0",
        "Change: $20.00 \u2212 $13.36 = $6.64.",
        "Your change is <b>$6.64</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Convert <b>2/5</b> to a decimal.",
      choices: ["0.25", "0.4", "0.52", "2.5"],
      answer: "0.4",
      hints: [
        "Split 2 into 5 equal parts. \u2702\ufe0f",
        "2 \u00f7 5 = ? Think step by step.",
        "2 \u00f7 5 = 0.4! \ud83c\udf1f"
      ],
      explanation: [
        "Divide: 2 \u00f7 5 = 0.4. \u2702\ufe0f",
        "Think: 20 \u00f7 5 = 4. Put the dot back!",
        "<b>2/5 = 0.4</b>! Nice work! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 3,
      question: "Three friends share a bill of <b>$24.75</b> equally. How much does each person pay?",
      choices: [],
      answer: "8.25",
      hints: [
        "Split the money into 3 equal piles. \ud83d\udcb5",
        "$24 \u00f7 3 = $8. Now split the leftover $0.75.",
        "$0.75 \u00f7 3 = $0.25. Add them up!"
      ],
      explanation: [
        "Split: $24 \u00f7 3 = $8. Then $0.75 \u00f7 3 = $0.25. \ud83d\udcb5",
        "$8 + $0.25 = $8.25.",
        "Each friend pays <b>$8.25</b>! Fair and square! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 3,
      question: "Which is the <b>best estimate</b> for <b>4.87 + 3.14</b>?",
      choices: ["7", "8", "9", "10"],
      answer: "8",
      hints: [
        "Round each number to the nearest whole. \ud83e\uddd0",
        "4.87 is close to 5. 3.14 is close to 3.",
        "5 + 3 = 8! \ud83c\udfaf"
      ],
      explanation: [
        "4.87 is close to 5. 3.14 is close to 3. \ud83e\uddd0",
        "5 + 3 = 8.",
        "The best guess is <b>8</b>! Smart thinking! \ud83c\udf1f"
      ]
    }
  ]
};


/* ======================================================================
   WORLD 7 — SHAPE STRONGHOLD (Geometry Basics, ages 7-10)
   ====================================================================== */
WORLDS[7].pool = {

  /* ---------- TUTORIAL (15 questions) ---------- */
  tutorial: [

    // --- Topic 1: Identifying 2D shapes ---
    {
      type: "mc", difficulty: 1,
      question: "Which shape has <b>3 sides</b> and <b>3 corners</b>?",
      choices: ["Square", "Triangle", "Circle", "Rectangle"],
      answer: "Triangle",
      hints: [
        "Count the sides. Which has exactly 3? \ud83d\udd22",
        "A square has 4 sides. A circle is round.",
        "\"Tri\" means three! \ud83d\udd3a"
      ],
      explanation: [
        "A shape with 3 sides is a <b>triangle</b>! \ud83d\udd3a",
        "\"Tri\" means three. Three sides, three corners!",
        "Squares have 4 sides. Circles have none!"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "A <b>hexagon</b> has how many sides?",
      choices: ["4", "5", "6", "8"],
      answer: "6",
      hints: [
        "\"Hex\" means six! \u2b21",
        "Think of a honeycomb. \ud83c\udf6f",
        "Count the sides on a honeycomb piece: 6!"
      ],
      explanation: [
        "\"Hex\" means six. \u2b21",
        "A <b>hexagon</b> has <b>6 sides</b>!",
        "Bees make hexagons in their honeycomb! \ud83d\udc1d"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "Which shape has <b>no straight sides</b> and <b>no corners</b>?",
      choices: ["Rectangle", "Triangle", "Circle", "Pentagon"],
      answer: "Circle",
      hints: [
        "Which shape is perfectly round? \u2b55",
        "The others all have straight lines.",
        "This shape is like a ball from the top!"
      ],
      explanation: [
        "A <b>circle</b> has no straight sides! \u2b55",
        "It\u2019s perfectly round with no corners.",
        "All the other shapes have straight sides."
      ]
    },

    // --- Topic 2: Properties of shapes (sides, corners/vertices) ---
    {
      type: "mc", difficulty: 1,
      question: "How many vertices (corners) does a <b>rectangle</b> have?",
      choices: ["2", "3", "4", "5"],
      answer: "4",
      hints: [
        "A corner is where two sides meet. \ud83d\udc46",
        "A rectangle has 4 sides.",
        "Count the corners: top-left, top-right\u2026"
      ],
      explanation: [
        "A corner is where two sides meet. \ud83d\udc46",
        "A rectangle has 4 corners (we call them vertices).",
        "So a rectangle has <b>4 vertices</b>! \ud83d\udfe7"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "A <b>pentagon</b> has how many sides?",
      choices: ["4", "5", "6", "7"],
      answer: "5",
      hints: [
        "\"Penta\" means five! \u2b50",
        "Think of a star with 5 points.",
        "A pentagon has 5 straight sides!"
      ],
      explanation: [
        "\"Penta\" means five! \u2b50",
        "A <b>pentagon</b> has <b>5 sides</b>.",
        "There\u2019s a big building called the Pentagon too! \ud83c\udfe2"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "Which shape has <b>4 equal sides</b> and <b>4 right angles</b>?",
      choices: ["Rectangle", "Triangle", "Circle", "Square"],
      answer: "Square",
      hints: [
        "All 4 sides are the same length. \ud83d\udccf",
        "All 4 corners are the same (right angles).",
        "It\u2019s like a box with all sides equal! \ud83d\udfe6"
      ],
      explanation: [
        "A <b>square</b> has 4 equal sides! \ud83d\udfe6",
        "All 4 corners make an L shape (right angles).",
        "A square is a special rectangle!"
      ]
    },

    // --- Topic 3: Lines of symmetry ---
    {
      type: "mc", difficulty: 1,
      question: "A <b>line of symmetry</b> divides a shape into two parts that are:",
      choices: ["Different sizes", "Mirror images of each other", "Different shapes", "The same color"],
      answer: "Mirror images of each other",
      hints: [
        "Think about folding paper in half. \ud83e\udded",
        "If both sides match up, that fold is a line of symmetry!",
        "The two halves look like a mirror! \ud83e\ude9e"
      ],
      explanation: [
        "A line of symmetry makes two <b>matching halves</b>! \ud83e\ude9e",
        "Fold the shape on the line. Both sides match!",
        "Like the letter A \u2014 fold it down the middle!"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "How many lines of symmetry does a <b>square</b> have?",
      choices: ["1", "2", "4", "8"],
      answer: "4",
      hints: [
        "Try folding a square different ways. \ud83d\udfe6",
        "Fold it left-right, top-bottom, and corner to corner.",
        "That\u2019s 4 ways it folds perfectly! \ud83c\udf1f"
      ],
      explanation: [
        "A square has <b>4 lines of symmetry</b>! \ud83d\udfe6",
        "Up-down, left-right, and 2 corner folds.",
        "Each fold makes matching halves! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "How many lines of symmetry does a <b>circle</b> have?",
      choices: ["0", "4", "8", "Infinite (unlimited)"],
      answer: "Infinite (unlimited)",
      hints: [
        "Fold a circle in half any way you want! \u2b55",
        "Every fold through the middle works!",
        "You can fold it a million ways. It never stops!"
      ],
      explanation: [
        "A <b>circle</b> has <b>unlimited</b> symmetry lines! \u2b55",
        "Any line through the center makes matching halves.",
        "You can\u2019t count them all \u2014 there are too many! \ud83e\udd2f"
      ]
    },

    // --- Topic 4: Classifying triangles (by sides) ---
    {
      type: "mc", difficulty: 2,
      question: "A triangle with <b>all three sides equal</b> is called:",
      choices: ["Scalene", "Isosceles", "Equilateral", "Right"],
      answer: "Equilateral",
      hints: [
        "\"Equi\" means equal. \"Lateral\" means side. \ud83d\udd3a",
        "All 3 sides are the same length!",
        "Equal sides = equilateral!"
      ],
      explanation: [
        "All 3 sides the same = <b>equilateral</b>! \ud83d\udd3a",
        "\"Equi\" means equal. All sides match!",
        "All 3 corners are the same size too! 60\u00b0 each!"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "A triangle with <b>exactly two sides</b> the same length is called:",
      choices: ["Equilateral", "Isosceles", "Scalene", "Obtuse"],
      answer: "Isosceles",
      hints: [
        "Not all 3 sides the same (that\u2019s equilateral). \ud83d\udd3a",
        "Not all sides different (that\u2019s scalene).",
        "Two matching sides = isosceles!"
      ],
      explanation: [
        "Two sides the same = <b>isosceles</b>! \ud83d\udd3a",
        "It looks like a triangle with two matching legs.",
        "The two same-length sides are like twins! \ud83d\udc6f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "A triangle where <b>no sides are the same length</b> is called:",
      choices: ["Equilateral", "Isosceles", "Scalene", "Regular"],
      answer: "Scalene",
      hints: [
        "Equilateral = all the same. Isosceles = two the same. \ud83d\udd3a",
        "What if NO sides match?",
        "All different = scalene!"
      ],
      explanation: [
        "No sides the same = <b>scalene</b>! \ud83d\udd3a",
        "Every side is a different length.",
        "Every corner is a different size too!"
      ]
    },

    // --- Topic 5: Classifying quadrilaterals ---
    {
      type: "mc", difficulty: 2,
      question: "Which quadrilateral has <b>4 equal sides</b> but does <b>NOT</b> necessarily have right angles?",
      choices: ["Rectangle", "Square", "Rhombus", "Trapezoid"],
      answer: "Rhombus",
      hints: [
        "A square has 4 equal sides AND right angles. \ud83d\udfe6",
        "We need 4 equal sides but the corners can be tilted.",
        "Think of a tilted square \u2014 like a diamond! \ud83d\udc8e"
      ],
      explanation: [
        "A <b>rhombus</b> has 4 equal sides. \ud83d\udc8e",
        "But its corners can be tilted, not just 90\u00b0.",
        "It looks like a diamond shape!"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which quadrilateral has <b>two pairs of parallel sides</b>?",
      choices: ["Trapezoid", "Parallelogram", "Triangle", "Pentagon"],
      answer: "Parallelogram",
      hints: [
        "\"Parallel\" is in the name! \ud83d\udee4\ufe0f",
        "Opposite sides run the same way, like train tracks.",
        "Rectangles and squares are special ones too!"
      ],
      explanation: [
        "A <b>parallelogram</b> has 2 pairs of parallel sides! \ud83d\udee4\ufe0f",
        "Opposite sides go the same way and are equal.",
        "Rectangles and squares are parallelograms too!"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "How is a <b>rectangle</b> different from a <b>square</b>?",
      choices: [
        "A rectangle has no right angles",
        "A square must have 4 equal sides; a rectangle only needs opposite sides equal",
        "A square has 5 sides",
        "A rectangle has more sides than a square"
      ],
      answer: "A square must have 4 equal sides; a rectangle only needs opposite sides equal",
      hints: [
        "Both have 4 right-angle corners. \ud83d\udfe6\ud83d\udfe7",
        "A square: ALL sides the same length.",
        "A rectangle: only opposite sides match."
      ],
      explanation: [
        "Both have 4 square corners! \ud83d\udfe6\ud83d\udfe7",
        "A <b>square</b> has ALL sides equal.",
        "A <b>rectangle</b> just needs opposite sides equal. Every square is a rectangle!"
      ]
    }
  ],

  /* ---------- CHALLENGE (15 questions) ---------- */
  challenge: [

    // --- Topic 1: 3D shapes ---
    {
      type: "mc", difficulty: 1,
      question: "Which 3D shape has <b>6 flat faces</b>, all of which are squares?",
      choices: ["Sphere", "Cylinder", "Cone", "Cube"],
      answer: "Cube",
      hints: [
        "Think of a dice or a block! \ud83c\udfb2",
        "Each side is a square. Count: 6 sides!",
        "A box where every side is the same! \ud83d\udce6"
      ],
      explanation: [
        "A <b>cube</b> has 6 square faces! \ud83c\udfb2",
        "All the sides are the same size.",
        "A dice is a cube! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "A <b>cylinder</b> has how many flat faces?",
      choices: ["0", "1", "2", "3"],
      answer: "2",
      hints: [
        "Think of a soup can! \ud83e\udd6b",
        "It has a circle on top and one on the bottom.",
        "The side wraps around. It\u2019s not flat!"
      ],
      explanation: [
        "A <b>cylinder</b> has <b>2 flat circles</b>! \ud83e\udd6b",
        "One circle on top, one on the bottom.",
        "The side is curved, like a soup can!"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which 3D shape has <b>one circular base</b> and comes to a <b>point</b> (apex)?",
      choices: ["Cube", "Cone", "Sphere", "Pyramid"],
      answer: "Cone",
      hints: [
        "Think of an ice cream cone! \ud83c\udf66",
        "A flat circle on the bottom.",
        "The sides go up to a point at the top!"
      ],
      explanation: [
        "A <b>cone</b> has a circle base and a point on top! \ud83c\udf66",
        "It has 1 flat face (the circle).",
        "Ice cream cones and party hats are cones! \ud83c\udf89"
      ]
    },

    // --- Topic 2: Parallel and perpendicular lines ---
    {
      type: "mc", difficulty: 2,
      question: "<b>Parallel lines</b> are lines that:",
      choices: [
        "Cross each other at a right angle",
        "Never meet and stay the same distance apart",
        "Meet at one point",
        "Are always vertical"
      ],
      answer: "Never meet and stay the same distance apart",
      hints: [
        "Think of train tracks! \ud83d\ude82",
        "They go side by side and never touch.",
        "They always stay the same distance apart!"
      ],
      explanation: [
        "<b>Parallel lines</b> never meet! \ud83d\ude82",
        "They go the same way, like train tracks.",
        "They always stay the same distance apart!"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "<b>Perpendicular lines</b> meet at what angle?",
      choices: ["45\u00b0", "60\u00b0", "90\u00b0", "180\u00b0"],
      answer: "90\u00b0",
      hints: [
        "Look at the corner of a book. \ud83d\udcd6",
        "That\u2019s a right angle \u2014 like an L shape.",
        "A right angle is 90 degrees!"
      ],
      explanation: [
        "<b>Perpendicular lines</b> meet at <b>90\u00b0</b>! \ud83d\udcd6",
        "That makes an L shape \u2014 a right angle!",
        "Look at any corner of a book to see one!"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which pair of lines on the letter <b>T</b> are perpendicular?",
      choices: [
        "The two ends of the top line",
        "The top horizontal line and the vertical line going down",
        "There are no perpendicular lines in T",
        "The top line is parallel to the bottom of the vertical line"
      ],
      answer: "The top horizontal line and the vertical line going down",
      hints: [
        "Look at the letter T. Where do lines meet? \ud83d\udd24",
        "One line goes across. One goes down.",
        "They make an L shape where they cross! \ud83d\udc4d"
      ],
      explanation: [
        "In the letter <b>T</b>, the top line and the down line meet. \ud83d\udd24",
        "They make a right angle (90\u00b0). That\u2019s <b>perpendicular</b>!",
        "The letters T, L, and H all have this! \ud83c\udf1f"
      ]
    },

    // --- Topic 3: Congruent and similar shapes ---
    {
      type: "mc", difficulty: 2,
      question: "<b>Congruent</b> shapes are shapes that:",
      choices: [
        "Have the same shape but different sizes",
        "Have the same shape AND the same size",
        "Have different shapes and sizes",
        "Are always circles"
      ],
      answer: "Have the same shape AND the same size",
      hints: [
        "\"Congruent\" means exactly the same! \ud83d\udc6f",
        "Same shape AND same size.",
        "You could put one on top of the other and they match!"
      ],
      explanation: [
        "<b>Congruent</b> = same shape AND same size! \ud83d\udc6f",
        "Put one on top of the other. They match perfectly!",
        "Like two cookies from the same cutter! \ud83c\udf6a"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Two shapes are <b>similar</b> but NOT congruent. What must be true?",
      choices: [
        "They are the same size but different shapes",
        "They are the same shape but different sizes",
        "They are completely different",
        "They have no angles in common"
      ],
      answer: "They are the same shape but different sizes",
      hints: [
        "Similar means they look the same. \ud83d\udd0d",
        "But NOT congruent means something is different.",
        "Same shape, but one is bigger or smaller!"
      ],
      explanation: [
        "<b>Similar</b> = same shape, different size! \ud83d\udd0d",
        "Like a big photo and a small copy.",
        "They look the same but one is bigger! \ud83d\uddbc\ufe0f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "A square with sides of 3 cm and a square with sides of 3 cm are:",
      choices: [
        "Similar but not congruent",
        "Congruent and similar",
        "Neither similar nor congruent",
        "Congruent but not similar"
      ],
      answer: "Congruent and similar",
      hints: [
        "Are they the same shape? Yes, both are squares! \ud83d\udfe6",
        "Are they the same size? Both are 3 cm!",
        "Same shape + same size = both congruent AND similar!"
      ],
      explanation: [
        "Both are squares. Both have 3 cm sides. \ud83d\udfe6",
        "Same shape + same size = <b>congruent</b>!",
        "All congruent shapes are also similar! <b>Both</b>! \ud83c\udf1f"
      ]
    },

    // --- Topic 4: Perimeter of rectangles ---
    {
      type: "numeric", difficulty: 2,
      question: "A rectangle has a length of <b>8 cm</b> and a width of <b>5 cm</b>. What is its perimeter?",
      choices: [],
      answer: "26",
      hints: [
        "Perimeter = the distance all the way around! \ud83d\udccf",
        "Add all 4 sides: long, short, long, short.",
        "8 + 5 + 8 + 5 = ? \ud83e\uddd0"
      ],
      explanation: [
        "Add all the sides: 8 + 5 + 8 + 5. \ud83d\udccf",
        "That\u2019s 16 + 10 = 26.",
        "The perimeter is <b>26 cm</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "A square has a perimeter of <b>36 cm</b>. What is the length of one side?",
      choices: [],
      answer: "9",
      hints: [
        "A square has 4 equal sides! \ud83d\udfe6",
        "All 4 sides together = 36 cm.",
        "36 \u00f7 4 = ? Split it into 4 equal parts!"
      ],
      explanation: [
        "A square has 4 equal sides. \ud83d\udfe6",
        "36 \u00f7 4 = 9.",
        "Each side is <b>9 cm</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "A rectangle has a length of <b>12 m</b> and a perimeter of <b>34 m</b>. What is its width?",
      choices: [],
      answer: "5",
      hints: [
        "Both long sides = 12 + 12 = 24 m. \ud83d\udccf",
        "Take that away from 34: 34 \u2212 24 = 10 m left.",
        "That\u2019s both short sides. 10 \u00f7 2 = ?"
      ],
      explanation: [
        "Both long sides: 12 + 12 = 24. \ud83d\udccf",
        "34 \u2212 24 = 10. That\u2019s both short sides.",
        "10 \u00f7 2 = <b>5 m</b>! \ud83c\udf1f"
      ]
    },

    // --- Topic 5: Word problems with shapes ---
    {
      type: "mc", difficulty: 2,
      question: "A garden is shaped like a <b>rectangle</b> with length <b>10 m</b> and width <b>6 m</b>. How much fencing is needed to go all the way around it?",
      choices: ["16 m", "32 m", "60 m", "26 m"],
      answer: "32 m",
      hints: [
        "Fencing goes all the way around! \ud83c\udf3b",
        "Add all 4 sides: 10 + 6 + 10 + 6.",
        "20 + 12 = 32!"
      ],
      explanation: [
        "All around the garden: 10 + 6 + 10 + 6. \ud83c\udf3b",
        "That\u2019s 20 + 12 = 32.",
        "You need <b>32 m</b> of fencing! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "A triangular sign has sides of <b>30 cm</b>, <b>30 cm</b>, and <b>20 cm</b>. What type of triangle is it?",
      choices: ["Equilateral", "Scalene", "Isosceles", "Right"],
      answer: "Isosceles",
      hints: [
        "How many sides are the same? \ud83d\udd3a",
        "Two sides are 30 cm. One side is 20 cm.",
        "Two matching sides = isosceles!"
      ],
      explanation: [
        "Two sides are 30 cm (they match!). \ud83d\udd3a",
        "Two equal sides = <b>isosceles</b> triangle!",
        "If all 3 matched, it would be equilateral! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which 3D shape would you get if you <b>stacked circles</b> on top of each other, getting larger then smaller?",
      choices: ["Cube", "Cone", "Sphere", "Cylinder"],
      answer: "Sphere",
      hints: [
        "Small circle, bigger, bigger, then smaller again. \u2b55",
        "That makes a round ball shape!",
        "Think of slicing a ball \u2014 every slice is a circle! \ud83c\udfbe"
      ],
      explanation: [
        "Stacking circles big then small makes a <b>sphere</b>! \ud83c\udfbe",
        "A sphere is a ball shape!",
        "Basketballs and the Earth are spheres! \ud83c\udf0d"
      ]
    }
  ],

  /* ---------- BOSS (10 questions) ---------- */
  boss: [
    {
      type: "mc", difficulty: 2,
      question: "An <b>octagon</b> has how many sides?",
      choices: ["6", "7", "8", "10"],
      answer: "8",
      hints: [
        "\"Oct\" means eight \u2014 like octopus! \ud83d\udc19",
        "An octopus has 8 arms!",
        "Think of a stop sign. Count the sides! \ud83d\uded1"
      ],
      explanation: [
        "\"Oct\" means eight! \ud83d\udc19",
        "An <b>octagon</b> has <b>8 sides</b>!",
        "Stop signs are octagons! \ud83d\uded1"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "A rectangular picture frame is <b>14 inches</b> long and <b>10 inches</b> wide. What is the perimeter?",
      choices: [],
      answer: "48",
      hints: [
        "Go all the way around the frame! \ud83d\uddbc\ufe0f",
        "Add all 4 sides: 14 + 10 + 14 + 10.",
        "28 + 20 = ? \ud83e\uddd0"
      ],
      explanation: [
        "Add all 4 sides: 14 + 10 + 14 + 10. \ud83d\uddbc\ufe0f",
        "That\u2019s 28 + 20 = 48.",
        "The perimeter is <b>48 inches</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "A 3D shape has <b>5 faces</b> (4 triangles and 1 square base). What is it?",
      choices: ["Cube", "Triangular prism", "Square pyramid", "Cone"],
      answer: "Square pyramid",
      hints: [
        "A square on the bottom. Triangles on the sides. \ud83d\udea9",
        "Think of the pyramids in Egypt! \ud83c\udff0",
        "4 triangle faces + 1 square bottom = 5 faces!"
      ],
      explanation: [
        "A <b>square pyramid</b>! Like in Egypt! \ud83c\udff0",
        "Square on the bottom, 4 triangles on the sides.",
        "That\u2019s 5 faces total! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "How many lines of symmetry does an <b>equilateral triangle</b> have?",
      choices: ["0", "1", "3", "6"],
      answer: "3",
      hints: [
        "All 3 sides are the same length! \ud83d\udd3a",
        "You can fold it from each corner to the middle of the other side.",
        "3 corners = 3 fold lines!"
      ],
      explanation: [
        "An equilateral triangle has <b>3 fold lines</b>! \ud83d\udd3a",
        "One from each corner to the other side.",
        "All 3 sides are equal, so 3 symmetry lines! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 3,
      question: "A rectangle has a perimeter of <b>22 cm</b>. Its length is <b>7 cm</b>. What is its width?",
      choices: ["4 cm", "8 cm", "15 cm", "3.5 cm"],
      answer: "4 cm",
      hints: [
        "Both long sides: 7 + 7 = 14. \ud83d\udccf",
        "Take that from 22: 22 \u2212 14 = 8.",
        "That\u2019s both short sides. 8 \u00f7 2 = ?"
      ],
      explanation: [
        "Both long sides: 7 + 7 = 14. \ud83d\udccf",
        "22 \u2212 14 = 8 left for both short sides.",
        "8 \u00f7 2 = <b>4 cm</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which of these is NOT a quadrilateral?",
      choices: ["Square", "Trapezoid", "Pentagon", "Rhombus"],
      answer: "Pentagon",
      hints: [
        "\"Quad\" means four sides. \ud83d\udd22",
        "Count the sides for each shape.",
        "\"Penta\" means five. That\u2019s too many! \u274c"
      ],
      explanation: [
        "\"Quad\" = four sides. \ud83d\udd22",
        "A <b>pentagon</b> has 5 sides. That\u2019s not 4!",
        "Squares, trapezoids, and rhombuses all have 4 sides. \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 3,
      question: "A shape has <b>opposite sides parallel</b> and <b>all angles are right angles</b>, but only <b>opposite sides are equal</b> (not all four). What is it?",
      choices: ["Square", "Rectangle (not square)", "Rhombus", "Trapezoid"],
      answer: "Rectangle (not square)",
      hints: [
        "It has 4 square corners (right angles). \ud83d\udfe7",
        "But NOT all 4 sides are the same length.",
        "Only the opposite sides match. Not a square!"
      ],
      explanation: [
        "4 right angles but not all sides equal. \ud83d\udfe7",
        "Only opposite sides are the same length.",
        "It\u2019s a <b>rectangle that is not a square</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which 3D shape has <b>no flat faces</b> at all?",
      choices: ["Cylinder", "Cone", "Cube", "Sphere"],
      answer: "Sphere",
      hints: [
        "A cube has 6 flat sides. A can has 2 flat circles. \ud83e\uddd0",
        "A cone has 1 flat circle on the bottom.",
        "Which shape is round all over? \ud83c\udfbe"
      ],
      explanation: [
        "A <b>sphere</b> has no flat faces! \ud83c\udfbe",
        "It\u2019s curved everywhere, like a ball!",
        "Cubes have 6, cans have 2, cones have 1. \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 3,
      question: "Two rectangles are similar. The smaller one is 3 cm \u00d7 4 cm. The larger one has a width of 6 cm. What is its length?",
      choices: ["7 cm", "8 cm", "9 cm", "12 cm"],
      answer: "8 cm",
      hints: [
        "The small one is 3 wide. The big one is 6 wide. \ud83d\udd0d",
        "6 is double 3! Everything doubled!",
        "So the length doubles too: 4 \u00d7 2 = ?"
      ],
      explanation: [
        "Width went from 3 to 6. That\u2019s times 2! \ud83d\udd0d",
        "So the length is also times 2: 4 \u00d7 2 = 8.",
        "The bigger one is 6 cm \u00d7 <b>8 cm</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 3,
      question: "A regular hexagon has a perimeter of <b>42 cm</b>. What is the length of one side?",
      choices: [],
      answer: "7",
      hints: [
        "A regular hexagon has 6 equal sides! \u2b21",
        "All 6 sides together = 42 cm.",
        "42 \u00f7 6 = ? Split into 6 equal parts!"
      ],
      explanation: [
        "A hexagon has <b>6 equal sides</b>. \u2b21",
        "42 \u00f7 6 = 7.",
        "Each side is <b>7 cm</b>! \ud83c\udf1f"
      ]
    }
  ]
};


/* ======================================================================
   WORLD 8 — MEASUREMENT MAZE (ages 7-10)
   ====================================================================== */
WORLDS[8].pool = {

  /* ---------- TUTORIAL (15 questions) ---------- */
  tutorial: [

    // --- Topic 1: Length (cm, m, km) ---
    {
      type: "mc", difficulty: 1,
      question: "Which unit would you use to measure the length of a <b>pencil</b>?",
      choices: ["Kilometers", "Meters", "Centimeters", "Liters"],
      answer: "Centimeters",
      hints: [
        "A pencil is small. It fits in your hand! \u270f\ufe0f",
        "Kilometers are for roads. Meters are for rooms.",
        "A pencil is about 15\u201320 centimeters long!"
      ],
      explanation: [
        "A pencil is small, so we use <b>centimeters</b>! \u270f\ufe0f",
        "A pencil is about 15\u201319 cm long.",
        "Meters would be too big for a pencil! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "How many <b>centimeters</b> are in <b>1 meter</b>?",
      choices: ["10", "100", "1000", "50"],
      answer: "100",
      hints: [
        "\"Centi\" means one hundred! \ud83d\udcaf",
        "Think of a long ruler \u2014 it goes up to 100.",
        "1 meter = 100 centimeters!"
      ],
      explanation: [
        "\"Centi\" means hundred! \ud83d\udcaf",
        "1 meter = <b>100 centimeters</b>.",
        "A meter stick goes from 0 to 100 cm! \ud83d\udccf"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "Which unit would you use to measure the distance between two <b>cities</b>?",
      choices: ["Centimeters", "Meters", "Kilometers", "Grams"],
      answer: "Kilometers",
      hints: [
        "Cities are VERY far apart! \ud83d\ude97",
        "Centimeters and meters are too small!",
        "\"Kilo\" means a thousand. BIG distances!"
      ],
      explanation: [
        "Cities are far away. We use <b>kilometers</b>! \ud83d\ude97",
        "1 kilometer = 1,000 meters. That\u2019s a lot!",
        "Like driving to another town! \ud83c\udf1f"
      ]
    },

    // --- Topic 2: Weight/Mass (g, kg) ---
    {
      type: "mc", difficulty: 1,
      question: "Which unit would you use to measure the mass of a <b>feather</b>?",
      choices: ["Kilograms", "Grams", "Meters", "Liters"],
      answer: "Grams",
      hints: [
        "A feather is super light! \ud83e\udeb6",
        "Kilograms are for heavy things like you!",
        "Grams are for tiny, light things."
      ],
      explanation: [
        "A feather is very light. We use <b>grams</b>! \ud83e\udeb6",
        "A feather weighs less than 1 gram!",
        "Kilograms would be way too big! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "How many <b>grams</b> are in <b>1 kilogram</b>?",
      choices: ["10", "100", "1000", "500"],
      answer: "1000",
      hints: [
        "\"Kilo\" means one thousand! \ud83d\udcaa",
        "A bag of sugar is about 1 kilogram.",
        "That\u2019s 1,000 grams!"
      ],
      explanation: [
        "\"Kilo\" means thousand! \ud83d\udcaa",
        "1 kilogram = <b>1,000 grams</b>.",
        "A water bottle weighs about 1 kilogram! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 1,
      question: "Which would be measured in <b>kilograms</b>?",
      choices: ["A paperclip", "A dog", "A grain of rice", "A dollar bill"],
      answer: "A dog",
      hints: [
        "Kilograms are for heavy things! \ud83d\udc36",
        "A paperclip is super light. So is rice.",
        "A dog can weigh a lot of kilograms!"
      ],
      explanation: [
        "A dog is heavy! We use <b>kilograms</b>! \ud83d\udc36",
        "A small dog might weigh 5 kg.",
        "Paperclips and rice are too light for kg! \ud83c\udf1f"
      ]
    },

    // --- Topic 3: Capacity (mL, L) ---
    {
      type: "mc", difficulty: 1,
      question: "Which unit would you use to measure the water in a <b>bathtub</b>?",
      choices: ["Milliliters", "Liters", "Grams", "Centimeters"],
      answer: "Liters",
      hints: [
        "A bathtub holds A LOT of water! \ud83d\udec1",
        "Milliliters are for tiny amounts.",
        "We need the bigger unit for all that water!"
      ],
      explanation: [
        "A bathtub holds lots of water. We use <b>liters</b>! \ud83d\udec1",
        "A bathtub holds about 150\u2013300 liters!",
        "That\u2019s a lot of water! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "How many <b>milliliters</b> are in <b>1 liter</b>?",
      choices: ["10", "100", "1000", "500"],
      answer: "1000",
      hints: [
        "\"Milli\" means one thousand! \ud83e\uddea",
        "A big water bottle is 1 liter.",
        "That\u2019s 1,000 tiny milliliters!"
      ],
      explanation: [
        "\"Milli\" means thousandth! \ud83e\uddea",
        "1 liter = <b>1,000 milliliters</b>.",
        "A water bottle (500 mL) is half a liter! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "A medicine spoon holds <b>5 mL</b>. How many spoonfuls make <b>1 liter</b>?",
      choices: ["20", "100", "200", "500"],
      answer: "200",
      hints: [
        "1 liter = 1,000 mL. \ud83e\udd44",
        "Each spoon holds 5 mL.",
        "1,000 \u00f7 5 = ? That\u2019s a lot of spoons!"
      ],
      explanation: [
        "1 liter = 1,000 mL. Each spoon = 5 mL. \ud83e\udd44",
        "1,000 \u00f7 5 = 200.",
        "It takes <b>200 spoonfuls</b>! Wow! \ud83c\udf1f"
      ]
    },

    // --- Topic 4: Converting units ---
    {
      type: "numeric", difficulty: 2,
      question: "Convert <b>3 meters</b> to centimeters.",
      choices: [],
      answer: "300",
      hints: [
        "1 meter = 100 centimeters. \ud83d\udccf",
        "3 meters means 3 groups of 100.",
        "3 \u00d7 100 = ?"
      ],
      explanation: [
        "1 meter = 100 cm. \ud83d\udccf",
        "3 \u00d7 100 = 300.",
        "<b>3 m = 300 cm</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "Convert <b>2,500 grams</b> to kilograms. (Write as a decimal.)",
      choices: [],
      answer: "2.5",
      hints: [
        "1 kilogram = 1,000 grams. \u2696\ufe0f",
        "How many groups of 1,000 are in 2,500?",
        "2,500 \u00f7 1,000 = ?"
      ],
      explanation: [
        "1 kg = 1,000 g. \u2696\ufe0f",
        "2,500 \u00f7 1,000 = 2.5.",
        "<b>2,500 g = 2.5 kg</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "Convert <b>450 cm</b> to meters. (Write as a decimal.)",
      choices: [],
      answer: "4.5",
      hints: [
        "1 meter = 100 cm. \ud83d\udccf",
        "How many groups of 100 are in 450?",
        "450 \u00f7 100 = ?"
      ],
      explanation: [
        "1 m = 100 cm. \ud83d\udccf",
        "450 \u00f7 100 = 4.5.",
        "<b>450 cm = 4.5 m</b>! \ud83c\udf1f"
      ]
    },

    // --- Topic 5: Reading clocks ---
    {
      type: "mc", difficulty: 1,
      question: "The minute hand points to <b>12</b> and the hour hand points to <b>3</b>. What time is it?",
      choices: ["12:03", "3:00", "12:15", "3:12"],
      answer: "3:00",
      hints: [
        "When the long hand is on 12, it\u2019s o\u2019clock! \ud83d\udd50",
        "The short hand shows the hour.",
        "The short hand points to 3!"
      ],
      explanation: [
        "Long hand on 12 = zero minutes. \ud83d\udd50",
        "Short hand on 3 = 3 o\u2019clock!",
        "The time is <b>3:00</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "What time does a clock show when the minute hand is on <b>6</b> and the hour hand is between <b>7</b> and <b>8</b>?",
      choices: ["6:30", "7:30", "7:06", "8:30"],
      answer: "7:30",
      hints: [
        "Long hand on 6 = 30 minutes (half past). \ud83d\udd56",
        "Short hand between 7 and 8 means the 7 o\u2019clock hour.",
        "So it\u2019s 7 and a half \u2014 7:30!"
      ],
      explanation: [
        "Long hand on 6 = 30 minutes. \ud83d\udd56",
        "Short hand between 7 and 8 = 7 o\u2019clock hour.",
        "The time is <b>7:30</b>! Half past 7! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "What does <b>quarter past 4</b> look like on a clock?",
      choices: ["4:25", "4:45", "4:15", "4:04"],
      answer: "4:15",
      hints: [
        "A quarter of an hour = 15 minutes! \ud83d\udd53",
        "\"Quarter past\" = 15 minutes after.",
        "Quarter past 4 = 4:15!"
      ],
      explanation: [
        "\"Quarter past\" means 15 minutes after. \ud83d\udd53",
        "A quarter of 60 minutes = 15 minutes.",
        "Quarter past 4 = <b>4:15</b>! \ud83c\udf1f"
      ]
    }
  ],

  /* ---------- CHALLENGE (15 questions) ---------- */
  challenge: [

    // --- Topic 1: Elapsed time ---
    {
      type: "mc", difficulty: 2,
      question: "A movie starts at <b>2:30 PM</b> and ends at <b>4:15 PM</b>. How long is the movie?",
      choices: ["1 hour 15 minutes", "1 hour 45 minutes", "2 hours 15 minutes", "2 hours 45 minutes"],
      answer: "1 hour 45 minutes",
      hints: [
        "From 2:30 to 3:30 is 1 hour. \ud83c\udfac",
        "From 3:30 to 4:15 is 45 more minutes.",
        "1 hour + 45 minutes. Add them up!"
      ],
      explanation: [
        "2:30 to 3:30 = 1 hour. 3:30 to 4:15 = 45 minutes. \ud83c\udfac",
        "1 hour + 45 minutes total!",
        "The movie is <b>1 hour 45 minutes</b> long! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "School starts at <b>8:00 AM</b> and ends at <b>3:00 PM</b>. How many hours is the school day?",
      choices: ["5 hours", "6 hours", "7 hours", "8 hours"],
      answer: "7 hours",
      hints: [
        "Count from 8:00 AM to 3:00 PM. \ud83c\udfeb",
        "8\u21929\u219210\u219211\u219212\u21921\u21922\u21923.",
        "Count the jumps: that\u2019s 7!"
      ],
      explanation: [
        "Count: 8\u21929\u219210\u219211\u219212\u21921\u21922\u21923. \ud83c\udfeb",
        "That\u2019s 7 jumps = 7 hours!",
        "The school day is <b>7 hours</b> long! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "If it is <b>10:45 AM</b> now, what time will it be in <b>2 hours and 30 minutes</b>?",
      choices: ["12:15 PM", "1:15 PM", "12:45 PM", "1:45 PM"],
      answer: "1:15 PM",
      hints: [
        "Add 2 hours: 10:45 \u2192 12:45 PM. \ud83d\udd57",
        "Now add 30 more minutes.",
        "12:45 + 30 minutes = 1:15 PM!"
      ],
      explanation: [
        "10:45 + 2 hours = 12:45 PM. \ud83d\udd57",
        "12:45 + 30 minutes = 1:15 PM.",
        "The time will be <b>1:15 PM</b>! \ud83c\udf1f"
      ]
    },

    // --- Topic 2: Temperature ---
    {
      type: "mc", difficulty: 1,
      question: "Water freezes at what temperature in <b>degrees Celsius</b>?",
      choices: ["100\u00b0C", "32\u00b0C", "0\u00b0C", "\u221210\u00b0C"],
      answer: "0\u00b0C",
      hints: [
        "When water turns to ice, it\u2019s VERY cold! \u2744\ufe0f",
        "The number is the same as zero!",
        "Water freezes at 0 degrees Celsius!"
      ],
      explanation: [
        "Water freezes at <b>0\u00b0C</b>! \u2744\ufe0f",
        "That\u2019s when water turns to ice!",
        "Water boils at 100\u00b0C \u2014 super hot! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "The thermometer reads <b>22\u00b0C</b>. Is this a good temperature for:",
      choices: [
        "Playing in the snow",
        "A comfortable room",
        "Boiling an egg",
        "Ice skating on a frozen lake"
      ],
      answer: "A comfortable room",
      hints: [
        "0\u00b0C is freezing. 100\u00b0C is boiling. \ud83c\udf21\ufe0f",
        "22\u00b0C is in between. It feels nice!",
        "That\u2019s about how warm your house feels!"
      ],
      explanation: [
        "22\u00b0C feels nice and warm inside! \ud83c\udf21\ufe0f",
        "Not cold enough for snow or ice.",
        "It\u2019s a <b>comfortable room</b> temperature! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "If the temperature rises from <b>15\u00b0C</b> to <b>28\u00b0C</b>, by how many degrees did it go up?",
      choices: ["43\u00b0C", "13\u00b0C", "15\u00b0C", "28\u00b0C"],
      answer: "13\u00b0C",
      hints: [
        "It went from 15 to 28. How big is the jump? \ud83c\udf21\ufe0f",
        "Take away: 28 \u2212 15 = ?",
        "That\u2019s how much warmer it got!"
      ],
      explanation: [
        "28 \u2212 15 = 13. \ud83c\udf21\ufe0f",
        "It got 13 degrees warmer!",
        "The temperature went up <b>13\u00b0C</b>! \ud83c\udf1f"
      ]
    },

    // --- Topic 3: US customary units ---
    {
      type: "mc", difficulty: 2,
      question: "How many <b>inches</b> are in <b>1 foot</b>?",
      choices: ["6", "10", "12", "16"],
      answer: "12",
      hints: [
        "Look at a ruler! \ud83d\udccf",
        "Count to the end: 12 inches = 1 foot.",
        "A foot-long sandwich is 12 inches! \ud83e\udd6a"
      ],
      explanation: [
        "1 foot = <b>12 inches</b>! \ud83d\udccf",
        "A ruler is 12 inches long.",
        "That\u2019s 1 foot! Like a sub sandwich! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "How many <b>feet</b> are in <b>1 yard</b>?",
      choices: ["2", "3", "4", "5"],
      answer: "3",
      hints: [
        "Think of a big stick that\u2019s 1 yard long. \ud83d\udccf",
        "It\u2019s 3 rulers (feet) long!",
        "1 yard = 3 feet!"
      ],
      explanation: [
        "1 yard = <b>3 feet</b>! \ud83d\udccf",
        "A yard stick is 3 feet long.",
        "Football fields use yards! \ud83c\udfc8\ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "Convert <b>2 feet</b> to inches.",
      choices: [],
      answer: "24",
      hints: [
        "1 foot = 12 inches. \ud83d\udccf",
        "2 feet = 2 groups of 12.",
        "2 \u00d7 12 = ?"
      ],
      explanation: [
        "1 foot = 12 inches. \ud83d\udccf",
        "2 \u00d7 12 = 24.",
        "<b>2 feet = 24 inches</b>! \ud83c\udf1f"
      ]
    },

    // --- Topic 4: Choosing appropriate units ---
    {
      type: "mc", difficulty: 1,
      question: "Which unit is best to measure the height of a <b>building</b>?",
      choices: ["Centimeters", "Milliliters", "Meters", "Grams"],
      answer: "Meters",
      hints: [
        "Buildings are BIG and tall! \ud83c\udfe2",
        "Milliliters and grams are not for height!",
        "A building might be 10 to 100 of this unit tall."
      ],
      explanation: [
        "Buildings are tall! We use <b>meters</b>! \ud83c\udfe2",
        "One floor is about 3 meters high.",
        "Centimeters would give a huge number! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which unit would you use to measure the amount of juice in a <b>small juice box</b>?",
      choices: ["Liters", "Kilograms", "Milliliters", "Meters"],
      answer: "Milliliters",
      hints: [
        "A juice box is small! \ud83e\uddc3",
        "We need a unit for liquids.",
        "A juice box holds about 200 of this unit!"
      ],
      explanation: [
        "A juice box holds about 200 <b>milliliters</b>! \ud83e\uddc3",
        "Liters would be too big for a tiny box.",
        "Milliliters are perfect for small drinks! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "You want to weigh a <b>watermelon</b>. Which unit is best?",
      choices: ["Grams", "Milligrams", "Kilograms", "Liters"],
      answer: "Kilograms",
      hints: [
        "A watermelon is heavy! \ud83c\udf49",
        "Grams would give a big number like 5,000!",
        "Kilograms are better for heavy things!"
      ],
      explanation: [
        "A watermelon is heavy. We use <b>kilograms</b>! \ud83c\udf49",
        "A watermelon weighs about 3\u20138 kg.",
        "Much easier than saying 5,000 grams! \ud83c\udf1f"
      ]
    },

    // --- Topic 5: Word problems with measurement ---
    {
      type: "numeric", difficulty: 2,
      question: "Maria has a ribbon <b>2 meters</b> long. She cuts it into pieces that are each <b>25 cm</b> long. How many pieces does she get?",
      choices: [],
      answer: "8",
      hints: [
        "First: 2 meters = how many cm? \u2702\ufe0f",
        "2 \u00d7 100 = 200 cm. Now cut into 25 cm pieces!",
        "200 \u00f7 25 = ?"
      ],
      explanation: [
        "2 meters = 200 cm. \u2702\ufe0f",
        "200 \u00f7 25 = 8 pieces!",
        "Maria gets <b>8 pieces</b> of ribbon! \ud83c\udf80"
      ]
    },
    {
      type: "numeric", difficulty: 3,
      question: "A recipe needs <b>750 mL</b> of milk. Tom has <b>2 liters</b>. After using the recipe, how many mL does he have left?",
      choices: [],
      answer: "1250",
      hints: [
        "First: 2 liters = how many mL? \ud83e\udd5b",
        "2 \u00d7 1,000 = 2,000 mL. Now take away 750!",
        "2,000 \u2212 750 = ?"
      ],
      explanation: [
        "2 liters = 2,000 mL. \ud83e\udd5b",
        "2,000 \u2212 750 = 1,250 mL left!",
        "Tom has <b>1,250 mL</b> of milk left! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 3,
      question: "A bag of flour weighs <b>2 kg</b>. Each loaf of bread needs <b>400 g</b> of flour. How many loaves can be made?",
      choices: [],
      answer: "5",
      hints: [
        "First: 2 kg = how many grams? \ud83c\udf5e",
        "2 \u00d7 1,000 = 2,000 g. Each loaf needs 400 g.",
        "2,000 \u00f7 400 = ?"
      ],
      explanation: [
        "2 kg = 2,000 g. \ud83c\udf5e",
        "2,000 \u00f7 400 = 5 loaves!",
        "You can make <b>5 loaves</b> of bread! Yummy! \ud83c\udf1f"
      ]
    }
  ],

  /* ---------- BOSS (10 questions) ---------- */
  boss: [
    {
      type: "numeric", difficulty: 2,
      question: "Convert <b>5.5 km</b> to meters.",
      choices: [],
      answer: "5500",
      hints: [
        "1 km = 1,000 meters. \ud83d\udee3\ufe0f",
        "5.5 groups of 1,000. Multiply!",
        "5.5 \u00d7 1,000 = ?"
      ],
      explanation: [
        "1 km = 1,000 m. \ud83d\udee3\ufe0f",
        "5.5 \u00d7 1,000 = 5,500.",
        "<b>5.5 km = 5,500 m</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "A basketball game starts at <b>6:45 PM</b> and lasts <b>2 hours 15 minutes</b>. When does it end?",
      choices: ["8:00 PM", "8:45 PM", "9:00 PM", "9:15 PM"],
      answer: "9:00 PM",
      hints: [
        "Add 2 hours: 6:45 \u2192 8:45 PM. \ud83c\udfc0",
        "Now add 15 more minutes.",
        "8:45 + 15 = 9:00 PM!"
      ],
      explanation: [
        "6:45 + 2 hours = 8:45 PM. \ud83c\udfc0",
        "8:45 + 15 minutes = 9:00 PM.",
        "The game ends at <b>9:00 PM</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "How many inches are in <b>4 feet</b>?",
      choices: [],
      answer: "48",
      hints: [
        "1 foot = 12 inches. \ud83d\udccf",
        "4 feet = 4 groups of 12.",
        "4 \u00d7 12 = ?"
      ],
      explanation: [
        "1 foot = 12 inches. \ud83d\udccf",
        "4 \u00d7 12 = 48.",
        "<b>4 feet = 48 inches</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which is heavier: <b>3 kg</b> or <b>2,500 g</b>?",
      choices: ["3 kg", "2,500 g", "They are equal", "Cannot tell"],
      answer: "3 kg",
      hints: [
        "Make them the same! 3 kg = 3,000 g. \u2696\ufe0f",
        "Now compare: 3,000 g vs 2,500 g.",
        "Which number is bigger?"
      ],
      explanation: [
        "3 kg = 3,000 g. \u2696\ufe0f",
        "3,000 is more than 2,500!",
        "<b>3 kg</b> is heavier! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "A jug holds <b>1.5 liters</b>. How many milliliters is that?",
      choices: ["15 mL", "150 mL", "1,500 mL", "15,000 mL"],
      answer: "1,500 mL",
      hints: [
        "1 liter = 1,000 mL. \ud83c\udf76",
        "1.5 is one and a half liters.",
        "1.5 \u00d7 1,000 = ?"
      ],
      explanation: [
        "1 liter = 1,000 mL. \ud83c\udf76",
        "1.5 \u00d7 1,000 = 1,500.",
        "The jug holds <b>1,500 mL</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 3,
      question: "It is <b>11:40 AM</b>. A train arrives in <b>1 hour 35 minutes</b>. What time does the train arrive?",
      choices: ["12:75 PM", "1:15 PM", "12:15 PM", "1:35 PM"],
      answer: "1:15 PM",
      hints: [
        "Add 1 hour: 11:40 \u2192 12:40 PM. \ud83d\ude82",
        "Now add 35 minutes to 12:40.",
        "40 + 35 = 75 minutes. That\u2019s 1 hour and 15 min!"
      ],
      explanation: [
        "11:40 + 1 hour = 12:40 PM. \ud83d\ude82",
        "12:40 + 35 min = 75 min past 12 = 1:15 PM.",
        "The train comes at <b>1:15 PM</b>! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 2,
      question: "A fence is <b>6 yards</b> long. How many feet is that?",
      choices: [],
      answer: "18",
      hints: [
        "1 yard = 3 feet. \ud83d\udccf",
        "6 yards = 6 groups of 3.",
        "6 \u00d7 3 = ?"
      ],
      explanation: [
        "1 yard = 3 feet. \ud83d\udccf",
        "6 \u00d7 3 = 18.",
        "The fence is <b>18 feet</b> long! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 3,
      question: "A recipe needs <b>1.2 kg</b> of potatoes. You have <b>800 g</b>. How many more grams do you need?",
      choices: [],
      answer: "400",
      hints: [
        "First: 1.2 kg = how many grams? \ud83e\udd54",
        "1.2 \u00d7 1,000 = 1,200 g. You have 800 g.",
        "1,200 \u2212 800 = ?"
      ],
      explanation: [
        "1.2 kg = 1,200 g. \ud83e\udd54",
        "1,200 \u2212 800 = 400.",
        "You need <b>400 g</b> more potatoes! \ud83c\udf1f"
      ]
    },
    {
      type: "mc", difficulty: 2,
      question: "Which is longer: <b>150 cm</b> or <b>1.4 m</b>?",
      choices: ["150 cm", "1.4 m", "They are equal", "Cannot tell"],
      answer: "150 cm",
      hints: [
        "Make them the same! 1.4 m = 140 cm. \ud83d\udccf",
        "Now compare: 150 cm vs 140 cm.",
        "Which number is bigger?"
      ],
      explanation: [
        "1.4 m = 140 cm. \ud83d\udccf",
        "150 is more than 140!",
        "<b>150 cm</b> is longer! \ud83c\udf1f"
      ]
    },
    {
      type: "numeric", difficulty: 3,
      question: "Tom drinks <b>250 mL</b> of water <b>8 times</b> a day. How many liters does he drink per day?",
      choices: [],
      answer: "2",
      hints: [
        "First: 250 \u00d7 8 = how many mL total? \ud83d\udca7",
        "250 \u00d7 8 = 2,000 mL.",
        "Now change to liters: 2,000 \u00f7 1,000 = ?"
      ],
      explanation: [
        "250 \u00d7 8 = 2,000 mL total. \ud83d\udca7",
        "2,000 \u00f7 1,000 = 2 liters.",
        "Tom drinks <b>2 liters</b> a day! Stay hydrated! \ud83c\udf1f"
      ]
    }
  ]
};
