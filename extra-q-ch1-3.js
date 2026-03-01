// ============================================================================
// Leon's Math Academy — Extra Questions: Worlds 0-2
// 3 extra questions per topic, 10 topics per world = 90 total
// ============================================================================
if (typeof EXTRA_QUESTIONS === "undefined") var EXTRA_QUESTIONS = {};

// ============================================================================
// WORLD 0 — Number Lair: Place Value & Number Sense
// ============================================================================
EXTRA_QUESTIONS[0] = [

  // Topic 0: Reading Numbers
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these is the number <span class='math'>five hundred twelve</span>?",
      choices: ["521", "512", "152", "215"],
      answer: "512",
      hints: [
        "Five hundred means a 5 up front. 🔢",
        "Twelve is like 1 ten and 2 ones.",
        "Put them together: 5-1-2! You got this!"
      ],
      explanation: [
        "Five hundred is 500. 🍎",
        "Twelve is 12.",
        "500 and 12 together make <span class='math'>512</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "How do you read the number <span class='math'>830</span>?",
      choices: [
        "Eight hundred thirty",
        "Eighty-three",
        "Eight hundred three",
        "Eight thousand thirty"
      ],
      answer: "Eight hundred thirty",
      hints: [
        "The 8 is in the big hundreds spot. 🏠",
        "The 3 means 3 tens. That\u2019s thirty!",
        "The 0 means no extra ones."
      ],
      explanation: [
        "8 hundreds is eight hundred. 🔢",
        "3 tens is thirty. 0 ones is nothing.",
        "Say it: <span class='math'>eight hundred thirty</span>! ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Write the number <span class='math'>four hundred sixty-one</span> using digits.",
      choices: [],
      answer: "461",
      hints: [
        "Four hundred means put a 4 first. 🔢",
        "Sixty means put a 6 next.",
        "One means put a 1 at the end!"
      ],
      explanation: [
        "Four hundred = 400. 🍪",
        "Sixty-one = 61.",
        "Put them together: <span class='math'>461</span>! ✅"
      ]
    }
  ],

  // Topic 1: Place Value
  [
    {
      type: "mc",
      difficulty: 1,
      question: "In the number <span class='math'>735</span>, what is the value of the digit <b>3</b>?",
      choices: ["3", "30", "300", "35"],
      answer: "30",
      hints: [
        "Find where the 3 sits. 🔍",
        "5 is in the ones seat, 3 is in the tens seat.",
        "Tens means the 3 is worth 3 groups of 10!"
      ],
      explanation: [
        "The 3 is in the tens spot. 🪑",
        "So it\u2019s not just 3, it\u2019s 3 tens!",
        "3 tens = <span class='math'>30</span>! ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What digit is in the <b>hundreds</b> place of <span class='math'>928</span>?",
      choices: [],
      answer: "9",
      hints: [
        "Hundreds is the big spot on the left. 👈",
        "928 has 9 then 2 then 8.",
        "The first digit is the hundreds digit!"
      ],
      explanation: [
        "Read 928 from the left. 🔢",
        "9 is hundreds, 2 is tens, 8 is ones.",
        "The hundreds digit is <span class='math'>9</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "In <span class='math'>1,546</span>, which digit is in the <b>thousands</b> place?",
      choices: ["1", "5", "4", "6"],
      answer: "1",
      hints: [
        "Thousands is the biggest spot here! 🏆",
        "Count from right: 6, 4, 5, 1.",
        "The 1 is all the way on the left!"
      ],
      explanation: [
        "In 1,546: 6 is ones, 4 is tens, 5 is hundreds. 🔢",
        "That leaves 1 in the thousands spot!",
        "The thousands digit is <span class='math'>1</span>! ⭐"
      ]
    }
  ],

  // Topic 2: Comparing Numbers
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which symbol makes this true? <span class='math'>629 ___ 692</span>",
      choices: ["&gt;", "&lt;", "=", "None of these"],
      answer: "&lt;",
      hints: [
        "Both start with 6 hundreds. Same so far! 🤔",
        "Now check the tens: 2 vs 9.",
        "2 is less than 9. So 629 is smaller!"
      ],
      explanation: [
        "Hundreds are the same: both have 6. 🔢",
        "Tens: 2 is less than 9.",
        "So 629 is less than 692: <span class='math'>&lt;</span> ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which number is the <b>smallest</b>: <span class='math'>504</span>, <span class='math'>450</span>, or <span class='math'>540</span>?",
      choices: ["504", "450", "540", "They are all equal"],
      answer: "450",
      hints: [
        "Look at the hundreds first! 🔍",
        "504 has 5 hundreds, 450 has 4 hundreds.",
        "4 hundreds is less than 5 hundreds!"
      ],
      explanation: [
        "450 starts with 4 hundreds. 🍎",
        "504 and 540 both start with 5 hundreds.",
        "4 is less than 5, so <span class='math'>450</span> is smallest! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Is <span class='math'>387</span> greater than, less than, or equal to <span class='math'>378</span>?",
      choices: ["Greater than", "Less than", "Equal to", "Cannot tell"],
      answer: "Greater than",
      hints: [
        "Both have 3 hundreds. Same so far! 🤝",
        "Now look at the tens: 8 vs 7.",
        "387 has 8 tens, 378 has 7 tens. 8 is more!"
      ],
      explanation: [
        "Hundreds are the same (3 and 3). 🔢",
        "Tens: 387 has 8, 378 has 7.",
        "8 is bigger, so 387 is <span class='math'>greater than</span> 378! ✅"
      ]
    }
  ],

  // Topic 3: Ordering Numbers
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Put these in order from <b>least to greatest</b>: <span class='math'>215, 152, 521</span>",
      choices: ["521, 215, 152", "152, 215, 521", "215, 152, 521", "152, 521, 215"],
      answer: "152, 215, 521",
      hints: [
        "Check the hundreds first! 🔢",
        "152 has 1, 215 has 2, 521 has 5.",
        "Smallest to biggest: 1, then 2, then 5!"
      ],
      explanation: [
        "152 is smallest (1 hundred). 🐣",
        "215 is next (2 hundreds).",
        "521 is biggest (5 hundreds). Order: <span class='math'>152, 215, 521</span> ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which list shows numbers from <b>greatest to least</b>?",
      choices: ["302, 320, 203", "320, 302, 203", "203, 302, 320", "320, 203, 302"],
      answer: "320, 302, 203",
      hints: [
        "Greatest to least means biggest first! 🥇",
        "203 has 2 hundreds. The others have 3.",
        "320 has 2 tens, 302 has 0 tens. 320 wins!"
      ],
      explanation: [
        "320 is biggest (3 hundreds, 2 tens). 🏆",
        "302 is next (3 hundreds, 0 tens).",
        "203 is smallest (2 hundreds). Order: <span class='math'>320, 302, 203</span> ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which number comes between <span class='math'>478</span> and <span class='math'>482</span>?",
      choices: ["477", "480", "485", "470"],
      answer: "480",
      hints: [
        "Between means bigger than 478 and smaller than 482. 🤔",
        "Try each answer. Is it in the middle?",
        "480 fits! It\u2019s between 478 and 482!"
      ],
      explanation: [
        "478, then 480, then 482. It fits! ✨",
        "477 is too small. 485 is too big.",
        "The answer is <span class='math'>480</span>! ⭐"
      ]
    }
  ],

  // Topic 4: Rounding Numbers
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>63</span> rounded to the nearest ten?",
      choices: ["60", "70", "65", "50"],
      answer: "60",
      hints: [
        "63 lives between 60 and 70. 🏠",
        "Look at the ones digit: it\u2019s 3.",
        "3 is small (less than 5), so slide down to 60!"
      ],
      explanation: [
        "63 is between 60 and 70. 🔢",
        "The ones digit is 3. That\u2019s less than 5.",
        "So we round down to <span class='math'>60</span>! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Round <span class='math'>748</span> to the nearest hundred.",
      choices: [],
      answer: "700",
      hints: [
        "748 lives between 700 and 800. 🏠",
        "Look at the tens digit: it\u2019s 4.",
        "4 is less than 5, so slide down to 700!"
      ],
      explanation: [
        "748 is between 700 and 800. 🔢",
        "The tens digit is 4. That\u2019s less than 5.",
        "We round down to <span class='math'>700</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>555</span> rounded to the nearest hundred?",
      choices: ["500", "600", "550", "560"],
      answer: "600",
      hints: [
        "555 lives between 500 and 600. 🏠",
        "Look at the tens digit: it\u2019s 5.",
        "5 or more means round UP! ⬆️"
      ],
      explanation: [
        "555 is between 500 and 600. 🔢",
        "The tens digit is 5. That\u2019s 5 or more!",
        "We round up to <span class='math'>600</span>! ✅"
      ]
    }
  ],

  // Topic 5: Expanded Form
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What is the expanded form of <span class='math'>263</span>?",
      choices: ["200 + 60 + 3", "260 + 3", "200 + 63", "2 + 6 + 3"],
      answer: "200 + 60 + 3",
      hints: [
        "Break the number into parts! 🧩",
        "2 hundreds = 200, 6 tens = 60, 3 ones = 3.",
        "Now write them with + signs!"
      ],
      explanation: [
        "The 2 means 200. 🍎",
        "The 6 means 60. The 3 means 3.",
        "Expanded form: <span class='math'>200 + 60 + 3</span> ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What number is <span class='math'>400 + 70 + 8</span>?",
      choices: [],
      answer: "478",
      hints: [
        "400 means 4 hundreds. 🔢",
        "70 means 7 tens.",
        "Now squish them together: 4-7-8!"
      ],
      explanation: [
        "400 + 70 = 470. 🍪",
        "470 + 8 = 478.",
        "The number is <span class='math'>478</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which number has the expanded form <span class='math'>900 + 5</span>?",
      choices: ["950", "905", "95", "509"],
      answer: "905",
      hints: [
        "900 means 9 hundreds. 🔢",
        "Wait\u2014no tens! That\u2019s a 0 in the middle.",
        "5 ones at the end. So it\u2019s 9-0-5!"
      ],
      explanation: [
        "900 gives us 9 hundreds. 🍎",
        "No tens, so the middle is 0.",
        "5 ones at the end: <span class='math'>905</span>! ⭐"
      ]
    }
  ],

  // Topic 6: Skip Counting
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What comes next when counting by <b>5s</b>? <span class='math'>20, 25, 30, ___</span>",
      choices: ["31", "33", "35", "40"],
      answer: "35",
      hints: [
        "We jump by 5 each time! 🐸",
        "20, 25, 30\u2026 each one is 5 more.",
        "30 + 5 = ? You got this!"
      ],
      explanation: [
        "We put together 5 each time. 🍪",
        "30 + 5 = 35.",
        "The next number is <span class='math'>35</span>! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "Count by <b>10s</b>. What comes next? <span class='math'>40, 50, 60, ___</span>",
      choices: [],
      answer: "70",
      hints: [
        "We jump by 10 each time! 🐸",
        "40, 50, 60\u2026 each one is 10 more.",
        "60 + 10 = ? Almost there!"
      ],
      explanation: [
        "We put together 10 each time. 🔢",
        "60 + 10 = 70.",
        "The next number is <span class='math'>70</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Count by <b>3s</b> starting from 6. What is the 4th number?",
      choices: ["12", "15", "18", "21"],
      answer: "15",
      hints: [
        "Start at 6. Put together 3 each time. 🐸",
        "6, 9, 12, 15, 18\u2026",
        "Count them: 1st=6, 2nd=9, 3rd=12, 4th=?"
      ],
      explanation: [
        "Counting by 3s from 6: 6, 9, 12, 15. 🔢",
        "The 4th one in the list is 15!",
        "The answer is <span class='math'>15</span>! ✅"
      ]
    }
  ],

  // Topic 7: Even & Odd Numbers
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Is <span class='math'>47</span> even or odd?",
      choices: ["Even", "Odd", "Both", "Neither"],
      answer: "Odd",
      hints: [
        "Look at the last digit of 47. 🔍",
        "The last digit is 7.",
        "7 can\u2019t be split into two equal groups. It\u2019s odd!"
      ],
      explanation: [
        "Check the ones digit: it\u2019s 7. 🔢",
        "7 is not in the even group (0,2,4,6,8).",
        "So 47 is <span class='math'>odd</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these numbers is <b>even</b>?",
      choices: ["33", "41", "58", "75"],
      answer: "58",
      hints: [
        "Even numbers end in 0, 2, 4, 6, or 8. 🍎",
        "Check the last digit of each number.",
        "33→3, 41→1, 58→8, 75→5. Which is even?"
      ],
      explanation: [
        "Even numbers end in 0, 2, 4, 6, or 8. 🔢",
        "58 ends in 8. That\u2019s even!",
        "The answer is <span class='math'>58</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What do you get when you add an even number and an odd number?",
      choices: ["Always even", "Always odd", "Could be either", "Always zero"],
      answer: "Always odd",
      hints: [
        "Try it! 4 + 3 = 7. Is 7 even or odd? 🤔",
        "Try again: 6 + 5 = 11. Even or odd?",
        "It\u2019s always odd! Cool pattern! ✨"
      ],
      explanation: [
        "Even + odd always makes odd! 🍪",
        "Like 2 + 1 = 3, or 4 + 3 = 7.",
        "The answer is <span class='math'>always odd</span>! ⭐"
      ]
    }
  ],

  // Topic 8: Number Patterns
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What comes next? <span class='math'>10, 20, 30, 40, ___</span>",
      choices: ["45", "50", "55", "60"],
      answer: "50",
      hints: [
        "What do we put together each time? 🤔",
        "10, 20, 30, 40\u2026 we jump by 10!",
        "40 + 10 = ? You got this!"
      ],
      explanation: [
        "Each number is 10 more. 🔢",
        "40 + 10 = 50.",
        "The next number is <span class='math'>50</span>! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>3, 6, ___, 12, 15</span>",
      choices: [],
      answer: "9",
      hints: [
        "How much do we jump? 6 − 3 = 3. 🐸",
        "We put together 3 each time!",
        "6 + 3 = ? Fill in the blank!"
      ],
      explanation: [
        "The pattern goes up by 3 each time. 🔢",
        "3, 6, 9, 12, 15.",
        "The missing number is <span class='math'>9</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the rule for this pattern? <span class='math'>5, 10, 20, 40, 80</span>",
      choices: ["Add 5", "Add 10", "Multiply by 2", "Multiply by 3"],
      answer: "Multiply by 2",
      hints: [
        "Look at how numbers grow. 🔍",
        "5 doubles to 10. 10 doubles to 20!",
        "Each number is double the last one!"
      ],
      explanation: [
        "5→10→20→40→80. Each one doubles! 🍎🍎",
        "Double means multiply by 2.",
        "The rule is <span class='math'>multiply by 2</span>! ✅"
      ]
    }
  ],

  // Topic 9: Number Word Problems
  [
    {
      type: "mc",
      difficulty: 1,
      question: "A library has <span class='math'>342</span> books on the first floor and <span class='math'>251</span> on the second floor. Which floor has <b>more</b> books?",
      choices: ["First floor", "Second floor", "They are equal", "Cannot tell"],
      answer: "First floor",
      hints: [
        "Compare 342 and 251. 🔍",
        "342 starts with 3 hundreds. 251 starts with 2.",
        "3 is more than 2! So 342 is bigger!"
      ],
      explanation: [
        "342 has 3 hundreds. 251 has 2 hundreds. 📚",
        "3 hundreds is more than 2 hundreds!",
        "The <span class='math'>first floor</span> has more books! ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Mia's house number has a 6 in the hundreds place, a 0 in the tens place, and a 4 in the ones place. What is her house number?",
      choices: [],
      answer: "604",
      hints: [
        "Hundreds is 6. That means 600-something! 🏠",
        "Tens is 0. Nothing in the middle!",
        "Ones is 4. Put it together: 6-0-4!"
      ],
      explanation: [
        "6 hundreds = 600. 🏠",
        "0 tens = 0. 4 ones = 4.",
        "Mia\u2019s house number is <span class='math'>604</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Ben scored <span class='math'>85</span> points, Carlos scored <span class='math'>92</span> points, and Dana scored <span class='math'>88</span> points. Who scored the <b>most</b>?",
      choices: ["Ben", "Carlos", "Dana", "They all tied"],
      answer: "Carlos",
      hints: [
        "Compare 85, 92, and 88. 🏆",
        "Look at the tens: 8, 9, 8. Who has 9?",
        "92 is the biggest number! Carlos wins!"
      ],
      explanation: [
        "85, 88, 92\u2014let\u2019s compare! 🔢",
        "92 is the biggest because 9 tens beats 8 tens.",
        "<span class='math'>Carlos</span> scored the most! 🎯"
      ]
    }
  ]
];

// ============================================================================
// WORLD 1 — Addition Alcove
// ============================================================================
EXTRA_QUESTIONS[1] = [

  // Topic 0: Single-Digit Addition
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>6 + 7</span>?",
      choices: [],
      answer: "13",
      hints: [
        "Start at 6. Count up 7 more! 🐸",
        "6 + 4 gets you to 10. You still need 3.",
        "10 + 3 = ? Almost there!"
      ],
      explanation: [
        "First get to 10: 6 + 4 = 10. 🍪",
        "Then put together the last 3.",
        "10 + 3 = <span class='math'>13</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>8 + 5</span>?",
      choices: ["12", "13", "14", "15"],
      answer: "13",
      hints: [
        "Start at 8. Count up 5 more! 🐸",
        "8 + 2 = 10. That uses 2 of the 5.",
        "You still have 3 left. 10 + 3 = ?"
      ],
      explanation: [
        "Get to 10 first: 8 + 2 = 10. 🍎",
        "3 left over from the 5.",
        "10 + 3 = <span class='math'>13</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>9 + 4</span>?",
      choices: ["11", "12", "13", "14"],
      answer: "13",
      hints: [
        "9 is so close to 10! Just 1 away! 🤏",
        "Take 1 from the 4 to make 10.",
        "Now you have 10 + 3. Easy!"
      ],
      explanation: [
        "9 + 1 = 10! Yay! That leaves 3. 🎉",
        "10 + 3 = 13.",
        "So 9 + 4 = <span class='math'>13</span>! ✅"
      ]
    }
  ],

  // Topic 1: Adding with Zero & Doubles
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>0 + 45</span>?",
      choices: ["0", "4", "45", "54"],
      answer: "45",
      hints: [
        "Zero means nothing! 🍪",
        "If you have 0 cookies and get 45 more\u2026",
        "You have 45 cookies! Nothing changes!"
      ],
      explanation: [
        "Putting together 0 and 45 is easy! 🍪",
        "Zero doesn\u2019t change anything.",
        "0 + 45 = <span class='math'>45</span>! ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>7 + 7</span>?",
      choices: [],
      answer: "14",
      hints: [
        "This is a double! Same number twice! 🍎🍎",
        "Think of two groups of 7 stickers.",
        "7 + 7 = ? Count them up!"
      ],
      explanation: [
        "Doubles are fun! 7 + 7. 🎯",
        "Two groups of 7 is 14.",
        "7 + 7 = <span class='math'>14</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>8 + 9</span>? Hint: use doubles!",
      choices: ["15", "16", "17", "18"],
      answer: "17",
      hints: [
        "8 + 9 is close to 8 + 8! 🤔",
        "8 + 8 = 16. But 9 is one more than 8!",
        "So put together 1 more: 16 + 1 = ?"
      ],
      explanation: [
        "Start with the double: 8 + 8 = 16. 🍎",
        "9 is 1 more than 8, so add 1.",
        "16 + 1 = <span class='math'>17</span>! ⭐"
      ]
    }
  ],

  // Topic 2: Two-Digit Addition
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>32 + 45</span>?",
      choices: [],
      answer: "77",
      hints: [
        "Put together the ones: 2 + 5 = 7. 🍪",
        "Put together the tens: 3 + 4 = 7.",
        "That makes 77! Great job!"
      ],
      explanation: [
        "Ones: 2 + 5 = 7. 🔢",
        "Tens: 30 + 40 = 70.",
        "70 + 7 = <span class='math'>77</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>51 + 24</span>?",
      choices: ["73", "74", "75", "76"],
      answer: "75",
      hints: [
        "Put together the ones: 1 + 4 = 5. 🍪",
        "Put together the tens: 5 + 2 = 7.",
        "The answer is 75! You got this!"
      ],
      explanation: [
        "Ones: 1 + 4 = 5. 🔢",
        "Tens: 50 + 20 = 70.",
        "70 + 5 = <span class='math'>75</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>40 + 36</span>?",
      choices: ["66", "70", "76", "80"],
      answer: "76",
      hints: [
        "40 has no ones. So ones come from 36. 🍎",
        "Tens: 4 + 3 = 7.",
        "Put it together: 76!"
      ],
      explanation: [
        "Ones: 0 + 6 = 6. 🔢",
        "Tens: 40 + 30 = 70.",
        "70 + 6 = <span class='math'>76</span>! ✅"
      ]
    }
  ],

  // Topic 3: Addition with Regrouping
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>58 + 27</span>?",
      choices: [],
      answer: "85",
      hints: [
        "Ones: 8 + 7 = 15. That\u2019s more than 9! ✨",
        "Write 5, carry the 1 to the tens!",
        "Tens: 5 + 2 + 1 = 8. Answer is 85!"
      ],
      explanation: [
        "Ones: 8 + 7 = 15. Write 5, carry 1. 🔢",
        "Tens: 5 + 2 + 1 = 8.",
        "The answer is <span class='math'>85</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>76 + 18</span>?",
      choices: ["84", "92", "94", "96"],
      answer: "94",
      hints: [
        "Ones: 6 + 8 = 14. That\u2019s more than 9! ✨",
        "Write 4, carry the 1 to the tens!",
        "Tens: 7 + 1 + 1 = 9. Answer is 94!"
      ],
      explanation: [
        "Ones: 6 + 8 = 14. Write 4, carry 1. 🔢",
        "Tens: 7 + 1 + 1 = 9.",
        "The answer is <span class='math'>94</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>49 + 35</span>?",
      choices: ["74", "84", "82", "94"],
      answer: "84",
      hints: [
        "Ones: 9 + 5 = 14. That\u2019s more than 9! ✨",
        "Write 4, carry the 1 to the tens!",
        "Tens: 4 + 3 + 1 = 8. Answer is 84!"
      ],
      explanation: [
        "Ones: 9 + 5 = 14. Write 4, carry 1. 🔢",
        "Tens: 4 + 3 + 1 = 8.",
        "The answer is <span class='math'>84</span>! ⭐"
      ]
    }
  ],

  // Topic 4: Three-Digit Addition
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>234 + 152</span>?",
      choices: [],
      answer: "386",
      hints: [
        "Ones: 4 + 2 = 6. Easy! 🍪",
        "Tens: 3 + 5 = 8. Nice!",
        "Hundreds: 2 + 1 = 3. Answer: 386!"
      ],
      explanation: [
        "Ones: 4 + 2 = 6. 🔢",
        "Tens: 30 + 50 = 80.",
        "Hundreds: 200 + 100 = 300. Total: <span class='math'>386</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>467 + 285</span>?",
      choices: ["642", "752", "652", "742"],
      answer: "752",
      hints: [
        "Ones: 7 + 5 = 12. Write 2, carry 1! ✨",
        "Tens: 6 + 8 + 1 = 15. Write 5, carry 1!",
        "Hundreds: 4 + 2 + 1 = 7. You got this!"
      ],
      explanation: [
        "Ones: 7 + 5 = 12 → write 2, carry 1. 🔢",
        "Tens: 6 + 8 + 1 = 15 → write 5, carry 1.",
        "Hundreds: 4 + 2 + 1 = 7. Answer: <span class='math'>752</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>599 + 247</span>?",
      choices: ["836", "846", "746", "856"],
      answer: "846",
      hints: [
        "Ones: 9 + 7 = 16. Write 6, carry 1! ✨",
        "Tens: 9 + 4 + 1 = 14. Write 4, carry 1!",
        "Hundreds: 5 + 2 + 1 = 8. Almost there!"
      ],
      explanation: [
        "Ones: 9 + 7 = 16 → write 6, carry 1. 🔢",
        "Tens: 9 + 4 + 1 = 14 → write 4, carry 1.",
        "Hundreds: 5 + 2 + 1 = 8. Answer: <span class='math'>846</span>! ✅"
      ]
    }
  ],

  // Topic 5: Adding Multiple Numbers
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>3 + 4 + 6</span>?",
      choices: ["11", "12", "13", "14"],
      answer: "13",
      hints: [
        "Look for friends that make 10! 🤝",
        "4 + 6 = 10! They\u2019re a perfect pair!",
        "Now put together 10 + 3 = 13!"
      ],
      explanation: [
        "4 + 6 = 10. They make a ten! 🎉",
        "Now put together: 10 + 3 = 13.",
        "3 + 4 + 6 = <span class='math'>13</span>! ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>5 + 8 + 5 + 2</span>?",
      choices: [],
      answer: "20",
      hints: [
        "Find friends that make 10! 🤝",
        "5 + 5 = 10! And 8 + 2 = 10!",
        "10 + 10 = 20. Two tens! Easy!"
      ],
      explanation: [
        "5 + 5 = 10 and 8 + 2 = 10. 🎉",
        "10 + 10 = 20.",
        "The answer is <span class='math'>20</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>12 + 15 + 8</span>?",
      choices: ["33", "34", "35", "36"],
      answer: "35",
      hints: [
        "Look for a nice round number! 🤔",
        "12 + 8 = 20. That\u2019s a nice number!",
        "20 + 15 = 35. You got this!"
      ],
      explanation: [
        "Smart trick: 12 + 8 = 20. 🧠",
        "20 + 15 = 35.",
        "The answer is <span class='math'>35</span>! ⭐"
      ]
    }
  ],

  // Topic 6: Addition Properties
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which property says <span class='math'>9 + 3 = 3 + 9</span>?",
      choices: ["Commutative", "Associative", "Identity", "Distributive"],
      answer: "Commutative",
      hints: [
        "You can swap the numbers around! 🔄",
        "9 + 3 and 3 + 9 give the same answer.",
        "Swapping the order is the commutative rule!"
      ],
      explanation: [
        "You can flip the numbers and it\u2019s the same! 🔄",
        "9 + 3 = 12 and 3 + 9 = 12. Same!",
        "This is the <span class='math'>commutative</span> property! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which shows the <b>associative</b> property?",
      choices: [
        "5 + 3 = 3 + 5",
        "(2 + 3) + 4 = 2 + (3 + 4)",
        "6 + 0 = 6",
        "4 + 4 = 8"
      ],
      answer: "(2 + 3) + 4 = 2 + (3 + 4)",
      hints: [
        "Associative means you can group differently! 🧩",
        "The numbers stay in the same order.",
        "Only the grouping (parentheses) changes!"
      ],
      explanation: [
        "You can group numbers differently! 🧩",
        "(2+3)+4 = 5+4 = 9. Also 2+(3+4) = 2+7 = 9!",
        "Same answer: <span class='math'>(2 + 3) + 4 = 2 + (3 + 4)</span> ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>156 + 0</span>?",
      choices: ["0", "1", "155", "156"],
      answer: "156",
      hints: [
        "Putting together zero means adding nothing! 🍪",
        "You have 156 toys and get 0 more.",
        "You still have 156 toys!"
      ],
      explanation: [
        "Zero doesn\u2019t change the number. 🎈",
        "156 + 0 = 156.",
        "The answer is <span class='math'>156</span>! ⭐"
      ]
    }
  ],

  // Topic 7: Mental Math Strategies
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Use mental math: <span class='math'>47 + 29</span>. (Hint: round 29 up to 30.)",
      choices: [],
      answer: "76",
      hints: [
        "29 is almost 30! Round it up. 🧠",
        "47 + 30 = 77. Easy!",
        "But we added 1 too many! Take away 1: 77 − 1 = ?"
      ],
      explanation: [
        "Trick: 47 + 29 = 47 + 30 − 1. 🧠",
        "47 + 30 = 77.",
        "77 − 1 = <span class='math'>76</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Use 'make a ten': what is <span class='math'>38 + 25</span>?",
      choices: ["53", "63", "73", "57"],
      answer: "63",
      hints: [
        "38 is close to 40! Just 2 away. 🤏",
        "Take 2 from 25 to make 38 into 40.",
        "40 + 23 = 63. Smart!"
      ],
      explanation: [
        "Move 2 from 25 to 38 to make 40. 🧠",
        "38 + 2 = 40. 25 − 2 = 23.",
        "40 + 23 = <span class='math'>63</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Use break apart: <span class='math'>54 + 38</span> = ?",
      choices: ["82", "88", "92", "98"],
      answer: "92",
      hints: [
        "Break 38 into 30 and 8. 🧩",
        "54 + 30 = 84. Easy part done!",
        "84 + 8 = 92. You got this!"
      ],
      explanation: [
        "Break it up: 54 + 30 + 8. 🧩",
        "54 + 30 = 84.",
        "84 + 8 = <span class='math'>92</span>! ✅"
      ]
    }
  ],

  // Topic 8: Missing Addend
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>___ + 8 = 15</span>",
      choices: [],
      answer: "7",
      hints: [
        "What plus 8 makes 15? 🤔",
        "Think backwards! Take away 8 from 15.",
        "15 − 8 = 7. That\u2019s your number!"
      ],
      explanation: [
        "To find the missing number, take away! 🔙",
        "15 − 8 = 7.",
        "Check: 7 + 8 = 15. Yes! The answer is <span class='math'>7</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What number makes this true? <span class='math'>___ + 25 = 60</span>",
      choices: ["25", "30", "35", "45"],
      answer: "35",
      hints: [
        "What plus 25 makes 60? 🤔",
        "Take away 25 from 60.",
        "60 − 25 = 35. Try it!"
      ],
      explanation: [
        "Take away: 60 − 25 = 35. 🔙",
        "Check: 35 + 25 = 60. It works!",
        "The missing number is <span class='math'>35</span>! ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>46 + ___ = 83</span>",
      choices: [],
      answer: "37",
      hints: [
        "46 plus what makes 83? 🤔",
        "Take away 46 from 83.",
        "83 − 46 = 37. That\u2019s it!"
      ],
      explanation: [
        "Take away: 83 − 46 = 37. 🔙",
        "Check: 46 + 37 = 83. It works!",
        "The answer is <span class='math'>37</span>! ✅"
      ]
    }
  ],

  // Topic 9: Addition Word Problems
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "Emma has <span class='math'>23</span> stickers and finds <span class='math'>14</span> more. How many stickers does she have now?",
      choices: [],
      answer: "37",
      hints: [
        "Emma gets MORE stickers. Put them together! 🌟",
        "23 + 14: ones: 3 + 4 = 7, tens: 2 + 1 = 3.",
        "That\u2019s 37 stickers!"
      ],
      explanation: [
        "She finds more, so we put together! 🌟",
        "23 + 14 = 37.",
        "Emma now has <span class='math'>37</span> stickers! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A store sold <span class='math'>48</span> apples in the morning and <span class='math'>37</span> in the afternoon. How many apples were sold in all?",
      choices: ["75", "85", "95", "80"],
      answer: "85",
      hints: [
        "\"In all\" means put them together! 🍎",
        "48 + 37: ones: 8 + 7 = 15, carry 1!",
        "Tens: 4 + 3 + 1 = 8. That\u2019s 85!"
      ],
      explanation: [
        "Put together: 48 + 37. 🍎",
        "8 + 7 = 15, carry 1. 4 + 3 + 1 = 8.",
        "The store sold <span class='math'>85</span> apples in all! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Class A has <span class='math'>26</span> students, Class B has <span class='math'>28</span> students, and Class C has <span class='math'>24</span> students. How many students are there altogether?",
      choices: [],
      answer: "78",
      hints: [
        "Put all three groups together! 👫👫👫",
        "26 + 24 = 50. Nice round number!",
        "50 + 28 = 78. Great job!"
      ],
      explanation: [
        "Smart trick: 26 + 24 = 50. 🧠",
        "50 + 28 = 78.",
        "There are <span class='math'>78</span> students altogether! 🎯"
      ]
    }
  ]
];

// ============================================================================
// WORLD 2 — Subtraction Swamp
// ============================================================================
EXTRA_QUESTIONS[2] = [

  // Topic 0: Single-Digit Subtraction
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>14 − 6</span>?",
      choices: [],
      answer: "8",
      hints: [
        "Start at 14. Take away 6! 🐸",
        "Think: 6 plus what makes 14?",
        "6 + 8 = 14. So the answer is 8!"
      ],
      explanation: [
        "14 take away 6. Think of it this way: 🤔",
        "6 + 8 = 14!",
        "So 14 − 6 = <span class='math'>8</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>15 − 7</span>?",
      choices: ["6", "7", "8", "9"],
      answer: "8",
      hints: [
        "Start at 15. Take away 7! 🐸",
        "15 take away 5 = 10. Then take away 2 more.",
        "10 − 2 = 8. You got this!"
      ],
      explanation: [
        "Take away in steps: 15 − 5 = 10. 🔢",
        "Then 10 − 2 = 8.",
        "15 − 7 = <span class='math'>8</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>12 − 5</span>?",
      choices: ["5", "6", "7", "8"],
      answer: "7",
      hints: [
        "Start at 12. Take away 5! 🐸",
        "Count back: 12, 11, 10, 9, 8, 7.",
        "You landed on 7!"
      ],
      explanation: [
        "Count back 5 from 12. ✋",
        "12 → 11 → 10 → 9 → 8 → 7.",
        "12 − 5 = <span class='math'>7</span>! ⭐"
      ]
    }
  ],

  // Topic 1: Subtracting Zero & Same
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>73 − 0</span>?",
      choices: ["0", "37", "73", "70"],
      answer: "73",
      hints: [
        "Taking away zero means taking away nothing! 🍪",
        "You have 73 cookies and give away 0.",
        "You still have all 73! Easy!"
      ],
      explanation: [
        "Taking away 0 leaves the number the same! 🍪",
        "73 − 0 = 73.",
        "The answer is <span class='math'>73</span>! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>56 − 56</span>?",
      choices: [],
      answer: "0",
      hints: [
        "You take away ALL of it! 😮",
        "56 toys take away 56 toys\u2026",
        "Nothing left! That\u2019s zero!"
      ],
      explanation: [
        "If you have 56 and take away all 56\u2026 🎈",
        "There\u2019s nothing left!",
        "56 − 56 = <span class='math'>0</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these equals <b>zero</b>?",
      choices: ["100 − 0", "100 − 1", "100 − 100", "100 − 10"],
      answer: "100 − 100",
      hints: [
        "You get zero when you take away everything! 🤔",
        "100 − 0 = 100. 100 − 1 = 99. 100 − 10 = 90.",
        "100 − 100 = 0! Same number take away same number!"
      ],
      explanation: [
        "Same number take away itself = 0! 🎯",
        "100 − 100 = 0.",
        "The answer is <span class='math'>100 − 100</span>! ✅"
      ]
    }
  ],

  // Topic 2: Two-Digit Subtraction
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>69 − 24</span>?",
      choices: [],
      answer: "45",
      hints: [
        "Take away the ones: 9 − 4 = 5. 🍪",
        "Take away the tens: 6 − 2 = 4.",
        "Put them together: 45!"
      ],
      explanation: [
        "Ones: 9 − 4 = 5. 🔢",
        "Tens: 60 − 20 = 40.",
        "40 + 5 = <span class='math'>45</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>78 − 35</span>?",
      choices: ["33", "43", "44", "53"],
      answer: "43",
      hints: [
        "Take away the ones: 8 − 5 = 3. 🍪",
        "Take away the tens: 7 − 3 = 4.",
        "Put them together: 43!"
      ],
      explanation: [
        "Ones: 8 − 5 = 3. 🔢",
        "Tens: 70 − 30 = 40.",
        "40 + 3 = <span class='math'>43</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is <span class='math'>96 − 51</span>?",
      choices: ["35", "45", "44", "55"],
      answer: "45",
      hints: [
        "Take away ones: 6 − 1 = 5. 🍪",
        "Take away tens: 9 − 5 = 4.",
        "Put them together: 45!"
      ],
      explanation: [
        "Ones: 6 − 1 = 5. 🔢",
        "Tens: 90 − 50 = 40.",
        "40 + 5 = <span class='math'>45</span>! ⭐"
      ]
    }
  ],

  // Topic 3: Subtraction with Borrowing
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>63 − 28</span>?",
      choices: [],
      answer: "35",
      hints: [
        "Ones: Can 3 take away 8? Nope! Too small! 😮",
        "Borrow from the tens! 3 becomes 13. Now 13 − 8 = 5.",
        "Tens: 5 − 2 = 3. Answer is 35!"
      ],
      explanation: [
        "Ones: 3 is too small! Borrow 1 ten. 13 − 8 = 5. 🔢",
        "Tens: 6 drops to 5. Then 5 − 2 = 3.",
        "63 − 28 = <span class='math'>35</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>82 − 47</span>?",
      choices: ["25", "35", "45", "55"],
      answer: "35",
      hints: [
        "Ones: Can 2 take away 7? Nope! 😮",
        "Borrow from tens! 2 becomes 12. Now 12 − 7 = 5.",
        "Tens: 7 − 4 = 3. Answer is 35!"
      ],
      explanation: [
        "Ones: Borrow! 12 − 7 = 5. 🔢",
        "Tens: 8 drops to 7. Then 7 − 4 = 3.",
        "82 − 47 = <span class='math'>35</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>91 − 56</span>?",
      choices: ["25", "35", "45", "55"],
      answer: "35",
      hints: [
        "Ones: Can 1 take away 6? Nope! 😮",
        "Borrow from tens! 1 becomes 11. Now 11 − 6 = 5.",
        "Tens: 8 − 5 = 3. (9 became 8 after borrowing!)"
      ],
      explanation: [
        "Ones: Borrow! 11 − 6 = 5. 🔢",
        "Tens: 9 drops to 8. Then 8 − 5 = 3.",
        "91 − 56 = <span class='math'>35</span>! ✅"
      ]
    }
  ],

  // Topic 4: Three-Digit Subtraction
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>586 − 243</span>?",
      choices: [],
      answer: "343",
      hints: [
        "Ones: 6 − 3 = 3. Easy! 🍪",
        "Tens: 8 − 4 = 4. Nice!",
        "Hundreds: 5 − 2 = 3. Answer: 343!"
      ],
      explanation: [
        "Take away each part: 6−3=3, 8−4=4, 5−2=3. 🔢",
        "No borrowing needed! Yay!",
        "586 − 243 = <span class='math'>343</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>712 − 385</span>?",
      choices: ["327", "337", "427", "333"],
      answer: "327",
      hints: [
        "Ones: 2 can\u2019t take away 5. Borrow! 12 − 5 = 7. 😮",
        "Tens: 0 can\u2019t take away 8. Borrow! 10 − 8 = 2.",
        "Hundreds: 6 − 3 = 3. (7 became 6 after borrowing!)"
      ],
      explanation: [
        "Ones: Borrow! 12 − 5 = 7. 🔢",
        "Tens: Borrow from hundreds! 10 − 8 = 2.",
        "Hundreds: 6 − 3 = 3. Answer: <span class='math'>327</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is <span class='math'>500 − 167</span>?",
      choices: ["333", "343", "337", "433"],
      answer: "333",
      hints: [
        "500 has zeros! We need to borrow a lot! 😮",
        "Think of 500 as 4 hundreds, 9 tens, 10 ones.",
        "10−7=3, 9−6=3, 4−1=3. It\u2019s all 3s!"
      ],
      explanation: [
        "Rewrite 500 as 4 hundreds, 9 tens, 10 ones. 🧩",
        "10−7=3, 9−6=3, 4−1=3.",
        "500 − 167 = <span class='math'>333</span>! 🎯"
      ]
    }
  ],

  // Topic 5: Subtraction as Comparison
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Lily has <span class='math'>18</span> marbles and Kai has <span class='math'>11</span> marbles. How many <b>more</b> does Lily have?",
      choices: ["5", "6", "7", "29"],
      answer: "7",
      hints: [
        "\"How many more\" means find the gap! 🤔",
        "Take away: 18 − 11.",
        "18 − 11 = 7. That\u2019s the difference!"
      ],
      explanation: [
        "Find the gap between 18 and 11. 🔢",
        "18 − 11 = 7.",
        "Lily has <span class='math'>7</span> more marbles! ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Team A scored <span class='math'>45</span> points and Team B scored <span class='math'>38</span> points. How many <b>fewer</b> points did Team B score?",
      choices: [],
      answer: "7",
      hints: [
        "\"How many fewer\" means find the gap! 🤔",
        "Take away: 45 − 38.",
        "45 − 38 = 7. That\u2019s how many fewer!"
      ],
      explanation: [
        "Find the gap: 45 − 38. 🏀",
        "5 can\u2019t take away 8, so borrow! 15 − 8 = 7.",
        "Team B scored <span class='math'>7</span> fewer points! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A bookshelf has <span class='math'>30</span> books. Another has <span class='math'>22</span>. What is the <b>difference</b>?",
      choices: ["6", "8", "12", "52"],
      answer: "8",
      hints: [
        "\"Difference\" means take away! 📚",
        "30 − 22 = ?",
        "30 − 22 = 8. You got this!"
      ],
      explanation: [
        "Take away to find the difference. 📚",
        "30 − 22 = 8.",
        "The difference is <span class='math'>8</span> books! ⭐"
      ]
    }
  ],

  // Topic 6: Counting Back Strategy
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Use counting back to solve: <span class='math'>20 − 4</span>.",
      choices: ["14", "15", "16", "24"],
      answer: "16",
      hints: [
        "Start at 20 and count back 4! 🐸",
        "20, 19, 18, 17, 16.",
        "You landed on 16!"
      ],
      explanation: [
        "Count back 4 from 20: 19, 18, 17, 16. 🔢",
        "20 − 4 = 16.",
        "The answer is <span class='math'>16</span>! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "Count back to solve: <span class='math'>35 − 3</span>.",
      choices: [],
      answer: "32",
      hints: [
        "Start at 35. Count back 3! 🐸",
        "35, 34, 33, 32.",
        "You landed on 32!"
      ],
      explanation: [
        "Count back: 35 → 34 → 33 → 32. 🔢",
        "35 − 3 = 32.",
        "The answer is <span class='math'>32</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Use counting back by <b>tens</b>: <span class='math'>87 − 30</span> = ?",
      choices: ["47", "54", "57", "84"],
      answer: "57",
      hints: [
        "Jump back by 10 three times! 🐸",
        "87, 77, 67, 57.",
        "Three jumps of 10. You landed on 57!"
      ],
      explanation: [
        "Jump back: 87 → 77 → 67 → 57. 🔢",
        "That\u2019s 3 jumps of 10 = 30 total!",
        "87 − 30 = <span class='math'>57</span>! ✅"
      ]
    }
  ],

  // Topic 7: Missing Number
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>___ − 9 = 14</span>",
      choices: [],
      answer: "23",
      hints: [
        "What take away 9 gives 14? 🤔",
        "Put them back together! 14 + 9 = ?",
        "14 + 9 = 23. That\u2019s the missing number!"
      ],
      explanation: [
        "Put it back together: 14 + 9 = 23. 🔙",
        "Check: 23 − 9 = 14. Yes!",
        "The missing number is <span class='math'>23</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What number goes in the blank? <span class='math'>50 − ___ = 28</span>",
      choices: ["12", "18", "22", "32"],
      answer: "22",
      hints: [
        "50 take away what makes 28? 🤔",
        "Take away: 50 − 28 = ?",
        "50 − 28 = 22. That fills the blank!"
      ],
      explanation: [
        "Take away: 50 − 28 = 22. 🔢",
        "Check: 50 − 22 = 28. Yes!",
        "The missing number is <span class='math'>22</span>! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the missing number: <span class='math'>___ − 35 = 47</span>",
      choices: [],
      answer: "82",
      hints: [
        "What take away 35 gives 47? 🤔",
        "Put them back together! 47 + 35 = ?",
        "47 + 35 = 82. You found it!"
      ],
      explanation: [
        "Put it back together: 47 + 35 = 82. 🔙",
        "Check: 82 − 35 = 47. Yes!",
        "The missing number is <span class='math'>82</span>! ⭐"
      ]
    }
  ],

  // Topic 8: Mixed Operations
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is <span class='math'>12 + 8 − 5</span>?",
      choices: [],
      answer: "15",
      hints: [
        "Go left to right, one step at a time! 👣",
        "First: 12 + 8 = 20.",
        "Then: 20 − 5 = 15. You got this!"
      ],
      explanation: [
        "Step 1: 12 + 8 = 20. 🔢",
        "Step 2: 20 − 5 = 15.",
        "The answer is <span class='math'>15</span>! ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>30 − 12 + 7</span>?",
      choices: ["11", "19", "25", "31"],
      answer: "25",
      hints: [
        "Go left to right, one step at a time! 👣",
        "First: 30 − 12 = 18.",
        "Then: 18 + 7 = 25. Nice work!"
      ],
      explanation: [
        "Step 1: 30 − 12 = 18. 🔢",
        "Step 2: 18 + 7 = 25.",
        "The answer is <span class='math'>25</span>! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>50 − 20 − 15</span>?",
      choices: ["5", "10", "15", "25"],
      answer: "15",
      hints: [
        "Go left to right, one step at a time! 👣",
        "First: 50 − 20 = 30.",
        "Then: 30 − 15 = 15. Almost there!"
      ],
      explanation: [
        "Step 1: 50 − 20 = 30. 🔢",
        "Step 2: 30 − 15 = 15.",
        "The answer is <span class='math'>15</span>! ✅"
      ]
    }
  ],

  // Topic 9: Subtraction Word Problems
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "Jake had <span class='math'>34</span> cards. He gave <span class='math'>12</span> to his friend. How many cards does Jake have left?",
      choices: [],
      answer: "22",
      hints: [
        "Jake gave some away. Take away! 🎴",
        "34 − 12: ones: 4 − 2 = 2, tens: 3 − 1 = 2.",
        "34 − 12 = 22. Jake has 22 left!"
      ],
      explanation: [
        "\"Gave away\" means take away! 🎴",
        "34 − 12 = 22.",
        "Jake has <span class='math'>22</span> cards left! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A baker made <span class='math'>60</span> muffins. She sold <span class='math'>43</span>. How many are left?",
      choices: ["13", "17", "23", "27"],
      answer: "17",
      hints: [
        "She sold some. Take away! 🧁",
        "60 − 43: 0 can\u2019t take away 3! Borrow! 10 − 3 = 7.",
        "Tens: 5 − 4 = 1. That\u2019s 17!"
      ],
      explanation: [
        "Take away: 60 − 43. 🧁",
        "Borrow! 10 − 3 = 7. Tens: 5 − 4 = 1.",
        "There are <span class='math'>17</span> muffins left! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A bus had <span class='math'>52</span> passengers. At a stop, <span class='math'>19</span> got off and <span class='math'>8</span> got on. How many passengers are on the bus now?",
      choices: [],
      answer: "41",
      hints: [
        "Some got off (take away). Some got on (put together). 🚌",
        "52 − 19 = 33. That\u2019s after people left.",
        "33 + 8 = 41. That\u2019s after new people got on!"
      ],
      explanation: [
        "52 − 19 = 33 (after people got off). 🚌",
        "33 + 8 = 41 (after new people got on).",
        "There are <span class='math'>41</span> passengers on the bus! 🎯"
      ]
    }
  ]
];
