// ============================================================================
// Leon's Math Academy — Extra Questions: Worlds 9-11
// 3 extra questions per topic, 10 topics per world = 90 total
// ============================================================================
if (typeof EXTRA_QUESTIONS === "undefined") var EXTRA_QUESTIONS = {};

// ============================================================================
// WORLD 9 — Area Arena
// ============================================================================
EXTRA_QUESTIONS[9] = [

  // Topic 0: Counting Square Units
  [
    {
      type: "mc",
      difficulty: 1,
      question: "A shape covers <span class='math'>12</span> unit squares on a grid. What is its area?",
      choices: ["12 units", "12 square units", "24 units", "6 square units"],
      answer: "12 square units",
      hints: [
        "Count the little squares inside. \ud83d\udccf",
        "Each tiny square = 1 square unit.",
        "You counted 12 squares. You got this!"
      ],
      explanation: [
        "Each little square = 1 square unit. \ud83d\udccf",
        "The shape covers 12 little squares.",
        "So the area is <span class='math'>12 square units</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 1,
      question: "A rectangle on a grid is <span class='math'>5</span> squares long and <span class='math'>3</span> squares wide. How many square units is its area?",
      choices: [],
      answer: "15",
      hints: [
        "Count 5 squares across. \ud83d\udccf",
        "Count 3 rows going down.",
        "5 times 3 = 15. Nice!"
      ],
      explanation: [
        "5 across and 3 down. \ud83d\udccf",
        "5 \u00d7 3 = 15 little squares.",
        "The area is <span class='math'>15</span> square units. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Area tells us:",
      choices: ["The distance around a shape", "The space inside a shape", "How tall a shape is", "How many sides a shape has"],
      answer: "The space inside a shape",
      hints: [
        "Around the outside = not area.",
        "Area is about the inside part.",
        "Think of how much paint fills it! \ud83c\udfa8"
      ],
      explanation: [
        "Area = the space inside a shape. \ud83d\udccf",
        "We count it in square units.",
        "The answer is <span class='math'>the space inside a shape</span>. \u2705"
      ]
    }
  ],

  // Topic 1: Area of Rectangles
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "A rectangle is <span class='math'>8 cm</span> long and <span class='math'>6 cm</span> wide. What is its area?",
      choices: [],
      answer: "48",
      hints: [
        "Multiply the long side by the short side. \ud83d\udccf",
        "8 times 6 = ?",
        "8 \u00d7 6 = 48. Great job!"
      ],
      explanation: [
        "Long side \u00d7 short side = area. \ud83d\udccf",
        "8 \u00d7 6 = 48.",
        "The area is <span class='math'>48</span> square cm. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangle has area <span class='math'>56 cm²</span> and width <span class='math'>7 cm</span>. What is its length?",
      choices: ["6 cm", "7 cm", "8 cm", "9 cm"],
      answer: "8 cm",
      hints: [
        "Area = long side \u00d7 short side. \ud83d\udccf",
        "So divide: 56 \u00f7 7 = ?",
        "56 \u00f7 7 = 8. You got it!"
      ],
      explanation: [
        "We know area and one side. \ud83d\udccf",
        "56 \u00f7 7 = 8.",
        "The length is <span class='math'>8 cm</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A rectangle has a length of <span class='math'>12 m</span> and width of <span class='math'>5 m</span>. What is its area?",
      choices: ["17 m²", "34 m²", "60 m²", "120 m²"],
      answer: "60 m²",
      hints: [
        "Multiply the two sides together. \ud83d\udccf",
        "12 \u00d7 5 = ?",
        "12 \u00d7 5 = 60. Nice work!"
      ],
      explanation: [
        "12 \u00d7 5 = 60. \ud83d\udccf",
        "Area uses square units (m\u00b2).",
        "The area is <span class='math'>60 m\u00b2</span>. \u2b50"
      ]
    }
  ],

  // Topic 2: Perimeter of Rectangles
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "A rectangle is <span class='math'>9 cm</span> long and <span class='math'>4 cm</span> wide. What is its perimeter?",
      choices: [],
      answer: "26",
      hints: [
        "Walk around all 4 sides! \ud83d\udeb6",
        "Two long sides: 9 + 9 = 18.",
        "Two short sides: 4 + 4 = 8. Add them!"
      ],
      explanation: [
        "Add all sides: 9 + 4 + 9 + 4. \ud83d\udccf",
        "18 + 8 = 26.",
        "The perimeter is <span class='math'>26</span> cm. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangle has perimeter <span class='math'>30 cm</span> and length <span class='math'>10 cm</span>. What is its width?",
      choices: ["3 cm", "5 cm", "10 cm", "15 cm"],
      answer: "5 cm",
      hints: [
        "Two long sides = 10 + 10 = 20. \ud83d\udccf",
        "That leaves 30 \u2212 20 = 10 for both short sides.",
        "10 \u00f7 2 = 5. Each short side is 5!"
      ],
      explanation: [
        "Two long sides use 20 cm. \ud83d\udccf",
        "30 \u2212 20 = 10 left for 2 short sides.",
        "Width = 10 \u00f7 2 = <span class='math'>5 cm</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Which formula gives the perimeter of a rectangle?",
      choices: ["l × w", "2l + 2w", "l + w", "4 × l"],
      answer: "2l + 2w",
      hints: [
        "Perimeter = all the way around. \ud83d\udeb6",
        "A rectangle has 2 long and 2 short sides.",
        "Add them: 2 longs + 2 shorts!"
      ],
      explanation: [
        "Add all 4 sides together. \ud83d\udccf",
        "That\u2019s 2 \u00d7 long + 2 \u00d7 short.",
        "The formula is <span class='math'>2l + 2w</span>. \u2705"
      ]
    }
  ],

  // Topic 3: Area of Squares
  [
    {
      type: "numeric",
      difficulty: 1,
      question: "A square has sides of <span class='math'>9 cm</span>. What is its area?",
      choices: [],
      answer: "81",
      hints: [
        "A square\u2019s sides are all the same! \ud83d\udccf",
        "Multiply the side by itself: 9 \u00d7 9.",
        "9 \u00d7 9 = 81. Great job!"
      ],
      explanation: [
        "All sides of a square are equal. \ud83d\udccf",
        "9 \u00d7 9 = 81.",
        "The area is <span class='math'>81</span> cm\u00b2. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A square has area <span class='math'>49 m²</span>. What is the length of each side?",
      choices: ["5 m", "6 m", "7 m", "8 m"],
      answer: "7 m",
      hints: [
        "What number times itself = 49? \ud83e\udd14",
        "Try 7: 7 \u00d7 7 = 49. Yes!",
        "Each side is 7. You got this!"
      ],
      explanation: [
        "We need: ? \u00d7 ? = 49. \ud83d\udccf",
        "7 \u00d7 7 = 49. It works!",
        "The answer is <span class='math'>7 m</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "A square has sides of <span class='math'>5 inches</span>. What is its area?",
      choices: ["10 in²", "20 in²", "25 in²", "50 in²"],
      answer: "25 in²",
      hints: [
        "Multiply the side by itself. \ud83d\udccf",
        "5 \u00d7 5 = 25.",
        "The area is 25 square inches!"
      ],
      explanation: [
        "Side \u00d7 side = 5 \u00d7 5 = 25. \ud83d\udccf",
        "We say \u201csquare inches\u201d for area.",
        "The area is <span class='math'>25 in\u00b2</span>. \u2b50"
      ]
    }
  ],

  // Topic 4: Area vs Perimeter
  [
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangle has length <span class='math'>6</span> and width <span class='math'>4</span>. Which is larger: its area or its perimeter?",
      choices: ["Area (24) is larger", "Perimeter (20) is larger", "They are equal", "Cannot compare"],
      answer: "Area (24) is larger",
      hints: [
        "Area = 6 \u00d7 4 = 24. \ud83d\udccf",
        "Perimeter = 6 + 4 + 6 + 4 = 20. \ud83d\udeb6",
        "24 is bigger than 20!"
      ],
      explanation: [
        "Area = 6 \u00d7 4 = 24 square units. \ud83d\udccf",
        "Perimeter = 6 + 4 + 6 + 4 = 20 units. \ud83d\udeb6",
        "24 is more than 20. <span class='math'>Area (24) is larger</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two rectangles both have area <span class='math'>12 cm²</span>. One is 3×4 and the other is 2×6. Do they have the same perimeter?",
      choices: ["Yes, both 14 cm", "No, 14 cm and 16 cm", "Yes, both 16 cm", "No, 12 cm and 16 cm"],
      answer: "No, 14 cm and 16 cm",
      hints: [
        "3\u00d74: walk around = 3+4+3+4 = 14. \ud83d\udeb6",
        "2\u00d76: walk around = 2+6+2+6 = 16. \ud83d\udeb6",
        "Same inside space, different edges!"
      ],
      explanation: [
        "3\u00d74 perimeter = 14. 2\u00d76 perimeter = 16. \ud83d\udccf",
        "Same area but different perimeters!",
        "The answer is <span class='math'>No, 14 cm and 16 cm</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "If you want to know how much carpet to buy for a room, do you need the area or perimeter?",
      choices: ["Area", "Perimeter", "Both", "Neither"],
      answer: "Area",
      hints: [
        "Carpet covers the whole floor. \ud83e\uddf9",
        "The floor is the space inside.",
        "Inside space = area!"
      ],
      explanation: [
        "Carpet fills the inside of the room. \ud83e\uddf9",
        "Perimeter is just the edges around.",
        "The answer is <span class='math'>Area</span>. \u2705"
      ]
    }
  ],

  // Topic 5: Area of Triangles
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A triangle has base <span class='math'>10 cm</span> and height <span class='math'>8 cm</span>. What is its area?",
      choices: [],
      answer: "40",
      hints: [
        "A triangle is half a rectangle! \u25b3",
        "First do 10 \u00d7 8 = 80.",
        "Then take half: 80 \u00f7 2 = 40!"
      ],
      explanation: [
        "A triangle is half a rectangle. \u25b3",
        "10 \u00d7 8 = 80, then half is 40.",
        "The area is <span class='math'>40</span> cm\u00b2. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A triangle has base <span class='math'>6 m</span> and height <span class='math'>4 m</span>. What is its area?",
      choices: ["10 m²", "12 m²", "20 m²", "24 m²"],
      answer: "12 m²",
      hints: [
        "First make a rectangle: 6 \u00d7 4 = 24. \u25b3",
        "A triangle is half of that!",
        "24 \u00f7 2 = 12. You got this!"
      ],
      explanation: [
        "6 \u00d7 4 = 24. Half of 24 = 12. \u25b3",
        "A triangle = half the rectangle.",
        "The area is <span class='math'>12 m\u00b2</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A triangle has area <span class='math'>30 cm²</span> and base <span class='math'>12 cm</span>. What is its height?",
      choices: ["2.5 cm", "4 cm", "5 cm", "6 cm"],
      answer: "5 cm",
      hints: [
        "The triangle is half a rectangle. \u25b3",
        "So the full rectangle = 30 \u00d7 2 = 60.",
        "60 \u00f7 12 = 5. The height is 5!"
      ],
      explanation: [
        "Double the area: 30 \u00d7 2 = 60. \u25b3",
        "60 \u00f7 12 = 5.",
        "The height is <span class='math'>5 cm</span>. \u2b50"
      ]
    }
  ],

  // Topic 6: Area of Parallelograms
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A parallelogram has base <span class='math'>9 cm</span> and height <span class='math'>5 cm</span>. What is its area?",
      choices: [],
      answer: "45",
      hints: [
        "A parallelogram is like a tilted rectangle! \u25b1",
        "Just multiply base \u00d7 height.",
        "9 \u00d7 5 = 45. Nice work!"
      ],
      explanation: [
        "Base \u00d7 height = 9 \u00d7 5. \u25b1",
        "9 \u00d7 5 = 45.",
        "The area is <span class='math'>45</span> cm\u00b2. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A parallelogram has base <span class='math'>12 m</span>, a slanted side of <span class='math'>8 m</span>, and height <span class='math'>6 m</span>. What is its area?",
      choices: ["48 m²", "72 m²", "96 m²", "20 m²"],
      answer: "72 m²",
      hints: [
        "Use the straight-up height, not the slant! \u25b1",
        "Base \u00d7 height = 12 \u00d7 6.",
        "12 \u00d7 6 = 72. Great job!"
      ],
      explanation: [
        "Use the height that goes straight up. \u25b1",
        "12 \u00d7 6 = 72.",
        "The area is <span class='math'>72 m\u00b2</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A parallelogram has area <span class='math'>40 cm²</span> and height <span class='math'>8 cm</span>. What is its base?",
      choices: ["4 cm", "5 cm", "6 cm", "8 cm"],
      answer: "5 cm",
      hints: [
        "Area = base \u00d7 height. \u25b1",
        "So base = area \u00f7 height.",
        "40 \u00f7 8 = 5. You got it!"
      ],
      explanation: [
        "Base = 40 \u00f7 8. \u25b1",
        "40 \u00f7 8 = 5.",
        "The base is <span class='math'>5 cm</span>. \u2b50"
      ]
    }
  ],

  // Topic 7: Composite Shapes
  [
    {
      type: "mc",
      difficulty: 2,
      question: "An L-shape is made of two rectangles: one is <span class='math'>4×3</span> and the other is <span class='math'>2×5</span>. What is the total area?",
      choices: ["19", "22", "24", "27"],
      answer: "22",
      hints: [
        "Break the L into two rectangles! \ud83e\udde9",
        "First: 4 \u00d7 3 = 12. Second: 2 \u00d7 5 = 10.",
        "Now add: 12 + 10 = 22!"
      ],
      explanation: [
        "Piece 1: 4 \u00d7 3 = 12. \ud83e\udde9",
        "Piece 2: 2 \u00d7 5 = 10.",
        "Total area = 12 + 10 = <span class='math'>22</span> square units. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A shape is a large rectangle <span class='math'>10×8</span> with a small rectangle <span class='math'>3×2</span> cut out. What is the remaining area?",
      choices: [],
      answer: "74",
      hints: [
        "Find the big rectangle\u2019s area first. \u2702\ufe0f",
        "Big one: 10 \u00d7 8 = 80. Cut out: 3 \u00d7 2 = 6.",
        "Take away: 80 \u2212 6 = 74!"
      ],
      explanation: [
        "Big rectangle: 10 \u00d7 8 = 80. \u2702\ufe0f",
        "Cut out: 3 \u00d7 2 = 6. Take it away!",
        "What\u2019s left: 80 \u2212 6 = <span class='math'>74</span> square units. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A T-shape is made of a <span class='math'>6×2</span> rectangle on top and a <span class='math'>2×4</span> rectangle below. What is the total area?",
      choices: ["16", "18", "20", "24"],
      answer: "20",
      hints: [
        "Break the T into two rectangles! \ud83e\udde9",
        "Top: 6 \u00d7 2 = 12. Bottom: 2 \u00d7 4 = 8.",
        "12 + 8 = 20. Awesome!"
      ],
      explanation: [
        "Top piece: 6 \u00d7 2 = 12. \ud83e\udde9",
        "Bottom piece: 2 \u00d7 4 = 8.",
        "Total = 12 + 8 = <span class='math'>20</span> square units. \u2b50"
      ]
    }
  ],

  // Topic 8: Missing Dimensions
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A rectangle has area <span class='math'>42 cm²</span> and length <span class='math'>7 cm</span>. What is the width?",
      choices: [],
      answer: "6",
      hints: [
        "Area = long side \u00d7 short side. \ud83d\udccf",
        "So divide: 42 \u00f7 7 = ?",
        "42 \u00f7 7 = 6. Nice!"
      ],
      explanation: [
        "We know the area and one side. \ud83d\udccf",
        "42 \u00f7 7 = 6.",
        "The width is <span class='math'>6</span> cm. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A square has area <span class='math'>64 m²</span>. What is its perimeter?",
      choices: ["16 m", "24 m", "32 m", "64 m"],
      answer: "32 m",
      hints: [
        "What times itself = 64? It\u2019s 8! \ud83d\udccf",
        "So each side = 8.",
        "Walk all 4 sides: 4 \u00d7 8 = 32!"
      ],
      explanation: [
        "8 \u00d7 8 = 64, so each side is 8. \ud83d\udccf",
        "Perimeter = 4 \u00d7 8 = 32.",
        "The perimeter is <span class='math'>32 m</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangle has perimeter <span class='math'>24 cm</span> and width <span class='math'>4 cm</span>. What is its area?",
      choices: ["20 cm²", "32 cm²", "48 cm²", "96 cm²"],
      answer: "32 cm²",
      hints: [
        "Two short sides = 4 + 4 = 8. \ud83d\udccf",
        "Left over: 24 \u2212 8 = 16 for 2 long sides.",
        "Long side = 16 \u00f7 2 = 8. Area = 8 \u00d7 4 = 32!"
      ],
      explanation: [
        "Two widths = 8. Left: 24 \u2212 8 = 16. \ud83d\udccf",
        "Length = 16 \u00f7 2 = 8. Area = 8 \u00d7 4 = 32.",
        "The area is <span class='math'>32 cm\u00b2</span>. \u2b50"
      ]
    }
  ],

  // Topic 9: Area & Perimeter Word Problems
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A garden is <span class='math'>15 m</span> long and <span class='math'>8 m</span> wide. How many square meters of soil do you need to cover it?",
      choices: [],
      answer: "120",
      hints: [
        "Soil covers the whole garden floor. \ud83c\udf31",
        "That means we need the area!",
        "15 \u00d7 8 = 120. You got this!"
      ],
      explanation: [
        "Soil fills the inside = area. \ud83c\udf31",
        "15 \u00d7 8 = 120.",
        "You need <span class='math'>120</span> square meters of soil. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A swimming pool is <span class='math'>25 m</span> long and <span class='math'>10 m</span> wide. A safety rope goes around the edge. How long is the rope?",
      choices: ["35 m", "50 m", "70 m", "250 m"],
      answer: "70 m",
      hints: [
        "The rope goes all the way around! \ud83d\udeb6",
        "Two long sides: 25 + 25 = 50.",
        "Two short sides: 10 + 10 = 20. Total: 70!"
      ],
      explanation: [
        "Around the edge = perimeter. \ud83d\udeb6",
        "25 + 10 + 25 + 10 = 70.",
        "The answer is <span class='math'>70 m</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A classroom floor is <span class='math'>9 m</span> by <span class='math'>7 m</span>. Each square meter of carpet costs <span class='math'>$5</span>. What is the total cost?",
      choices: ["$160", "$250", "$315", "$360"],
      answer: "$315",
      hints: [
        "First find the floor area: 9 \u00d7 7. \ud83e\uddf9",
        "9 \u00d7 7 = 63 square meters.",
        "63 \u00d7 $5 = $315. Great work!"
      ],
      explanation: [
        "Floor area = 9 \u00d7 7 = 63. \ud83e\uddf9",
        "63 squares \u00d7 $5 each = $315.",
        "The total cost is <span class='math'>$315</span>. \u2b50"
      ]
    }
  ]
];

// ============================================================================
// WORLD 10 — Angle Academy
// ============================================================================
EXTRA_QUESTIONS[10] = [

  // Topic 0: Types of Angles
  [
    {
      type: "mc",
      difficulty: 1,
      question: "An angle that measures exactly <span class='math'>90°</span> is called:",
      choices: ["Acute", "Right", "Obtuse", "Straight"],
      answer: "Right",
      hints: [
        "Look at the corner of a book. \ud83d\udcd6",
        "That perfect square corner = 90\u00b0.",
        "We call it a right angle!"
      ],
      explanation: [
        "A right angle is exactly 90\u00b0. \ud83d\udcd6",
        "It looks like the letter L.",
        "The answer is <span class='math'>Right</span>. \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "An angle of <span class='math'>45°</span> is classified as:",
      choices: ["Acute", "Right", "Obtuse", "Straight"],
      answer: "Acute",
      hints: [
        "Is 45 less than 90? \ud83e\udd14",
        "Yes! 45 is smaller than 90.",
        "Small, pointy angles are acute!"
      ],
      explanation: [
        "45\u00b0 is less than 90\u00b0. \ud83d\udcd0",
        "Small pointy angles = acute.",
        "The answer is <span class='math'>Acute</span>. \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "An angle of <span class='math'>135°</span> is classified as:",
      choices: ["Acute", "Right", "Obtuse", "Straight"],
      answer: "Obtuse",
      hints: [
        "135 is bigger than 90. \ud83d\udcd0",
        "But it\u2019s less than 180.",
        "Wide angles like this are obtuse!"
      ],
      explanation: [
        "135\u00b0 is between 90\u00b0 and 180\u00b0. \ud83d\udcd0",
        "Wide, open angles = obtuse.",
        "The answer is <span class='math'>Obtuse</span>. \u2705"
      ]
    }
  ],

  // Topic 1: Measuring Angles
  [
    {
      type: "mc",
      difficulty: 1,
      question: "What tool do we use to measure angles?",
      choices: ["Ruler", "Protractor", "Compass", "Calculator"],
      answer: "Protractor",
      hints: [
        "A ruler measures how long things are. \ud83d\udccf",
        "For angles, we need a half-circle tool.",
        "It\u2019s called a protractor!"
      ],
      explanation: [
        "A protractor measures angles. \ud83d\udcd0",
        "It\u2019s shaped like a half circle.",
        "The answer is <span class='math'>Protractor</span>. \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A protractor shows one ray at <span class='math'>0°</span> and the other at <span class='math'>65°</span>. What is the angle?",
      choices: ["25°", "55°", "65°", "115°"],
      answer: "65°",
      hints: [
        "Start at 0 and count up. \ud83d\udcd0",
        "The other line is at 65.",
        "65 \u2212 0 = 65\u00b0. That\u2019s the angle!"
      ],
      explanation: [
        "65 \u2212 0 = 65. \ud83d\udcd0",
        "Just read the number on the protractor!",
        "The angle is <span class='math'>65\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "An angle measures between <span class='math'>90°</span> and <span class='math'>180°</span>. What type is it?",
      choices: ["Acute", "Right", "Obtuse", "Reflex"],
      answer: "Obtuse",
      hints: [
        "Less than 90 = small and pointy. \ud83d\udcd0",
        "Exactly 90 = a square corner.",
        "Between 90 and 180 = wide and open!"
      ],
      explanation: [
        "Between 90\u00b0 and 180\u00b0 = obtuse. \ud83d\udcd0",
        "Obtuse angles are wide and open.",
        "The answer is <span class='math'>Obtuse</span>. \u2705"
      ]
    }
  ],

  // Topic 2: Complementary Angles
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "One angle is <span class='math'>28°</span>. What is its complement?",
      choices: [],
      answer: "62",
      hints: [
        "Two angles that make 90\u00b0 are friends! \ud83e\udd1d",
        "90 \u2212 28 = ?",
        "90 \u2212 28 = 62. Nice!"
      ],
      explanation: [
        "These two angles add up to 90\u00b0. \ud83e\udd1d",
        "90 \u2212 28 = 62.",
        "The other angle is <span class='math'>62\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two angles are complementary. One is <span class='math'>45°</span>. What is the other?",
      choices: ["35°", "45°", "55°", "135°"],
      answer: "45°",
      hints: [
        "They must add up to 90\u00b0. \ud83e\udd1d",
        "90 \u2212 45 = ?",
        "90 \u2212 45 = 45. They\u2019re the same!"
      ],
      explanation: [
        "90 \u2212 45 = 45. \ud83e\udd1d",
        "Both angles are 45\u00b0. Twins!",
        "The other angle is <span class='math'>45\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Can two obtuse angles be complementary?",
      choices: ["Yes", "No", "Sometimes", "Only if equal"],
      answer: "No",
      hints: [
        "Obtuse angles are bigger than 90\u00b0. \ud83d\udcd0",
        "Two big angles can\u2019t fit in 90\u00b0.",
        "Even one is already too big!"
      ],
      explanation: [
        "They need to add up to 90\u00b0. \ud83d\udcd0",
        "One obtuse angle is already over 90\u00b0!",
        "So the answer is <span class='math'>No</span>. \u2705"
      ]
    }
  ],

  // Topic 3: Supplementary Angles
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "One angle is <span class='math'>115°</span>. What is its supplement?",
      choices: [],
      answer: "65",
      hints: [
        "These two make a straight line! \u2194\ufe0f",
        "A straight line = 180\u00b0.",
        "180 \u2212 115 = 65. You got it!"
      ],
      explanation: [
        "A straight line = 180\u00b0. \u2194\ufe0f",
        "180 \u2212 115 = 65.",
        "The other angle is <span class='math'>65\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two supplementary angles are equal. What does each measure?",
      choices: ["45°", "60°", "90°", "180°"],
      answer: "90°",
      hints: [
        "They add up to 180\u00b0. \u2194\ufe0f",
        "Split 180 into two equal parts.",
        "180 \u00f7 2 = 90. Each is 90\u00b0!"
      ],
      explanation: [
        "180 \u00f7 2 = 90. \u2194\ufe0f",
        "Each one is a right angle!",
        "Each angle measures <span class='math'>90\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "An angle and its supplement are <span class='math'>3x</span> and <span class='math'>x</span>. What is <span class='math'>x</span>?",
      choices: ["30°", "45°", "60°", "90°"],
      answer: "45°",
      hints: [
        "They add up to 180\u00b0. \u2194\ufe0f",
        "3 groups + 1 group = 4 groups = 180.",
        "One group = 180 \u00f7 4 = 45!"
      ],
      explanation: [
        "3x + x = 4x = 180\u00b0. \u2194\ufe0f",
        "x = 180 \u00f7 4 = 45.",
        "x = <span class='math'>45\u00b0</span>. \u2b50"
      ]
    }
  ],

  // Topic 4: Triangle Angle Sum
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "A triangle has angles of <span class='math'>55°</span> and <span class='math'>80°</span>. What is the third angle?",
      choices: [],
      answer: "45",
      hints: [
        "A triangle\u2019s angles always add to 180\u00b0. \u25b3",
        "55 + 80 = 135.",
        "180 \u2212 135 = 45. You got this!"
      ],
      explanation: [
        "All three angles = 180\u00b0. \u25b3",
        "55 + 80 = 135. So 180 \u2212 135 = 45.",
        "The third angle is <span class='math'>45\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "An equilateral triangle has all angles equal. What does each angle measure?",
      choices: ["45°", "60°", "90°", "120°"],
      answer: "60°",
      hints: [
        "All 3 angles are the same. \u25b3",
        "They all add up to 180\u00b0.",
        "180 \u00f7 3 = 60. Each one is 60\u00b0!"
      ],
      explanation: [
        "3 equal angles adding to 180\u00b0. \u25b3",
        "180 \u00f7 3 = 60\u00b0 each.",
        "Each angle is <span class='math'>60\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Can a triangle have two right angles?",
      choices: ["Yes", "No", "Only if it's equilateral", "Only if it's isosceles"],
      answer: "No",
      hints: [
        "A right angle = 90\u00b0. \u25b3",
        "Two right angles = 90 + 90 = 180.",
        "That uses up all 180\u00b0. No room left!"
      ],
      explanation: [
        "90 + 90 = 180 already! \u25b3",
        "The third angle would be 0\u00b0. No way!",
        "The answer is <span class='math'>No</span>. \u2705"
      ]
    }
  ],

  // Topic 5: Vertical Angles
  [
    {
      type: "mc",
      difficulty: 2,
      question: "Two lines cross. One angle is <span class='math'>70°</span>. What is the vertical angle across from it?",
      choices: ["20°", "70°", "110°", "140°"],
      answer: "70°",
      hints: [
        "When two lines cross, they make an X. \u2716\ufe0f",
        "Angles across from each other match!",
        "So the other side is also 70\u00b0!"
      ],
      explanation: [
        "Crossing lines make matching angles. \u2716\ufe0f",
        "The angle across = same size!",
        "The vertical angle is <span class='math'>70\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Two lines cross. One angle is <span class='math'>130°</span>. What is the angle next to it (adjacent)?",
      choices: [],
      answer: "50",
      hints: [
        "Side-by-side angles make a straight line. \u2194\ufe0f",
        "A straight line = 180\u00b0.",
        "180 \u2212 130 = 50!"
      ],
      explanation: [
        "Next-door angles add to 180\u00b0. \u2194\ufe0f",
        "180 \u2212 130 = 50.",
        "The angle next to it is <span class='math'>50\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two lines intersect forming angles of 40°, 140°, 40°, and 140°. How many pairs of vertical angles are there?",
      choices: ["1", "2", "3", "4"],
      answer: "2",
      hints: [
        "Vertical angles sit across from each other. \u2716\ufe0f",
        "40\u00b0 and 40\u00b0 are one matching pair.",
        "140\u00b0 and 140\u00b0 are another. That\u2019s 2!"
      ],
      explanation: [
        "Pair 1: the two 40\u00b0 angles. \u2716\ufe0f",
        "Pair 2: the two 140\u00b0 angles.",
        "There are <span class='math'>2</span> pairs. \u2b50"
      ]
    }
  ],

  // Topic 6: Quadrilateral Angles
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Three angles of a quadrilateral are <span class='math'>80°, 100°,</span> and <span class='math'>90°</span>. What is the fourth angle?",
      choices: [],
      answer: "90",
      hints: [
        "A 4-sided shape\u2019s angles add to 360\u00b0. \u25a1",
        "80 + 100 + 90 = 270.",
        "360 \u2212 270 = 90. You got it!"
      ],
      explanation: [
        "All 4 angles = 360\u00b0. \u25a1",
        "80 + 100 + 90 = 270. So 360 \u2212 270 = 90.",
        "The fourth angle is <span class='math'>90\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A parallelogram has one angle of <span class='math'>60°</span>. What are the other three angles?",
      choices: ["60°, 60°, 60°", "120°, 60°, 120°", "60°, 120°, 120°", "90°, 90°, 120°"],
      answer: "120°, 60°, 120°",
      hints: [
        "Across angles match in this shape! \u25b1",
        "Next-door angles add to 180\u00b0.",
        "180 \u2212 60 = 120. So: 120, 60, 120!"
      ],
      explanation: [
        "Across from 60\u00b0 is another 60\u00b0. \u25b1",
        "Next to 60\u00b0 is 180 \u2212 60 = 120\u00b0.",
        "The others are <span class='math'>120\u00b0, 60\u00b0, 120\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is the sum of angles in any quadrilateral?",
      choices: ["180°", "270°", "360°", "540°"],
      answer: "360°",
      hints: [
        "A 4-sided shape = two triangles. \u25a1",
        "Each triangle = 180\u00b0.",
        "Two triangles: 180 + 180 = 360\u00b0!"
      ],
      explanation: [
        "Split it into 2 triangles. \u25a1",
        "2 \u00d7 180 = 360.",
        "The sum is <span class='math'>360\u00b0</span>. \u2705"
      ]
    }
  ],

  // Topic 7: Regular Polygon Angles
  [
    {
      type: "mc",
      difficulty: 2,
      question: "What is each interior angle of a regular <b>hexagon</b>?",
      choices: ["90°", "108°", "120°", "135°"],
      answer: "120°",
      hints: [
        "A hexagon has 6 sides. \u2b21",
        "It holds 4 triangles inside (4 \u00d7 180 = 720).",
        "720 \u00f7 6 corners = 120\u00b0 each!"
      ],
      explanation: [
        "6 sides, 4 triangles inside. \u2b21",
        "4 \u00d7 180 = 720. Then 720 \u00f7 6 = 120.",
        "Each angle is <span class='math'>120\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What is the sum of all interior angles of a <b>pentagon</b> (5 sides)?",
      choices: [],
      answer: "540",
      hints: [
        "A pentagon has 5 sides. \u2b1f",
        "It holds 3 triangles inside.",
        "3 \u00d7 180 = 540\u00b0!"
      ],
      explanation: [
        "5 sides, 3 triangles inside. \u2b1f",
        "3 \u00d7 180 = 540.",
        "The sum is <span class='math'>540\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Each angle of a regular polygon is <span class='math'>90°</span>. What shape is it?",
      choices: ["Triangle", "Square", "Pentagon", "Hexagon"],
      answer: "Square",
      hints: [
        "What shape has 90\u00b0 at every corner? \ud83e\udd14",
        "Think of a box or a window!",
        "It\u2019s a square! All corners are 90\u00b0."
      ],
      explanation: [
        "Every corner is 90\u00b0 = a square corner. \u25a1",
        "A square has 4 sides, all corners 90\u00b0.",
        "It\u2019s a <span class='math'>Square</span>. \u2705"
      ]
    }
  ],

  // Topic 8: Finding Missing Angles
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "Two angles on a straight line are <span class='math'>72°</span> and <span class='math'>x°</span>. Find <span class='math'>x</span>.",
      choices: [],
      answer: "108",
      hints: [
        "A straight line = 180\u00b0. \u2194\ufe0f",
        "72 + x = 180.",
        "x = 180 \u2212 72 = 108!"
      ],
      explanation: [
        "Straight line = 180\u00b0. \u2194\ufe0f",
        "180 \u2212 72 = 108.",
        "x = <span class='math'>108\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Three angles meet at a point: <span class='math'>120°, 150°,</span> and <span class='math'>x°</span>. Find <span class='math'>x</span>.",
      choices: ["30°", "60°", "90°", "120°"],
      answer: "90°",
      hints: [
        "All the way around a point = 360\u00b0. \u23fa",
        "120 + 150 = 270.",
        "360 \u2212 270 = 90. That\u2019s x!"
      ],
      explanation: [
        "Around a point = 360\u00b0. \u23fa",
        "120 + 150 = 270. So x = 360 \u2212 270 = 90.",
        "x = <span class='math'>90\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A right triangle has one angle of <span class='math'>90°</span> and another of <span class='math'>37°</span>. What is the third angle?",
      choices: [],
      answer: "53",
      hints: [
        "Triangle angles add to 180\u00b0. \u25b3",
        "90 + 37 = 127.",
        "180 \u2212 127 = 53!"
      ],
      explanation: [
        "All three = 180\u00b0. \u25b3",
        "90 + 37 = 127. So 180 \u2212 127 = 53.",
        "The third angle is <span class='math'>53\u00b0</span>. \u2b50"
      ]
    }
  ],

  // Topic 9: Angle Word Problems
  [
    {
      type: "mc",
      difficulty: 2,
      question: "A pizza is cut into <span class='math'>6</span> equal slices. What angle does each slice make at the center?",
      choices: ["30°", "45°", "60°", "90°"],
      answer: "60°",
      hints: [
        "A whole pizza = a full circle. \ud83c\udf55",
        "A full circle = 360\u00b0.",
        "360 \u00f7 6 slices = 60\u00b0 each!"
      ],
      explanation: [
        "Full circle = 360\u00b0. \ud83c\udf55",
        "360 \u00f7 6 = 60\u00b0 per slice.",
        "Each slice is <span class='math'>60\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "The hour and minute hands of a clock form a <span class='math'>90°</span> angle at 3:00. What angle do they form at <span class='math'>6:00</span>?",
      choices: [],
      answer: "180",
      hints: [
        "At 6:00, one hand points up. \ud83d\udd5b",
        "The other hand points down.",
        "They make a straight line = 180\u00b0!"
      ],
      explanation: [
        "Up and down = a straight line. \ud83d\udd5b",
        "A straight line = 180\u00b0.",
        "The angle is <span class='math'>180\u00b0</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A ramp makes a <span class='math'>15°</span> angle with the ground. Is this angle acute, right, or obtuse?",
      choices: ["Acute", "Right", "Obtuse", "Straight"],
      answer: "Acute",
      hints: [
        "15\u00b0 is less than 90\u00b0. \ud83d\udcd0",
        "Small angles are acute.",
        "A ramp is a gentle slope. Small angle!"
      ],
      explanation: [
        "15\u00b0 < 90\u00b0 = acute. \ud83d\udcd0",
        "It\u2019s a small, pointy angle.",
        "The angle is <span class='math'>Acute</span>. \u2705"
      ]
    }
  ]
];

// ============================================================================
// WORLD 11 — Factor Fortress
// ============================================================================
EXTRA_QUESTIONS[11] = [

  // Topic 0: Finding Factors
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these is a factor of <span class='math'>18</span>?",
      choices: ["4", "5", "6", "7"],
      answer: "6",
      hints: [
        "A factor splits a number evenly. \u2702\ufe0f",
        "Does 18 \u00f7 6 have leftovers?",
        "18 \u00f7 6 = 3. No leftovers! It works!"
      ],
      explanation: [
        "18 \u00f7 6 = 3 with nothing left over. \u2702\ufe0f",
        "So 6 is a factor of 18!",
        "The answer is <span class='math'>6</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How many factors does <span class='math'>24</span> have?",
      choices: ["4", "6", "8", "10"],
      answer: "8",
      hints: [
        "Find all numbers that divide 24 evenly. \u2702\ufe0f",
        "1, 2, 3, 4, 6, 8, 12, 24 all work!",
        "Count them up: that\u2019s 8!"
      ],
      explanation: [
        "Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. \u2702\ufe0f",
        "Count them: 8 total!",
        "24 has <span class='math'>8</span> factors. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "List all factors of <span class='math'>15</span>. How many are there?",
      choices: [],
      answer: "4",
      hints: [
        "What divides 15 with no leftovers? \u2702\ufe0f",
        "1 \u00d7 15 = 15. And 3 \u00d7 5 = 15.",
        "Factors: 1, 3, 5, 15. That\u2019s 4!"
      ],
      explanation: [
        "1, 3, 5, and 15 divide evenly. \u2702\ufe0f",
        "No other numbers work!",
        "There are <span class='math'>4</span> factors. \u2b50"
      ]
    }
  ],

  // Topic 1: Prime Numbers
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these is a <b>prime</b> number?",
      choices: ["1", "4", "9", "11"],
      answer: "11",
      hints: [
        "A prime can only be split by 1 and itself. \u2b50",
        "4 = 2\u00d72. 9 = 3\u00d73. Those aren\u2019t prime.",
        "11 can only be split by 1 and 11!"
      ],
      explanation: [
        "11 only divides by 1 and 11. \u2b50",
        "That makes it prime \u2014 super special!",
        "The answer is <span class='math'>11</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Is <span class='math'>27</span> prime or composite?",
      choices: ["Prime", "Composite", "Neither", "Cannot tell"],
      answer: "Composite",
      hints: [
        "Can anything besides 1 and 27 divide it? \ud83e\udd14",
        "Try 3: 27 \u00f7 3 = 9. Yes!",
        "It has extra factors, so it\u2019s composite!"
      ],
      explanation: [
        "27 \u00f7 3 = 9. So 3 is a factor! \ud83e\udd14",
        "More than 2 factors = composite.",
        "27 is <span class='math'>Composite</span>. \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is the only <b>even</b> prime number?",
      choices: ["1", "2", "4", "6"],
      answer: "2",
      hints: [
        "Even numbers can be split by 2. \u2b50",
        "So most even numbers aren\u2019t prime.",
        "But 2 only has 1 and 2. It\u2019s special!"
      ],
      explanation: [
        "2 is the only even prime! \u2b50",
        "All other even numbers divide by 2.",
        "The only even prime is <span class='math'>2</span>. \u2b50"
      ]
    }
  ],

  // Topic 2: Composite Numbers
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these is <b>composite</b>?",
      choices: ["3", "7", "12", "13"],
      answer: "12",
      hints: [
        "Composite = can be split many ways. \ud83e\udde9",
        "3, 7, and 13 only split by 1 and themselves.",
        "12 splits by 1, 2, 3, 4, 6, and 12!"
      ],
      explanation: [
        "12 = 2 \u00d7 6 = 3 \u00d7 4. Many ways! \ud83e\udde9",
        "3, 7, and 13 are all prime.",
        "The composite number is <span class='math'>12</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How many composite numbers are between <span class='math'>1</span> and <span class='math'>10</span>?",
      choices: ["3", "4", "5", "6"],
      answer: "4",
      hints: [
        "Primes from 2-9: 2, 3, 5, 7. \u2b50",
        "The rest are composite: 4, 6, 8, 9.",
        "1 is special \u2014 not prime or composite!"
      ],
      explanation: [
        "Composite numbers: 4, 6, 8, 9. \ud83e\udde9",
        "That\u2019s 4 composite numbers!",
        "There are <span class='math'>4</span> composite numbers. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Is <span class='math'>1</span> prime, composite, or neither?",
      choices: ["Prime", "Composite", "Neither", "Both"],
      answer: "Neither",
      hints: [
        "1 can only be split by... 1! \ud83e\udd14",
        "Prime needs exactly 2 factors.",
        "1 has only 1 factor. Not enough!"
      ],
      explanation: [
        "1 only has one factor: itself. \ud83e\udd14",
        "That\u2019s not enough to be prime or composite.",
        "1 is <span class='math'>Neither</span>. \u2705"
      ]
    }
  ],

  // Topic 3: Multiples
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these is a multiple of <span class='math'>7</span>?",
      choices: ["24", "28", "30", "33"],
      answer: "28",
      hints: [
        "Count by 7s: 7, 14, 21, 28... \ud83d\udc3e",
        "Is 28 in the list? Yes!",
        "7 \u00d7 4 = 28. It\u2019s in the 7s team!"
      ],
      explanation: [
        "7 \u00d7 4 = 28. \ud83d\udc3e",
        "28 is in the 7 times table!",
        "The answer is <span class='math'>28</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What is the <b>5th</b> multiple of <span class='math'>6</span>?",
      choices: ["24", "30", "36", "42"],
      answer: "30",
      hints: [
        "Count by 6s: 6, 12, 18, 24, 30... \ud83d\udc3e",
        "1st=6, 2nd=12, 3rd=18, 4th=24, 5th=?",
        "The 5th one is 30!"
      ],
      explanation: [
        "6 \u00d7 5 = 30. \ud83d\udc3e",
        "That\u2019s the 5th time we count by 6!",
        "The answer is <span class='math'>30</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What is the smallest number that is a multiple of both <span class='math'>4</span> and <span class='math'>5</span>?",
      choices: [],
      answer: "20",
      hints: [
        "Count by 4s: 4, 8, 12, 16, 20... \ud83d\udc3e",
        "Count by 5s: 5, 10, 15, 20...",
        "20 is in both lists! First match!"
      ],
      explanation: [
        "4s: 4, 8, 12, 16, 20... \ud83d\udc3e",
        "5s: 5, 10, 15, 20... They meet at 20!",
        "The answer is <span class='math'>20</span>. \u2b50"
      ]
    }
  ],

  // Topic 4: Divisibility Rules
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Is <span class='math'>135</span> divisible by <span class='math'>5</span>?",
      choices: ["Yes", "No", "Only with a remainder", "Cannot tell"],
      answer: "Yes",
      hints: [
        "Look at the last digit! \ud83d\udd0d",
        "If it ends in 0 or 5, it splits by 5.",
        "135 ends in 5. Yes!"
      ],
      explanation: [
        "135 ends in 5. \ud83d\udd0d",
        "Numbers ending in 0 or 5 split by 5!",
        "<span class='math'>Yes</span>, it is divisible. \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Is <span class='math'>246</span> divisible by <span class='math'>3</span>?",
      choices: ["Yes", "No", "Only if also div by 9", "Cannot tell"],
      answer: "Yes",
      hints: [
        "Add the digits: 2 + 4 + 6 = 12. \u2795",
        "Can 12 be split by 3? 12 \u00f7 3 = 4. Yes!",
        "So 246 splits by 3 too!"
      ],
      explanation: [
        "Add digits: 2 + 4 + 6 = 12. \u2795",
        "12 \u00f7 3 = 4. No leftovers!",
        "<span class='math'>Yes</span>, 246 is divisible by 3. \u2705"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Is <span class='math'>738</span> divisible by <span class='math'>9</span>?",
      choices: ["Yes", "No", "Only by 3", "Cannot tell"],
      answer: "Yes",
      hints: [
        "Add the digits: 7 + 3 + 8 = 18. \u2795",
        "Can 18 be split by 9? 18 \u00f7 9 = 2. Yes!",
        "So 738 splits by 9 too!"
      ],
      explanation: [
        "Add digits: 7 + 3 + 8 = 18. \u2795",
        "18 \u00f7 9 = 2. No leftovers!",
        "<span class='math'>Yes</span>, 738 is divisible by 9. \u2705"
      ]
    }
  ],

  // Topic 5: Prime Factorization
  [
    {
      type: "mc",
      difficulty: 2,
      question: "What is the prime factorization of <span class='math'>30</span>?",
      choices: ["2 × 15", "2 × 3 × 5", "5 × 6", "3 × 10"],
      answer: "2 × 3 × 5",
      hints: [
        "Break 30 into smaller pieces! \ud83e\udde9",
        "30 = 2 \u00d7 15. But 15 = 3 \u00d7 5.",
        "All primes: 2 \u00d7 3 \u00d7 5. Done!"
      ],
      explanation: [
        "30 = 2 \u00d7 15 = 2 \u00d7 3 \u00d7 5. \ud83e\udde9",
        "2, 3, and 5 are all prime!",
        "The answer is <span class='math'>2 \u00d7 3 \u00d7 5</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the prime factorization of <span class='math'>48</span>?",
      choices: ["2⁴ × 3", "2³ × 6", "4 × 12", "2² × 12"],
      answer: "2⁴ × 3",
      hints: [
        "Keep splitting by 2! \ud83e\udde9",
        "48 = 2\u00d724 = 2\u00d72\u00d712 = 2\u00d72\u00d72\u00d76 = 2\u00d72\u00d72\u00d72\u00d73.",
        "Four 2s and one 3. That\u2019s 2\u2074 \u00d7 3!"
      ],
      explanation: [
        "48 = 2 \u00d7 2 \u00d7 2 \u00d7 2 \u00d7 3. \ud83e\udde9",
        "That\u2019s four 2s times one 3.",
        "The answer is <span class='math'>2\u2074 \u00d7 3</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "What is the <b>largest</b> prime factor of <span class='math'>42</span>?",
      choices: [],
      answer: "7",
      hints: [
        "Break 42 into prime pieces! \ud83e\udde9",
        "42 = 2 \u00d7 21 = 2 \u00d7 3 \u00d7 7.",
        "The biggest prime piece is 7!"
      ],
      explanation: [
        "42 = 2 \u00d7 3 \u00d7 7. \ud83e\udde9",
        "The prime pieces are 2, 3, and 7.",
        "The largest prime factor is <span class='math'>7</span>. \u2b50"
      ]
    }
  ],

  // Topic 6: Greatest Common Divisor (GCD)
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is the GCD of <span class='math'>16</span> and <span class='math'>24</span>?",
      choices: [],
      answer: "8",
      hints: [
        "What\u2019s the biggest number in both teams? \ud83e\udd1d",
        "16\u2019s factors: 1, 2, 4, 8, 16.",
        "24\u2019s factors: 1, 2, 3, 4, 6, 8, 12, 24. Both have 8!"
      ],
      explanation: [
        "16 and 24 both have: 1, 2, 4, 8. \ud83e\udd1d",
        "The biggest one they share is 8!",
        "The answer is <span class='math'>8</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the GCD of <span class='math'>15</span> and <span class='math'>25</span>?",
      choices: ["3", "5", "15", "25"],
      answer: "5",
      hints: [
        "What do 15 and 25 both split by? \ud83e\udd1d",
        "15\u2019s factors: 1, 3, 5, 15.",
        "25\u2019s factors: 1, 5, 25. Both have 5!"
      ],
      explanation: [
        "They both share 1 and 5. \ud83e\udd1d",
        "5 is the biggest they share!",
        "The answer is <span class='math'>5</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the GCD of <span class='math'>9</span> and <span class='math'>12</span>?",
      choices: ["1", "2", "3", "6"],
      answer: "3",
      hints: [
        "What do 9 and 12 both split by? \ud83e\udd1d",
        "9\u2019s factors: 1, 3, 9.",
        "12\u2019s factors: 1, 2, 3, 4, 6, 12. Both have 3!"
      ],
      explanation: [
        "9 and 12 both share 1 and 3. \ud83e\udd1d",
        "3 is the biggest they share!",
        "The answer is <span class='math'>3</span>. \u2b50"
      ]
    }
  ],

  // Topic 7: Least Common Multiple (LCM)
  [
    {
      type: "numeric",
      difficulty: 2,
      question: "What is the LCM of <span class='math'>6</span> and <span class='math'>8</span>?",
      choices: [],
      answer: "24",
      hints: [
        "Count by 6s: 6, 12, 18, 24... \ud83d\udc3e",
        "Count by 8s: 8, 16, 24...",
        "They first meet at 24!"
      ],
      explanation: [
        "6s: 6, 12, 18, 24... \ud83d\udc3e",
        "8s: 8, 16, 24... They match at 24!",
        "The answer is <span class='math'>24</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the LCM of <span class='math'>3</span> and <span class='math'>5</span>?",
      choices: ["8", "10", "15", "30"],
      answer: "15",
      hints: [
        "3 and 5 share no common factors. \ud83d\udc3e",
        "So just multiply them!",
        "3 \u00d7 5 = 15!"
      ],
      explanation: [
        "3s: 3, 6, 9, 12, 15... \ud83d\udc3e",
        "5s: 5, 10, 15... They meet at 15!",
        "The answer is <span class='math'>15</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the LCM of <span class='math'>4</span> and <span class='math'>10</span>?",
      choices: ["10", "14", "20", "40"],
      answer: "20",
      hints: [
        "Count by 4s: 4, 8, 12, 16, 20... \ud83d\udc3e",
        "Count by 10s: 10, 20...",
        "First match: 20!"
      ],
      explanation: [
        "4s: 4, 8, 12, 16, 20... \ud83d\udc3e",
        "10s: 10, 20... They meet at 20!",
        "The answer is <span class='math'>20</span>. \u2b50"
      ]
    }
  ],

  // Topic 8: Factor Pairs
  [
    {
      type: "mc",
      difficulty: 1,
      question: "Which is a factor pair of <span class='math'>20</span>?",
      choices: ["(3, 7)", "(4, 5)", "(6, 4)", "(2, 8)"],
      answer: "(4, 5)",
      hints: [
        "A factor pair multiplies to the number. \u2702\ufe0f",
        "Does 4 \u00d7 5 = 20? Yes!",
        "The others don\u2019t make 20."
      ],
      explanation: [
        "4 \u00d7 5 = 20. They\u2019re a perfect pair! \u2702\ufe0f",
        "3\u00d77=21, 6\u00d74=24, 2\u00d78=16. Nope!",
        "The answer is <span class='math'>(4, 5)</span>. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How many factor pairs does <span class='math'>36</span> have?",
      choices: ["4", "5", "6", "9"],
      answer: "5",
      hints: [
        "Find all pairs that multiply to 36. \u2702\ufe0f",
        "1\u00d736, 2\u00d718, 3\u00d712, 4\u00d79, 6\u00d76.",
        "That\u2019s 5 pairs!"
      ],
      explanation: [
        "Pairs: (1,36), (2,18), (3,12), (4,9), (6,6). \u2702\ufe0f",
        "Count them: 5 total!",
        "36 has <span class='math'>5</span> factor pairs. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the missing number in this factor pair of 56: <span class='math'>(7, ___)</span>",
      choices: [],
      answer: "8",
      hints: [
        "The pair must multiply to 56. \u2702\ufe0f",
        "7 \u00d7 ? = 56.",
        "56 \u00f7 7 = 8. The missing number is 8!"
      ],
      explanation: [
        "7 \u00d7 ? = 56. So ? = 56 \u00f7 7 = 8. \u2702\ufe0f",
        "The pair is (7, 8)!",
        "The missing number is <span class='math'>8</span>. \u2b50"
      ]
    }
  ],

  // Topic 9: Factor & Multiple Word Problems
  [
    {
      type: "mc",
      difficulty: 2,
      question: "A teacher wants to divide <span class='math'>24</span> students into equal groups with no one left over. Which group size will NOT work?",
      choices: ["3", "5", "6", "8"],
      answer: "5",
      hints: [
        "The group size must split 24 evenly. \ud83d\udc65",
        "24 \u00f7 5 = 4 with 4 left over!",
        "5 doesn\u2019t work. Someone gets left out!"
      ],
      explanation: [
        "24 \u00f7 5 = 4 remainder 4. Not even! \ud83d\udc65",
        "5 is not a factor of 24.",
        "The answer is <span class='math'>5</span>. \u2b50"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Bus A comes every <span class='math'>6</span> minutes and Bus B every <span class='math'>10</span> minutes. If both just arrived, in how many minutes will both arrive together again?",
      choices: [],
      answer: "30",
      hints: [
        "When will they both show up together? \ud83d\ude8c",
        "6s: 6, 12, 18, 24, 30...",
        "10s: 10, 20, 30... They meet at 30!"
      ],
      explanation: [
        "Count by 6s and 10s. \ud83d\ude8c",
        "They first match at 30 minutes!",
        "The answer is <span class='math'>30</span> minutes. \u2b50"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "You have <span class='math'>18</span> red beads and <span class='math'>24</span> blue beads. You want to make identical groups using all beads. What is the maximum number of groups?",
      choices: ["3", "4", "6", "8"],
      answer: "6",
      hints: [
        "Each group gets the same beads. \ud83d\udcff",
        "Find the biggest number that splits both 18 and 24.",
        "6 splits both! 18\u00f76=3, 24\u00f76=4."
      ],
      explanation: [
        "The biggest shared factor of 18 and 24 is 6. \ud83d\udcff",
        "6 groups: 3 red and 4 blue in each!",
        "Maximum groups: <span class='math'>6</span>. \ud83c\udfaf"
      ]
    }
  ]
];
