// ============================================================================
// Leon's Math Academy — Extra Questions: Worlds 6-8
// 3 extra questions per topic, 10 topics per world = 90 total
// ============================================================================
if (typeof EXTRA_QUESTIONS === "undefined") var EXTRA_QUESTIONS = {};

// ============================================================================
// WORLD 6 — Decimal Depths
// ============================================================================
EXTRA_QUESTIONS[6] = [

  // Topic 0: Decimal Place Value
  [
    {
      type: "mc",
      difficulty: 1,
      question: "In the number <span class='math'>4.38</span>, what digit is in the <b>tenths</b> place?",
      choices: ["4", "3", "8", "38"],
      answer: "3",
      hints: [
        "Look right after the dot! 🔢",
        "The dot sits between 4 and 3.",
        "The first number after the dot is 3!"
      ],
      explanation: [
        "4 is the ones. 3 is the tenths. 8 is the hundredths.",
        "Tenths = first spot after the dot.",
        "The answer is <span class='math'>3</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is the value of the digit <span class='math'>7</span> in <span class='math'>2.07</span>?",
      choices: ["7", "0.7", "0.07", "70"],
      answer: "0.07",
      hints: [
        "The 7 is two spots after the dot. 🔢",
        "That spot means tiny parts — hundredths!",
        "So the 7 is worth 0.07. Like 7 pennies! 💰"
      ],
      explanation: [
        "In 2.07: 2 is ones, 0 is tenths, 7 is hundredths.",
        "The second spot after the dot is hundredths.",
        "The value is <span class='math'>0.07</span>. That\u2019s 7 pennies! ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What digit is in the <b>hundredths</b> place of <span class='math'>15.64</span>?",
      choices: [],
      answer: "4",
      hints: [
        "Hundredths = the second spot after the dot. 🔢",
        "After the dot: 6 is first, 4 is second.",
        "So 4 is in the hundredths spot!"
      ],
      explanation: [
        "In 15.64: 6 is tenths, 4 is hundredths.",
        "Count two spots after the dot to find it!",
        "The answer is <span class='math'>4</span>. ⭐"
      ]
    }
  ],

  // Topic 1: Reading & Writing Decimals
  [
    {
      type: "mc",
      difficulty: 1,
      question: "How do you read <span class='math'>3.5</span>?",
      choices: ["Three point five", "Three and five tenths", "Thirty-five", "Both A and B"],
      answer: "Both A and B",
      hints: [
        "You can say \u2019three point five.\u2019 That works!",
        "You can also say \u2019three and five tenths.\u2019",
        "Both ways are right! You got this! ⭐"
      ],
      explanation: [
        "Both ways to say it are correct!",
        "The 5 is in the tenths spot after the dot.",
        "The answer is <span class='math'>Both A and B</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which decimal represents 'six and twenty-five hundredths'?",
      choices: ["6.025", "6.25", "6.205", "62.5"],
      answer: "6.25",
      hints: [
        "Six is the whole number part: 6. 🔢",
        "Twenty-five hundredths = 0.25. Like a quarter! 💰",
        "Put them together: 6.25!"
      ],
      explanation: [
        "Six = 6 (the whole number).",
        "Twenty-five hundredths = 0.25. Like 25 pennies!",
        "The answer is <span class='math'>6.25</span>. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Write 'nine and four tenths' as a decimal.",
      choices: [],
      answer: "9.4",
      hints: [
        "Nine is the big number: 9. 🔢",
        "Four tenths goes after the dot: .4",
        "Together it\u2019s 9.4! You got this!"
      ],
      explanation: [
        "Nine = 9.",
        "Four tenths = 0.4. One spot after the dot!",
        "The answer is <span class='math'>9.4</span>. ⭐"
      ]
    }
  ],

  // Topic 2: Comparing Decimals
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which is greater: <span class='math'>0.6</span> or <span class='math'>0.45</span>?",
      choices: ["0.6", "0.45", "They are equal", "Cannot tell"],
      answer: "0.6",
      hints: [
        "Make them the same length: 0.60 and 0.45. 🔢",
        "Now compare: 60 vs 45.",
        "60 is bigger! So 0.6 wins!"
      ],
      explanation: [
        "0.6 is the same as 0.60. Now compare 60 to 45.",
        "60 is more than 45!",
        "<span class='math'>0.6</span> is greater. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Put in order from least to greatest: <span class='math'>0.8, 0.75, 0.82</span>",
      choices: ["0.8, 0.75, 0.82", "0.75, 0.8, 0.82", "0.82, 0.8, 0.75", "0.75, 0.82, 0.8"],
      answer: "0.75, 0.8, 0.82",
      hints: [
        "Make them all two digits: 0.80, 0.75, 0.82. 🔢",
        "Now line up: 75, 80, 82.",
        "Smallest to biggest: 75, 80, 82!"
      ],
      explanation: [
        "Write them as 0.75, 0.80, 0.82.",
        "75 is smallest, then 80, then 82.",
        "Order: <span class='math'>0.75, 0.8, 0.82</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Is <span class='math'>0.5</span> equal to <span class='math'>0.50</span>?",
      choices: ["Yes", "No", "0.50 is greater", "0.5 is greater"],
      answer: "Yes",
      hints: [
        "Adding a zero at the end doesn\u2019t change it! 🔢",
        "0.5 = 5 tenths. 0.50 = 50 hundredths.",
        "They are the same amount! Like 50¢ = 50¢! 💰"
      ],
      explanation: [
        "0.5 and 0.50 are the same number!",
        "A zero at the end doesn\u2019t change the value.",
        "<span class='math'>Yes</span>, they are equal. ✅"
      ]
    }
  ],

  // Topic 3: Rounding Decimals
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Round <span class='math'>2.74</span> to the nearest tenth.",
      choices: ["2.7", "2.8", "3.0", "2.70"],
      answer: "2.7",
      hints: [
        "Look at the next digit: it\u2019s 4. 🔢",
        "4 is small (less than 5). So round down!",
        "2.74 rounds down to 2.7!"
      ],
      explanation: [
        "The next digit is 4. That\u2019s less than 5.",
        "When it\u2019s less than 5, we round down.",
        "2.74 rounds to <span class='math'>2.7</span>. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Round <span class='math'>6.85</span> to the nearest tenth.",
      choices: [],
      answer: "6.9",
      hints: [
        "Look at the next digit: it\u2019s 5. 🔢",
        "5 or more means round UP!",
        "The 8 goes up to 9. So it\u2019s 6.9!"
      ],
      explanation: [
        "The next digit is 5. That means round up!",
        "8 in the tenths spot goes up to 9.",
        "6.85 rounds to <span class='math'>6.9</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Round <span class='math'>4.352</span> to the nearest hundredth.",
      choices: ["4.35", "4.36", "4.30", "4.4"],
      answer: "4.35",
      hints: [
        "Look at the tiny digit at the end: it\u2019s 2. 🔢",
        "2 is less than 5. So round down!",
        "Keep the 5 the same. It stays 4.35!"
      ],
      explanation: [
        "The last digit is 2. That\u2019s small!",
        "Round down — keep the hundredths at 5.",
        "4.352 rounds to <span class='math'>4.35</span>. ✅"
      ]
    }
  ],

  // Topic 4: Decimals on a Number Line
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What decimal is exactly halfway between <span class='math'>0</span> and <span class='math'>1</span>?",
      choices: ["0.25", "0.4", "0.5", "0.75"],
      answer: "0.5",
      hints: [
        "Halfway means right in the middle! 🔢",
        "The middle of 0 and 1 is one half.",
        "One half = 0.5!"
      ],
      explanation: [
        "Right in the middle of 0 and 1 is 0.5.",
        "0.5 is the same as one half!",
        "The answer is <span class='math'>0.5</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What decimal is halfway between <span class='math'>0.2</span> and <span class='math'>0.3</span>?",
      choices: ["0.21", "0.24", "0.25", "0.26"],
      answer: "0.25",
      hints: [
        "Find the middle of 0.2 and 0.3. 🔢",
        "Add them: 0.2 + 0.3 = 0.5.",
        "Cut in half: 0.5 ÷ 2 = 0.25!"
      ],
      explanation: [
        "Add 0.2 + 0.3 = 0.5. Then split: 0.5 ÷ 2 = 0.25.",
        "0.25 is right in the middle!",
        "The answer is <span class='math'>0.25</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which decimal is between <span class='math'>3.1</span> and <span class='math'>3.2</span>?",
      choices: ["3.0", "3.15", "3.25", "3.3"],
      answer: "3.15",
      hints: [
        "It must be bigger than 3.1 and smaller than 3.2. 🔢",
        "3.15 is between 3.10 and 3.20.",
        "Yes! 3.15 fits right in the middle!"
      ],
      explanation: [
        "3.15 sits between 3.1 and 3.2.",
        "3.0 is too small. 3.25 and 3.3 are too big.",
        "The answer is <span class='math'>3.15</span>. ✅"
      ]
    }
  ],

  // Topic 5: Adding Decimals
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>2.3 + 1.4</span>?",
      choices: [],
      answer: "3.7",
      hints: [
        "Line up the dots on top of each other! 🔢",
        "Add the tenths: 3 + 4 = 7. Add the ones: 2 + 1 = 3.",
        "Put it together: 3.7!"
      ],
      explanation: [
        "Tenths: 3 + 4 = 7. Ones: 2 + 1 = 3.",
        "Don\u2019t forget the dot!",
        "2.3 + 1.4 = <span class='math'>3.7</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>4.56 + 2.78</span>?",
      choices: ["6.34", "7.24", "7.34", "7.44"],
      answer: "7.34",
      hints: [
        "Start small! 6 + 8 = 14. Write 4, carry the 1. 🔢",
        "Next: 5 + 7 + 1 = 13. Write 3, carry the 1.",
        "Last: 4 + 2 + 1 = 7. So it\u2019s 7.34!"
      ],
      explanation: [
        "Hundredths: 6 + 8 = 14. Write 4, carry 1. 💰",
        "Tenths: 5 + 7 + 1 = 13. Write 3, carry 1.",
        "Ones: 4 + 2 + 1 = 7. Answer: <span class='math'>7.34</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>3.5 + 0.75</span>?",
      choices: ["3.80", "4.00", "4.25", "4.10"],
      answer: "4.25",
      hints: [
        "Write 3.5 as 3.50 so they match up. 🔢",
        "Now add: 3.50 + 0.75. Start small!",
        "0 + 5 = 5. Then 5 + 7 = 12. Then 3 + 0 + 1 = 4!"
      ],
      explanation: [
        "Write it as 3.50 + 0.75.",
        "Add each spot and carry when needed. 💰",
        "The answer is <span class='math'>4.25</span>. ✅"
      ]
    }
  ],

  // Topic 6: Subtracting Decimals
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "What is <span class='math'>5.8 − 2.3</span>?",
      choices: [],
      answer: "3.5",
      hints: [
        "Line up the dots! 🔢",
        "Tenths: 8 − 3 = 5. Ones: 5 − 2 = 3.",
        "Put it together: 3.5!"
      ],
      explanation: [
        "Tenths: 8 − 3 = 5. Ones: 5 − 2 = 3.",
        "Don\u2019t forget the dot in the middle!",
        "5.8 − 2.3 = <span class='math'>3.5</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>7.00 − 2.45</span>?",
      choices: ["4.45", "4.55", "4.65", "5.55"],
      answer: "4.55",
      hints: [
        "0 is too small to take away 5. Borrow! 🔢",
        "Borrow to make it 10 − 5 = 5.",
        "Keep going: 9 − 4 = 5. Then 6 − 2 = 4!"
      ],
      explanation: [
        "We need to borrow because of the zeros. 💰",
        "Work from right to left with borrowing.",
        "7.00 − 2.45 = <span class='math'>4.55</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is <span class='math'>10.0 − 3.76</span>?",
      choices: ["6.24", "6.34", "7.24", "7.34"],
      answer: "6.24",
      hints: [
        "Write it as 10.00 − 3.76. 🔢",
        "You need to borrow through the zeros!",
        "Take it slow. The answer is 6.24!"
      ],
      explanation: [
        "Write 10.00 and borrow step by step. 💰",
        "Hundredths: 4. Tenths: 2. Ones: 6.",
        "The answer is <span class='math'>6.24</span>. ✅"
      ]
    }
  ],

  // Topic 7: Decimals to Fractions
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Convert <span class='math'>0.3</span> to a fraction.",
      choices: ["1/3", "3/10", "3/100", "30/100"],
      answer: "3/10",
      hints: [
        "0.3 means 3 tenths. 🔢",
        "Tenths means the bottom number is 10.",
        "So it\u2019s 3 over 10. That\u2019s 3/10!"
      ],
      explanation: [
        "One spot after the dot means tenths.",
        "0.3 = 3 out of 10 = 3/10.",
        "The answer is <span class='math'>3/10</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Convert <span class='math'>0.75</span> to a simplified fraction.",
      choices: ["75/100", "3/4", "7/5", "15/20"],
      answer: "3/4",
      hints: [
        "0.75 = 75 out of 100. Think 75 pennies! 💰",
        "Make it simpler: split both by 25.",
        "75 ÷ 25 = 3. And 100 ÷ 25 = 4. So it\u2019s 3/4!"
      ],
      explanation: [
        "0.75 = 75/100. That\u2019s 75 pennies from a dollar! 💰",
        "Simplify: 75 ÷ 25 = 3, 100 ÷ 25 = 4.",
        "0.75 = <span class='math'>3/4</span>. Three quarters! ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Convert <span class='math'>0.4</span> to a simplified fraction.",
      choices: ["4/10", "2/5", "4/100", "1/4"],
      answer: "2/5",
      hints: [
        "0.4 = 4 out of 10. 🔢",
        "Make it simpler: split both by 2.",
        "4 ÷ 2 = 2. And 10 ÷ 2 = 5. So it\u2019s 2/5!"
      ],
      explanation: [
        "0.4 = 4/10.",
        "Simplify: 4 ÷ 2 = 2, 10 ÷ 2 = 5.",
        "0.4 = <span class='math'>2/5</span>. ✅"
      ]
    }
  ],

  // Topic 8: Fractions to Decimals
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Convert <span class='math'>1/2</span> to a decimal.",
      choices: ["0.12", "0.2", "0.5", "1.2"],
      answer: "0.5",
      hints: [
        "Split 1 into 2 equal parts. 🔢",
        "1 ÷ 2 = 0.5.",
        "Half = 0.5. Like half a dollar is 50¢! 💰"
      ],
      explanation: [
        "1 ÷ 2 = 0.5.",
        "One half = 0.5. Like 50 cents! 💰",
        "The answer is <span class='math'>0.5</span>. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Convert <span class='math'>3/5</span> to a decimal.",
      choices: [],
      answer: "0.6",
      hints: [
        "Split 3 into 5 equal parts: 3 ÷ 5. 🔢",
        "3 ÷ 5 = 0.6.",
        "Or think: 3/5 = 6/10 = 0.6!"
      ],
      explanation: [
        "3 ÷ 5 = 0.6.",
        "You can also think: 3/5 = 6/10 = 0.6.",
        "The answer is <span class='math'>0.6</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Convert <span class='math'>7/20</span> to a decimal.",
      choices: ["0.35", "0.70", "3.5", "0.72"],
      answer: "0.35",
      hints: [
        "Try to make the bottom number 100. 🔢",
        "20 × 5 = 100. So do the top too: 7 × 5 = 35.",
        "35 out of 100 = 0.35! Like 35 pennies! 💰"
      ],
      explanation: [
        "7/20 = 35/100. Multiply top and bottom by 5.",
        "35 out of 100 = 0.35. That\u2019s 35 pennies! 💰",
        "The answer is <span class='math'>0.35</span>. ✅"
      ]
    }
  ],

  // Topic 9: Decimal Word Problems
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "A pencil costs <span class='math'>$0.75</span> and an eraser costs <span class='math'>$0.50</span>. What is the total cost?",
      choices: [],
      answer: "1.25",
      hints: [
        "Add the two prices together! 💰",
        "75 cents + 50 cents = 125 cents.",
        "125 cents = $1.25! You got this!"
      ],
      explanation: [
        "$0.75 + $0.50 = $1.25. 💰",
        "75 pennies + 50 pennies = 125 pennies!",
        "The total is <span class='math'>$1.25</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "You have <span class='math'>$10.00</span> and buy a book for <span class='math'>$6.49</span>. How much change do you get?",
      choices: ["$3.41", "$3.49", "$3.51", "$4.51"],
      answer: "$3.51",
      hints: [
        "Take away: $10.00 − $6.49. 💰",
        "Count up from $6.49 to $10.00.",
        "$6.49 + $0.01 = $6.50. Then $6.50 + $3.50 = $10.00. That\u2019s $3.51!"
      ],
      explanation: [
        "Start with $10.00 and take away $6.49. 💰",
        "You can count up: $6.49 → $10.00 = $3.51.",
        "Your change is <span class='math'>$3.51</span>. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A ribbon is <span class='math'>3.25</span> meters long. Another is <span class='math'>1.8</span> meters. How much longer is the first ribbon?",
      choices: [],
      answer: "1.45",
      hints: [
        "Take away the short one from the long one! 📏",
        "3.25 − 1.80. Write 1.8 as 1.80 to match up.",
        "Work right to left: 5 − 0 = 5. Then borrow for 2 − 8!"
      ],
      explanation: [
        "3.25 − 1.80. Line up the dots! 📏",
        "Hundredths: 5. Tenths: borrow! 12 − 8 = 4. Ones: 2 − 1 = 1.",
        "The difference is <span class='math'>1.45</span> meters. 🎯"
      ]
    }
  ]
];

// ============================================================================
// WORLD 7 — Shape Stronghold
// ============================================================================
EXTRA_QUESTIONS[7] = [

  // Topic 0: Identifying 2D Shapes
  [
    {
      type: "mc",
      difficulty: 1,
      question: "How many sides does a <b>hexagon</b> have?",
      choices: ["4", "5", "6", "8"],
      answer: "6",
      hints: [
        "Hex means 6! 🔢",
        "A hexagon has 6 straight sides.",
        "Count them: 1, 2, 3, 4, 5, 6! 🔺"
      ],
      explanation: [
        "Hex = 6. Like a honeycomb shape! 🐝",
        "A hexagon has 6 sides and 6 corners.",
        "The answer is <span class='math'>6</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which shape has <b>no straight sides</b>?",
      choices: ["Triangle", "Square", "Circle", "Pentagon"],
      answer: "Circle",
      hints: [
        "A circle is round like a ball! ⭕",
        "It has no corners and no straight edges.",
        "All the others have straight sides."
      ],
      explanation: [
        "A circle is curved all the way around! ⭕",
        "Triangles, squares, and pentagons have straight sides.",
        "The answer is <span class='math'>Circle</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What shape has <span class='math'>3</span> sides and <span class='math'>3</span> vertices?",
      choices: ["Rectangle", "Triangle", "Pentagon", "Hexagon"],
      answer: "Triangle",
      hints: [
        "Tri means 3! 🔺",
        "A triangle has 3 sides.",
        "Where sides meet, there\u2019s a corner. 3 corners!"
      ],
      explanation: [
        "A triangle has 3 sides and 3 corners. 🔺",
        "Tri = three. Easy to remember!",
        "The answer is <span class='math'>Triangle</span>. ✅"
      ]
    }
  ],

  // Topic 1: Shape Properties
  [
    {
      type: "mc",
      difficulty: 1,
      question: "How many vertices does a <b>rectangle</b> have?",
      choices: ["2", "3", "4", "5"],
      answer: "4",
      hints: [
        "A corner where two sides meet is a vertex.",
        "Count the corners of a rectangle. 🔢",
        "Top-left, top-right, bottom-left, bottom-right = 4!"
      ],
      explanation: [
        "A rectangle has 4 sides and 4 corners.",
        "Every corner makes a square angle.",
        "The answer is <span class='math'>4</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A shape has 5 sides, 5 vertices, and no sides are equal. What type of shape is it?",
      choices: ["Regular pentagon", "Irregular pentagon", "Hexagon", "Quadrilateral"],
      answer: "Irregular pentagon",
      hints: [
        "5 sides = pentagon. 🔢",
        "The sides are NOT all the same length.",
        "When sides aren\u2019t equal, we say it\u2019s irregular!"
      ],
      explanation: [
        "5 sides makes it a pentagon.",
        "The sides are all different lengths = irregular.",
        "It\u2019s an <span class='math'>irregular pentagon</span>. ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "How many sides does an <b>octagon</b> have?",
      choices: [],
      answer: "8",
      hints: [
        "Oct means 8! Like an octopus has 8 arms! 🐙",
        "A stop sign is an octagon.",
        "Count the sides of a stop sign: 8!"
      ],
      explanation: [
        "Oct = 8. Just like an octopus! 🐙",
        "An octagon has 8 sides and 8 corners.",
        "The answer is <span class='math'>8</span>. ✅"
      ]
    }
  ],

  // Topic 2: Lines of Symmetry
  [
    {
      type: "mc",
      difficulty: 1,
      question: "How many lines of symmetry does a <b>square</b> have?",
      choices: ["1", "2", "4", "8"],
      answer: "4",
      hints: [
        "Fold a square in half — both sides match! ✂️",
        "You can fold it 4 different ways!",
        "Up-down, left-right, and two diagonals = 4!"
      ],
      explanation: [
        "A square can fold in 4 ways and match!",
        "Up-down, left-right, and both diagonals.",
        "The answer is <span class='math'>4</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How many lines of symmetry does an <b>equilateral triangle</b> have?",
      choices: ["0", "1", "2", "3"],
      answer: "3",
      hints: [
        "This triangle has all sides the same! 🔺",
        "You can fold it from each corner to the middle of the other side.",
        "That\u2019s 3 fold lines that match perfectly!"
      ],
      explanation: [
        "All 3 sides are the same length. 🔺",
        "So you can fold it 3 ways and it matches each time!",
        "It has <span class='math'>3</span> lines of symmetry. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which letter has a <b>vertical</b> line of symmetry?",
      choices: ["F", "A", "G", "J"],
      answer: "A",
      hints: [
        "Draw a line down the middle. Do both sides match?",
        "Look at the letter A — left side mirrors the right! ✨",
        "F, G, and J don\u2019t match left-to-right."
      ],
      explanation: [
        "A line down the middle splits A into two matching halves!",
        "Left side = right side. That\u2019s symmetry! ✨",
        "The answer is <span class='math'>A</span>. ✅"
      ]
    }
  ],

  // Topic 3: Classifying Triangles
  [
    {
      type: "mc",
      difficulty: 1,
      question: "A triangle with all three sides <b>equal</b> is called:",
      choices: ["Scalene", "Isosceles", "Equilateral", "Right"],
      answer: "Equilateral",
      hints: [
        "Equi means equal. Lateral means sides. 🔺",
        "Equilateral = all sides equal!",
        "All 3 sides are the same length. Great job! ⭐"
      ],
      explanation: [
        "Equilateral = all 3 sides the same! 🔺",
        "Each angle is 60° — they\u2019re all equal too!",
        "The answer is <span class='math'>Equilateral</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A triangle has sides of <span class='math'>5 cm, 5 cm,</span> and <span class='math'>8 cm</span>. What type is it?",
      choices: ["Equilateral", "Isosceles", "Scalene", "Right"],
      answer: "Isosceles",
      hints: [
        "Two sides are 5 and 5. They match! 🔺",
        "One side is different: 8.",
        "Two sides the same = isosceles!"
      ],
      explanation: [
        "Two sides are the same: 5 cm and 5 cm. 🔺",
        "That makes it isosceles!",
        "The answer is <span class='math'>Isosceles</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A triangle has sides of <span class='math'>3, 4,</span> and <span class='math'>6</span>. What type is it?",
      choices: ["Equilateral", "Isosceles", "Scalene", "Right"],
      answer: "Scalene",
      hints: [
        "Are any sides the same? 3, 4, 6... 🔢",
        "Nope! They\u2019re all different!",
        "All sides different = scalene! 🔺"
      ],
      explanation: [
        "3, 4, and 6 are all different lengths. 🔺",
        "No matching sides = scalene triangle.",
        "The answer is <span class='math'>Scalene</span>. ✅"
      ]
    }
  ],

  // Topic 4: Classifying Quadrilaterals
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which quadrilateral has 4 equal sides and 4 right angles?",
      choices: ["Rectangle", "Rhombus", "Square", "Trapezoid"],
      answer: "Square",
      hints: [
        "4 equal sides AND 4 square corners. 🔢",
        "A rectangle has square corners, but sides aren\u2019t all equal.",
        "A square has both! All sides equal + all corners square!"
      ],
      explanation: [
        "A square: 4 equal sides + 4 square corners.",
        "It\u2019s special because it\u2019s both a rectangle AND a rhombus!",
        "The answer is <span class='math'>Square</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which quadrilateral has exactly <b>one pair</b> of parallel sides?",
      choices: ["Square", "Rectangle", "Parallelogram", "Trapezoid"],
      answer: "Trapezoid",
      hints: [
        "Parallel lines go the same way, like train tracks! 🚂",
        "Squares and rectangles have TWO pairs of parallel sides.",
        "A trapezoid only has ONE pair!"
      ],
      explanation: [
        "A trapezoid has just one pair of parallel sides.",
        "Squares, rectangles, and parallelograms have two pairs.",
        "The answer is <span class='math'>Trapezoid</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "True or false: Every square is also a rectangle.",
      choices: ["True", "False", "Only sometimes", "Depends on size"],
      answer: "True",
      hints: [
        "A rectangle needs 4 sides and 4 square corners.",
        "A square has all of that! Plus all sides are equal.",
        "So yes, a square IS a special rectangle!"
      ],
      explanation: [
        "A square has everything a rectangle needs.",
        "4 sides, 4 square corners, opposite sides equal.",
        "This is <span class='math'>True</span>! A square is a special rectangle. ⭐"
      ]
    }
  ],

  // Topic 5: 3D Shapes
  [
    {
      type: "mc",
      difficulty: 1,
      question: "How many faces does a <b>cube</b> have?",
      choices: ["4", "6", "8", "12"],
      answer: "6",
      hints: [
        "A cube is like a box! 📦",
        "It has a top, bottom, front, back, left, and right.",
        "Count them: that\u2019s 6 faces!"
      ],
      explanation: [
        "A cube has 6 square faces. 📦",
        "Top, bottom, and 4 sides!",
        "The answer is <span class='math'>6</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which 3D shape has <b>2 circular faces</b> and <b>1 curved surface</b>?",
      choices: ["Cone", "Sphere", "Cylinder", "Pyramid"],
      answer: "Cylinder",
      hints: [
        "Think of a can of soup! 🥫",
        "Circle on top, circle on bottom, curved in the middle.",
        "That\u2019s a cylinder!"
      ],
      explanation: [
        "A cylinder is like a soup can! 🥫",
        "2 circles + 1 curved side = cylinder.",
        "The answer is <span class='math'>Cylinder</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which 3D shape is a ball?",
      choices: ["Cube", "Cylinder", "Cone", "Sphere"],
      answer: "Sphere",
      hints: [
        "A ball is round in every direction! ⚽",
        "No flat spots, no edges, no corners.",
        "That round shape is called a sphere!"
      ],
      explanation: [
        "A sphere is perfectly round — like a basketball! 🏀",
        "No flat faces, no edges, no corners at all!",
        "The answer is <span class='math'>Sphere</span>. ✅"
      ]
    }
  ],

  // Topic 6: Parallel & Perpendicular Lines
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Lines that never meet are called:",
      choices: ["Perpendicular", "Parallel", "Intersecting", "Diagonal"],
      answer: "Parallel",
      hints: [
        "Think of train tracks! They never cross! 🚂",
        "Lines that never touch = parallel.",
        "They always stay the same distance apart."
      ],
      explanation: [
        "Parallel lines go the same way and never meet. 🚂",
        "Like two train tracks side by side!",
        "The answer is <span class='math'>Parallel</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Two lines that cross at a <b>right angle (90°)</b> are called:",
      choices: ["Parallel", "Perpendicular", "Diagonal", "Curved"],
      answer: "Perpendicular",
      hints: [
        "Think of a plus sign: + ✚",
        "The lines cross and make a square corner!",
        "Lines that make square corners = perpendicular!"
      ],
      explanation: [
        "Perpendicular lines cross at a square corner. ✚",
        "Like a plus sign or the corner of a book!",
        "The answer is <span class='math'>Perpendicular</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "In a rectangle, the length and width are:",
      choices: ["Parallel to each other", "Perpendicular to each other", "Neither", "Sometimes parallel"],
      answer: "Perpendicular to each other",
      hints: [
        "Look at where the long side meets the short side.",
        "They meet at a corner — a square corner!",
        "Square corner = perpendicular!"
      ],
      explanation: [
        "The length and width meet at a square corner.",
        "Square corner = perpendicular!",
        "They are <span class='math'>perpendicular to each other</span>. ✅"
      ]
    }
  ],

  // Topic 7: Congruent & Similar Shapes
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Two shapes that are the <b>exact same size and shape</b> are called:",
      choices: ["Similar", "Congruent", "Equivalent", "Symmetric"],
      answer: "Congruent",
      hints: [
        "If you stack them, they match perfectly! ✨",
        "Same size + same shape = congruent.",
        "Like two cookies from the same cutter! 🍪"
      ],
      explanation: [
        "Congruent = exactly the same size and shape. 🍪",
        "Stack them up and they match perfectly!",
        "The answer is <span class='math'>Congruent</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A photo is enlarged to twice its size. Are the original and enlarged version similar, congruent, or neither?",
      choices: ["Congruent", "Similar", "Neither", "Both"],
      answer: "Similar",
      hints: [
        "The picture looks the same, just bigger! 📷",
        "Same shape but different size = similar.",
        "Congruent means the same size too."
      ],
      explanation: [
        "Making a photo bigger keeps the same shape. 📷",
        "Same shape + different size = similar!",
        "They are <span class='math'>Similar</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two squares have sides of 3 cm and 5 cm. What is their relationship?",
      choices: ["Congruent", "Similar", "Neither", "Cannot tell"],
      answer: "Similar",
      hints: [
        "Both are squares — same shape! ⬜",
        "But one is small (3 cm) and one is bigger (5 cm).",
        "Same shape, different size = similar!"
      ],
      explanation: [
        "All squares are the same shape. ⬜",
        "Different sizes (3 cm vs 5 cm) — not congruent.",
        "They are <span class='math'>Similar</span>. ✅"
      ]
    }
  ],

  // Topic 8: Perimeter of Shapes
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "A rectangle has a length of <span class='math'>10 cm</span> and width of <span class='math'>4 cm</span>. What is its perimeter?",
      choices: [],
      answer: "28",
      hints: [
        "Walk around the outside of the rectangle! 📏",
        "Two long sides: 10 + 10 = 20. Two short sides: 4 + 4 = 8.",
        "20 + 8 = 28! That\u2019s how far around it is!"
      ],
      explanation: [
        "Add all 4 sides: 10 + 4 + 10 + 4. 📏",
        "= 20 + 8 = 28.",
        "Around the outside is <span class='math'>28</span> cm. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A square has sides of <span class='math'>7 cm</span>. What is its perimeter?",
      choices: ["14 cm", "21 cm", "28 cm", "49 cm"],
      answer: "28 cm",
      hints: [
        "A square has 4 equal sides. 📏",
        "All around = 4 × 7.",
        "4 × 7 = 28!"
      ],
      explanation: [
        "Around the outside = 4 × side length. 📏",
        "4 × 7 = 28 cm.",
        "Around the outside is <span class='math'>28 cm</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A triangle has sides of <span class='math'>5, 7,</span> and <span class='math'>9 cm</span>. What is its perimeter?",
      choices: ["15 cm", "19 cm", "21 cm", "23 cm"],
      answer: "21 cm",
      hints: [
        "Add all 3 sides together! 🔺",
        "5 + 7 + 9 = ?",
        "5 + 7 = 12. Then 12 + 9 = 21!"
      ],
      explanation: [
        "Add all sides: 5 + 7 + 9. 🔺",
        "12 + 9 = 21.",
        "Around the outside is <span class='math'>21 cm</span>. ✅"
      ]
    }
  ],

  // Topic 9: Shape Word Problems
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A picture frame is <span class='math'>12 inches</span> long and <span class='math'>8 inches</span> wide. How much border trim do you need to go around it?",
      choices: [],
      answer: "40",
      hints: [
        "Go all the way around the frame! 🖼️",
        "Two long sides: 12 + 12 = 24. Two short sides: 8 + 8 = 16.",
        "24 + 16 = 40 inches of trim!"
      ],
      explanation: [
        "Around the outside: 12 + 8 + 12 + 8 = 40. 🖼️",
        "You need 40 inches of trim!",
        "The answer is <span class='math'>40</span> inches. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A garden is shaped like a square with <span class='math'>6 m</span> sides. How many meters of fencing are needed?",
      choices: ["12 m", "18 m", "24 m", "36 m"],
      answer: "24 m",
      hints: [
        "Fencing goes all the way around! 🌻",
        "A square has 4 equal sides.",
        "4 × 6 = 24 meters of fence!"
      ],
      explanation: [
        "Around the square garden = 4 × 6 = 24 m. 🌻",
        "You need 24 meters of fencing!",
        "The answer is <span class='math'>24 m</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangular playground is <span class='math'>30 m</span> long and <span class='math'>20 m</span> wide. The school wants to build a fence but leave a <span class='math'>4 m</span> gap for a gate. How much fence is needed?",
      choices: ["96 m", "100 m", "104 m", "96 m"],
      answer: "96 m",
      hints: [
        "First, go all the way around: 30+20+30+20 = 100 m. 📏",
        "But there\u2019s a gap for a gate! Take away 4 m.",
        "100 − 4 = 96 m of fence!"
      ],
      explanation: [
        "All around = 30+20+30+20 = 100 m. 📏",
        "Take away the gate: 100 − 4 = 96 m.",
        "They need <span class='math'>96 m</span> of fence. 🎯"
      ]
    }
  ]
];

// ============================================================================
// WORLD 8 — Measurement Maze
// ============================================================================
EXTRA_QUESTIONS[8] = [

  // Topic 0: Length
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which unit would you use to measure the length of a <b>pencil</b>?",
      choices: ["Kilometers", "Meters", "Centimeters", "Millimeters"],
      answer: "Centimeters",
      hints: [
        "A pencil is small — about as long as your hand! ✏️",
        "Kilometers are for really far away places.",
        "Centimeters are just right for small things!"
      ],
      explanation: [
        "A pencil is about 15-19 cm long. ✏️",
        "Centimeters are perfect for small objects!",
        "The best unit is <span class='math'>centimeters</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "How many centimeters are in <span class='math'>1 meter</span>?",
      choices: ["10", "100", "1,000", "10,000"],
      answer: "100",
      hints: [
        "Think of 100 cents in a dollar! 💰",
        "There are 100 centimeters in 1 meter.",
        "Centi means one hundred!"
      ],
      explanation: [
        "1 meter = 100 centimeters. 📏",
        "Just like 100 cents = 1 dollar! 💰",
        "The answer is <span class='math'>100</span>. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Convert <span class='math'>3 meters</span> to centimeters.",
      choices: [],
      answer: "300",
      hints: [
        "Each meter has 100 centimeters. 📏",
        "3 meters = 3 groups of 100.",
        "3 × 100 = 300!"
      ],
      explanation: [
        "Multiply by 100 to change meters to centimeters.",
        "3 × 100 = 300.",
        "3 meters = <span class='math'>300</span> centimeters. ⭐"
      ]
    }
  ],

  // Topic 1: Weight & Mass
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which is heavier: <span class='math'>1 kilogram</span> or <span class='math'>500 grams</span>?",
      choices: ["1 kilogram", "500 grams", "They are equal", "Cannot tell"],
      answer: "1 kilogram",
      hints: [
        "1 kilogram = 1,000 grams. That\u2019s a lot! ⚖️",
        "1,000 grams vs 500 grams.",
        "1,000 is bigger than 500!"
      ],
      explanation: [
        "1 kg = 1,000 grams. That\u2019s more than 500! ⚖️",
        "1,000 > 500.",
        "<span class='math'>1 kilogram</span> is heavier. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Convert <span class='math'>2.5 kilograms</span> to grams.",
      choices: [],
      answer: "2500",
      hints: [
        "1 kilogram = 1,000 grams. ⚖️",
        "2.5 kilograms = 2 and a half groups of 1,000.",
        "2,000 + 500 = 2,500!"
      ],
      explanation: [
        "Multiply by 1,000 to go from kg to grams. ⚖️",
        "2.5 × 1,000 = 2,500.",
        "2.5 kg = <span class='math'>2,500</span> grams. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which would you measure in <b>grams</b>?",
      choices: ["A car", "A dog", "A grape", "A person"],
      answer: "A grape",
      hints: [
        "Grams are for really light things! 🍇",
        "A grape is tiny and light.",
        "Cars, dogs, and people are way too heavy for grams!"
      ],
      explanation: [
        "Grams are for small, light things. 🍇",
        "A grape weighs just a few grams!",
        "The answer is <span class='math'>a grape</span>. ✅"
      ]
    }
  ],

  // Topic 2: Capacity
  [
    {
      type: "mc",
      difficulty: 1,
      question: "How many milliliters are in <span class='math'>1 liter</span>?",
      choices: ["10", "100", "1,000", "10,000"],
      answer: "1,000",
      hints: [
        "A big water bottle is about 1 liter. 🧴",
        "Milli means thousandth!",
        "1 liter = 1,000 milliliters!"
      ],
      explanation: [
        "1 liter = 1,000 milliliters. 🧴",
        "Milli means one-thousandth.",
        "The answer is <span class='math'>1,000</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which holds more: a teaspoon or a bathtub?",
      choices: ["Teaspoon", "Bathtub", "They hold the same", "Cannot tell"],
      answer: "Bathtub",
      hints: [
        "A teaspoon is super tiny! 🥄",
        "A bathtub is huge! 🛁",
        "A bathtub holds WAY more water!"
      ],
      explanation: [
        "A teaspoon holds just a tiny bit. 🥄",
        "A bathtub holds a LOT of water! 🛁",
        "The answer is <span class='math'>Bathtub</span>. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Convert <span class='math'>3 liters</span> to milliliters.",
      choices: [],
      answer: "3000",
      hints: [
        "1 liter = 1,000 milliliters. 🧴",
        "3 liters = 3 groups of 1,000.",
        "3 × 1,000 = 3,000!"
      ],
      explanation: [
        "Multiply by 1,000 to go from liters to mL.",
        "3 × 1,000 = 3,000.",
        "3 liters = <span class='math'>3,000</span> milliliters. ⭐"
      ]
    }
  ],

  // Topic 3: Converting Units
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Convert <span class='math'>4,500 grams</span> to kilograms. Write as a decimal.",
      choices: [],
      answer: "4.5",
      hints: [
        "1,000 grams = 1 kilogram. ⚖️",
        "So split 4,500 by 1,000.",
        "4,500 ÷ 1,000 = 4.5!"
      ],
      explanation: [
        "Divide by 1,000 to go from grams to kilograms. ⚖️",
        "4,500 ÷ 1,000 = 4.5.",
        "4,500 g = <span class='math'>4.5</span> kg. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which is longer: <span class='math'>150 cm</span> or <span class='math'>1.4 m</span>?",
      choices: ["150 cm", "1.4 m", "They are equal", "Cannot tell"],
      answer: "150 cm",
      hints: [
        "Make them the same! 1.4 m = 140 cm. 📏",
        "Now compare: 150 cm vs 140 cm.",
        "150 is bigger! So 150 cm is longer!"
      ],
      explanation: [
        "1.4 m = 140 cm. Now compare! 📏",
        "150 cm > 140 cm.",
        "<span class='math'>150 cm</span> is longer. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How many meters are in <span class='math'>2 kilometers</span>?",
      choices: ["20", "200", "2,000", "20,000"],
      answer: "2,000",
      hints: [
        "Kilo means thousand! 🔢",
        "1 kilometer = 1,000 meters.",
        "2 kilometers = 2 × 1,000 = 2,000!"
      ],
      explanation: [
        "1 km = 1,000 m.",
        "2 km = 2 × 1,000 = 2,000 m.",
        "The answer is <span class='math'>2,000</span> meters. ✅"
      ]
    }
  ],

  // Topic 4: Telling Time
  [
    {
      type: "mc",
      difficulty: 1,
      question: "If the short hand points to 3 and the long hand points to 12, what time is it?",
      choices: ["12:03", "3:00", "12:15", "3:12"],
      answer: "3:00",
      hints: [
        "The short hand tells the hour! 🕐",
        "It points to 3, so the hour is 3.",
        "The long hand at 12 means zero minutes. It\u2019s 3:00!"
      ],
      explanation: [
        "Short hand at 3 = 3 o\u2019clock. 🕐",
        "Long hand at 12 = zero minutes.",
        "The time is <span class='math'>3:00</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What time is 'quarter past 7'?",
      choices: ["7:04", "7:15", "7:25", "7:45"],
      answer: "7:15",
      hints: [
        "A quarter of an hour = 15 minutes! 🕐",
        "Quarter PAST means 15 minutes after.",
        "15 minutes after 7 = 7:15!"
      ],
      explanation: [
        "An hour has 60 minutes. A quarter = 15 min. 🕐",
        "Quarter past 7 = 7:15.",
        "The time is <span class='math'>7:15</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "How many minutes are in <span class='math'>1 hour</span>?",
      choices: ["30", "45", "60", "100"],
      answer: "60",
      hints: [
        "There are 60 minutes in one hour! 🕐",
        "Half an hour = 30 minutes.",
        "A full hour = 60 minutes!"
      ],
      explanation: [
        "1 hour = 60 minutes. 🕐",
        "This is a great fact to remember!",
        "The answer is <span class='math'>60</span>. ✅"
      ]
    }
  ],

  // Topic 5: Elapsed Time
  [
    {
      type: "mc",
      difficulty: 2,
      question: "A movie starts at <span class='math'>2:30 PM</span> and ends at <span class='math'>4:15 PM</span>. How long is it?",
      choices: ["1 hr 15 min", "1 hr 30 min", "1 hr 45 min", "2 hr 15 min"],
      answer: "1 hr 45 min",
      hints: [
        "Count from 2:30 to 3:30 = 1 hour. 🎬",
        "Then 3:30 to 4:00 = 30 more minutes.",
        "Then 4:00 to 4:15 = 15 more minutes. 1 hr + 30 min + 15 min!"
      ],
      explanation: [
        "2:30 → 3:30 = 1 hour. 3:30 → 4:15 = 45 minutes. 🎬",
        "Total: 1 hour and 45 minutes!",
        "The movie is <span class='math'>1 hr 45 min</span> long. ✅"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "School starts at <span class='math'>8:00 AM</span> and ends at <span class='math'>3:00 PM</span>. How many hours is the school day?",
      choices: [],
      answer: "7",
      hints: [
        "Count the hours: 8, 9, 10, 11, 12, 1, 2, 3. 🏫",
        "Use your fingers! Count each jump.",
        "That\u2019s 7 jumps = 7 hours!"
      ],
      explanation: [
        "Count from 8 AM to 3 PM on your fingers. 🏫",
        "8→9→10→11→12→1→2→3 = 7 jumps!",
        "The school day is <span class='math'>7</span> hours. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "You start homework at <span class='math'>4:45 PM</span> and finish at <span class='math'>5:30 PM</span>. How long did it take?",
      choices: ["30 min", "45 min", "55 min", "1 hr 15 min"],
      answer: "45 min",
      hints: [
        "From 4:45 to 5:00 = 15 minutes. 📝",
        "From 5:00 to 5:30 = 30 minutes.",
        "15 + 30 = 45 minutes total!"
      ],
      explanation: [
        "4:45 → 5:00 = 15 min. 5:00 → 5:30 = 30 min. 📝",
        "15 + 30 = 45 minutes!",
        "Homework took <span class='math'>45 min</span>. 🎯"
      ]
    }
  ],

  // Topic 6: Temperature
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Water freezes at what temperature in Celsius?",
      choices: ["-10°C", "0°C", "32°C", "100°C"],
      answer: "0°C",
      hints: [
        "When it\u2019s super cold, water turns to ice! 🧊",
        "In Celsius, that happens at 0 degrees.",
        "0°C = freezing cold! Brr!"
      ],
      explanation: [
        "Water freezes at 0°C. That\u2019s when ice forms! 🧊",
        "Remember: 0°C = freezing point!",
        "The answer is <span class='math'>0°C</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which temperature is best for a warm summer day?",
      choices: ["0°C", "15°C", "30°C", "100°C"],
      answer: "30°C",
      hints: [
        "0°C is freezing cold! Way too chilly! 🧊",
        "100°C is boiling water! Way too hot! 🔥",
        "30°C is warm and sunny. Perfect for playing outside! ☀️"
      ],
      explanation: [
        "0°C = freezing. 15°C = cool. 30°C = warm. 100°C = boiling! ☀️",
        "30°C is a nice warm summer day!",
        "The answer is <span class='math'>30°C</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "The temperature was <span class='math'>18°C</span> in the morning and rose by <span class='math'>7 degrees</span>. What is the afternoon temperature?",
      choices: ["11°C", "20°C", "25°C", "27°C"],
      answer: "25°C",
      hints: [
        "Rose means it got warmer! Add 7! ☀️",
        "18 + 7 = ?",
        "18 + 7 = 25! It\u2019s 25°C now!"
      ],
      explanation: [
        "Rose means add! 18 + 7 = 25. ☀️",
        "The afternoon temperature is 25°C. Nice and warm!",
        "The answer is <span class='math'>25°C</span>. ✅"
      ]
    }
  ],

  // Topic 7: US Customary Units
  [
    {
      type: "mc",
      difficulty: 1,
      question: "How many inches are in <span class='math'>1 foot</span>?",
      choices: ["6", "10", "12", "16"],
      answer: "12",
      hints: [
        "Look at a ruler! It\u2019s 1 foot long. 📏",
        "Count the inches on the ruler: 12!",
        "1 foot = 12 inches!"
      ],
      explanation: [
        "1 foot = 12 inches. 📏",
        "A ruler is usually 12 inches = 1 foot!",
        "The answer is <span class='math'>12</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How many cups are in <span class='math'>1 gallon</span>?",
      choices: ["4", "8", "12", "16"],
      answer: "16",
      hints: [
        "1 gallon = 4 quarts. 🥛",
        "Each quart = 4 cups.",
        "4 × 4 = 16 cups! That\u2019s a lot of milk!"
      ],
      explanation: [
        "1 gallon = 4 quarts. 1 quart = 4 cups. 🥛",
        "4 × 4 = 16.",
        "1 gallon = <span class='math'>16</span> cups. ⭐"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "How many feet are in <span class='math'>2 yards</span>?",
      choices: [],
      answer: "6",
      hints: [
        "1 yard = 3 feet. 📏",
        "2 yards = 2 groups of 3 feet.",
        "2 × 3 = 6 feet!"
      ],
      explanation: [
        "1 yard = 3 feet. 📏",
        "2 yards = 2 × 3 = 6 feet.",
        "The answer is <span class='math'>6</span> feet. ✅"
      ]
    }
  ],

  // Topic 8: Choosing Units
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which unit is best for measuring the distance between two cities?",
      choices: ["Centimeters", "Meters", "Kilometers", "Millimeters"],
      answer: "Kilometers",
      hints: [
        "Cities are really far apart! 🚗",
        "Centimeters and meters are too small for that.",
        "Kilometers are for big, long distances!"
      ],
      explanation: [
        "Cities are far apart — use kilometers! 🚗",
        "Kilometers are for long distances.",
        "The answer is <span class='math'>Kilometers</span>. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which unit would you use to measure the weight of a watermelon?",
      choices: ["Milligrams", "Grams", "Kilograms", "Tons"],
      answer: "Kilograms",
      hints: [
        "A watermelon is heavy! 🍉",
        "Grams are too small for something this heavy.",
        "Kilograms are just right!"
      ],
      explanation: [
        "A watermelon weighs a few kilograms. 🍉",
        "Kilograms are the right unit!",
        "The answer is <span class='math'>Kilograms</span>. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What unit would you use to measure the amount of medicine in a spoon?",
      choices: ["Liters", "Milliliters", "Kilograms", "Meters"],
      answer: "Milliliters",
      hints: [
        "A spoon holds a tiny bit of liquid. 🥄",
        "Liters are way too big for a spoon.",
        "Milliliters are for small amounts of liquid!"
      ],
      explanation: [
        "A spoon holds about 5-15 mL. 🥄",
        "Milliliters are for small liquid amounts!",
        "The answer is <span class='math'>Milliliters</span>. ✅"
      ]
    }
  ],

  // Topic 9: Measurement Word Problems
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A rope is <span class='math'>2 meters</span> long. It is cut into pieces that are <span class='math'>50 cm</span> each. How many pieces are there?",
      choices: [],
      answer: "4",
      hints: [
        "First, make them the same! 2 m = 200 cm. 📏",
        "Now split 200 into groups of 50.",
        "200 ÷ 50 = 4 pieces! ✂️"
      ],
      explanation: [
        "2 m = 200 cm. 📏",
        "200 cm ÷ 50 cm = 4 pieces. ✂️",
        "There are <span class='math'>4</span> pieces. ✅"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A recipe uses <span class='math'>750 mL</span> of milk. How many full recipes can you make with <span class='math'>3 liters</span>?",
      choices: ["2", "3", "4", "5"],
      answer: "4",
      hints: [
        "3 liters = 3,000 mL. 🥛",
        "Each recipe needs 750 mL of milk.",
        "3,000 ÷ 750 = 4! You can make 4 recipes!"
      ],
      explanation: [
        "3 liters = 3,000 mL. 🥛",
        "3,000 ÷ 750 = 4.",
        "You can make <span class='math'>4</span> full recipes. ⭐"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A baby weighed <span class='math'>3.2 kg</span> at birth and now weighs <span class='math'>5.7 kg</span>. How much weight did the baby gain?",
      choices: ["1.5 kg", "2.0 kg", "2.5 kg", "3.5 kg"],
      answer: "2.5 kg",
      hints: [
        "Take away the small number from the big one! ⚖️",
        "5.7 − 3.2 = ?",
        "7 − 2 = 5. Then 5 − 3 = 2. So 2.5 kg! 👶"
      ],
      explanation: [
        "5.7 − 3.2 = 2.5. 👶",
        "The baby gained 2.5 kg. Growing fast!",
        "The answer is <span class='math'>2.5 kg</span>. 🎯"
      ]
    }
  ]
];
