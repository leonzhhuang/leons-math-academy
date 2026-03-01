// ============================================================================
//  Leon's Math Academy — Chapters 10-12: Area & Perimeter, Angles, Factors & Multiples
//  Populates WORLDS[9], WORLDS[10], WORLDS[11]
// ============================================================================

// ── World 9: Area Arena ─────────────────────────────────────────────────────
WORLDS[9].pool = {

  // ── TUTORIAL (5 topics × 3 = 15 questions) ──────────────────────────────
  tutorial: [

    // --- Topic 1: Counting square units (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "A shape on a grid covers <span class='math'>6</span> full squares. What is its area?",
      choices: ["5 square units", "6 square units", "7 square units", "12 square units"],
      answer: "6 square units",
      hints: [
        "Area means how much space inside. \ud83d\udfe9",
        "Count every little square inside!",
        "There are 6 squares. So area = 6! \ud83c\udf1f"
      ],
      explanation: [
        "Area = the space inside a shape. \ud83d\udfe9",
        "Each tiny square = 1 square unit.",
        "6 squares = <span class='math'>6</span> square units!"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "How many square units cover this rectangle?<br><span class='math'>□□□□<br>□□□□</span> (2 rows of 4)",
      choices: ["6", "8", "10", "4"],
      answer: "8",
      hints: [
        "Count each row of squares. \ud83d\udfe9",
        "Row 1 has 4. Row 2 has 4.",
        "4 + 4 = 8! Great job! \ud83c\udf89"
      ],
      explanation: [
        "This shape has 2 rows of 4. \ud83d\udfe9",
        "2 \u00d7 4 = 8.",
        "The area is <span class='math'>8</span> square units!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A shape on grid paper covers <span class='math'>3</span> rows of <span class='math'>5</span> squares each. What is the area in square units?",
      answer: "15",
      hints: [
        "Count rows times squares in each row. \ud83d\udfe9",
        "3 rows \u00d7 5 in each row = ?",
        "3 \u00d7 5 = 15! You got this! \ud83d\udcaa"
      ],
      explanation: [
        "3 rows with 5 squares each. \ud83d\udfe9",
        "3 \u00d7 5 = 15.",
        "The area is <span class='math'>15</span> square units!"
      ]
    },

    // --- Topic 2: Area of rectangles (length × width) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangle is <span class='math'>7</span> cm long and <span class='math'>4</span> cm wide. What is its area?",
      choices: ["11 cm²", "22 cm²", "28 cm²", "32 cm²"],
      answer: "28 cm²",
      hints: [
        "To find area, times the two sides! \ud83d\udfe9",
        "7 \u00d7 4 = ?",
        "7 \u00d7 4 = 28! Nice work! \u2b50"
      ],
      explanation: [
        "Area = long side \u00d7 short side. \ud83d\udfe9",
        "7 \u00d7 4 = 28.",
        "The area is <span class='math'>28</span> cm\u00b2!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Find the area of a rectangle that is <span class='math'>9</span> m long and <span class='math'>6</span> m wide. (Answer in m²)",
      answer: "54",
      hints: [
        "Times the long side by the short side. \ud83d\udfe9",
        "9 \u00d7 6 = ?",
        "9 \u00d7 6 = 54! You\u2019re doing great! \ud83c\udf1f"
      ],
      explanation: [
        "Area = long side \u00d7 short side. \ud83d\udfe9",
        "9 \u00d7 6 = 54.",
        "The area is <span class='math'>54</span> m\u00b2!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A garden is <span class='math'>12</span> feet long and <span class='math'>5</span> feet wide. What is its area?",
      choices: ["34 ft²", "50 ft²", "60 ft²", "17 ft²"],
      answer: "60 ft²",
      hints: [
        "Area = long side \u00d7 short side. \ud83c\udf3b",
        "12 \u00d7 5 = ?",
        "12 \u00d7 5 = 60! Awesome! \ud83c\udf1f"
      ],
      explanation: [
        "Area = long side \u00d7 short side. \ud83c\udf3b",
        "12 \u00d7 5 = 60.",
        "The garden\u2019s area is <span class='math'>60</span> ft\u00b2!"
      ]
    },

    // --- Topic 3: Perimeter of rectangles (2l + 2w) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangle is <span class='math'>8</span> cm long and <span class='math'>3</span> cm wide. What is its perimeter?",
      choices: ["11 cm", "22 cm", "24 cm", "16 cm"],
      answer: "22 cm",
      hints: [
        "Walk all the way around the shape! \ud83d\udeb6",
        "Add all four sides: 8 + 3 + 8 + 3.",
        "8 + 3 + 8 + 3 = 22 cm! \ud83c\udf1f"
      ],
      explanation: [
        "Add all four sides together. \ud83d\udeb6",
        "8 + 3 + 8 + 3 = 22.",
        "The distance around is <span class='math'>22</span> cm!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A rectangle has a length of <span class='math'>10</span> m and a width of <span class='math'>7</span> m. What is its perimeter in meters?",
      answer: "34",
      hints: [
        "Add up all four sides. \ud83d\udeb6",
        "10 + 7 + 10 + 7 = ?",
        "10 + 7 + 10 + 7 = 34! \u2b50"
      ],
      explanation: [
        "Add all four sides together. \ud83d\udeb6",
        "10 + 7 + 10 + 7 = 34.",
        "The distance around is <span class='math'>34</span> m!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A photo is <span class='math'>6</span> inches long and <span class='math'>4</span> inches wide. How much border trim do you need to go all the way around?",
      choices: ["10 inches", "20 inches", "24 inches", "14 inches"],
      answer: "20 inches",
      hints: [
        "The border wraps all the way around! \ud83d\uddbc\ufe0f",
        "Add the sides: 6 + 4 + 6 + 4.",
        "6 + 4 + 6 + 4 = 20 inches! \ud83c\udf89"
      ],
      explanation: [
        "The border goes all the way around. \ud83d\uddbc\ufe0f",
        "6 + 4 + 6 + 4 = 20.",
        "You need <span class='math'>20</span> inches of trim!"
      ]
    },

    // --- Topic 4: Area of squares (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "A square has sides of <span class='math'>5</span> cm. What is its area?",
      choices: ["10 cm²", "20 cm²", "25 cm²", "15 cm²"],
      answer: "25 cm²",
      hints: [
        "A square has 4 same-size sides. \ud83d\udfe6",
        "Times the side by itself: 5 \u00d7 5.",
        "5 \u00d7 5 = 25! \u2b50"
      ],
      explanation: [
        "All sides of a square are the same. \ud83d\udfe6",
        "Area = side \u00d7 side = 5 \u00d7 5.",
        "The area is <span class='math'>25</span> cm\u00b2!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A square tile has a side length of <span class='math'>8</span> inches. What is its area in square inches?",
      answer: "64",
      hints: [
        "Times the side by itself. \ud83d\udfe6",
        "8 \u00d7 8 = ?",
        "8 \u00d7 8 = 64! Great! \ud83c\udf1f"
      ],
      explanation: [
        "Area = side \u00d7 side. \ud83d\udfe6",
        "8 \u00d7 8 = 64.",
        "The area is <span class='math'>64</span> square inches!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A square garden has an area of <span class='math'>36</span> m². What is the length of one side?",
      choices: ["4 m", "6 m", "8 m", "9 m"],
      answer: "6 m",
      hints: [
        "What number times itself = 36? \ud83e\udd14",
        "Try some numbers! 5 \u00d7 5 = 25. 6 \u00d7 6 = ?",
        "6 \u00d7 6 = 36! The side is 6! \ud83c\udf89"
      ],
      explanation: [
        "We need: ? \u00d7 ? = 36. \ud83d\udfe6",
        "6 \u00d7 6 = 36!",
        "Each side is <span class='math'>6</span> m!"
      ]
    },

    // --- Topic 5: Area vs perimeter (understanding the difference) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Which measures the space <b>inside</b> a shape?",
      choices: ["Perimeter", "Area", "Length", "Volume"],
      answer: "Area",
      hints: [
        "Walking around = the outside edge. \ud83d\udeb6",
        "The space you can color inside = area! \ud83c\udfa8",
        "Area is the inside space! \ud83d\udfe9"
      ],
      explanation: [
        "The outside edge = distance around. \ud83d\udeb6",
        "The inside space = area! \ud83c\udfa8",
        "<span class='math'>Area</span> is the inside space!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangle is <span class='math'>5</span> cm by <span class='math'>3</span> cm. Which is larger: the area (in cm²) or the perimeter (in cm)?",
      choices: ["Area is larger (15)", "Perimeter is larger (16)", "They are equal", "Cannot compare"],
      answer: "Perimeter is larger (16)",
      hints: [
        "Area: 5 \u00d7 3 = 15. \ud83d\udfe9",
        "Distance around: 5 + 3 + 5 + 3 = 16. \ud83d\udeb6",
        "16 is bigger than 15! \ud83c\udf1f"
      ],
      explanation: [
        "Area = 5 \u00d7 3 = 15. \ud83d\udfe9",
        "Distance around = 5 + 3 + 5 + 3 = 16. \ud83d\udeb6",
        "The distance around (<span class='math'>16</span>) is bigger than the area (15)!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "You want to buy fencing to go around a yard. Do you need to find the area or the perimeter?",
      choices: ["Area", "Perimeter", "Both", "Neither"],
      answer: "Perimeter",
      hints: [
        "A fence goes around the outside. \ud83e\udea4",
        "The distance around = perimeter! \ud83d\udeb6",
        "You need the distance around!"
      ],
      explanation: [
        "A fence wraps around the yard. \ud83e\udea4",
        "Area tells you the inside space.",
        "For a fence, you need the <span class='math'>perimeter</span>!"
      ]
    }
  ],

  // ── CHALLENGE (5 topics × 3 = 15 questions) ────────────────────────────
  challenge: [

    // --- Topic 1: Area of triangles (1/2 × base × height) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A triangle has a base of <span class='math'>8</span> cm and a height of <span class='math'>6</span> cm. What is its area?",
      choices: ["14 cm²", "24 cm²", "48 cm²", "28 cm²"],
      answer: "24 cm²",
      hints: [
        "A triangle is half of a rectangle! \ud83d\udfa4",
        "First do 8 \u00d7 6 = 48.",
        "Now take half: 48 \u00f7 2 = 24! \u2b50"
      ],
      explanation: [
        "A triangle = half a rectangle. \ud83d\udfa4",
        "8 \u00d7 6 = 48, then half = 24.",
        "The area is <span class='math'>24</span> cm\u00b2!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A triangle has a base of <span class='math'>10</span> m and a height of <span class='math'>7</span> m. What is its area in m²?",
      answer: "35",
      hints: [
        "A triangle is half a rectangle. \ud83d\udfa4",
        "10 \u00d7 7 = 70. Now take half!",
        "70 \u00f7 2 = 35! Nice! \ud83c\udf1f"
      ],
      explanation: [
        "A triangle = half a rectangle. \ud83d\udfa4",
        "10 \u00d7 7 = 70, then half = 35.",
        "The area is <span class='math'>35</span> m\u00b2!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A triangle has a base of <span class='math'>12</span> inches and a height of <span class='math'>5</span> inches. What is its area?",
      choices: ["17 in²", "30 in²", "60 in²", "34 in²"],
      answer: "30 in²",
      hints: [
        "A triangle is half a rectangle! \ud83d\udfa4",
        "12 \u00d7 5 = 60. Now split in half!",
        "60 \u00f7 2 = 30! You rock! \ud83c\udf89"
      ],
      explanation: [
        "A triangle = half a rectangle. \ud83d\udfa4",
        "12 \u00d7 5 = 60, then half = 30.",
        "The area is <span class='math'>30</span> in\u00b2!"
      ]
    },

    // --- Topic 2: Area of parallelograms (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A parallelogram has a base of <span class='math'>9</span> cm and a height of <span class='math'>4</span> cm. What is its area?",
      choices: ["13 cm²", "26 cm²", "36 cm²", "18 cm²"],
      answer: "36 cm²",
      hints: [
        "Think of a slanted rectangle! \u25b1\ufe0f",
        "Times the bottom by the height: 9 \u00d7 4.",
        "9 \u00d7 4 = 36! Same as a rectangle! \u2b50"
      ],
      explanation: [
        "This shape works like a rectangle! \u25b1\ufe0f",
        "Bottom \u00d7 height = 9 \u00d7 4 = 36.",
        "The area is <span class='math'>36</span> cm\u00b2!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A parallelogram has a base of <span class='math'>11</span> m and a height of <span class='math'>6</span> m. What is its area in m²?",
      answer: "66",
      hints: [
        "Times the bottom by the height! \u25b1\ufe0f",
        "11 \u00d7 6 = ?",
        "11 \u00d7 6 = 66! Great job! \ud83c\udf1f"
      ],
      explanation: [
        "Bottom \u00d7 height = the area. \u25b1\ufe0f",
        "11 \u00d7 6 = 66.",
        "The area is <span class='math'>66</span> m\u00b2!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A parallelogram has an area of <span class='math'>56</span> cm² and a base of <span class='math'>8</span> cm. What is its height?",
      choices: ["6 cm", "7 cm", "8 cm", "9 cm"],
      answer: "7 cm",
      hints: [
        "Area = bottom \u00d7 height. \u25b1\ufe0f",
        "So height = area \u00f7 bottom: 56 \u00f7 8.",
        "56 \u00f7 8 = 7! You got it! \ud83c\udf89"
      ],
      explanation: [
        "Height = area \u00f7 bottom. \u25b1\ufe0f",
        "56 \u00f7 8 = 7.",
        "The height is <span class='math'>7</span> cm!"
      ]
    },

    // --- Topic 3: Composite shapes (L-shapes) (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "An L-shape is made of two rectangles: one is <span class='math'>4 × 3</span> and the other is <span class='math'>2 × 5</span>. What is the total area?",
      choices: ["17", "22", "24", "19"],
      answer: "22",
      hints: [
        "Break the L into two boxes! \ud83d\udce6",
        "Box 1: 4 \u00d7 3 = 12. Box 2: 2 \u00d7 5 = 10.",
        "12 + 10 = 22! Nice work! \ud83c\udf1f"
      ],
      explanation: [
        "Split the L into two rectangles. \ud83d\udce6",
        "Part 1 = 4 \u00d7 3 = 12. Part 2 = 2 \u00d7 5 = 10.",
        "Total = 12 + 10 = <span class='math'>22</span> square units!"
      ]
    },
    {
      type: "numeric",
      difficulty: 3,
      question: "A large rectangle is <span class='math'>10 × 8</span>. A small rectangle of <span class='math'>3 × 4</span> is cut from one corner. What is the remaining area?",
      answer: "68",
      hints: [
        "Start with the big rectangle. \ud83d\udfe9",
        "Big: 10 \u00d7 8 = 80. Cut out: 3 \u00d7 4 = 12.",
        "80 \u2212 12 = 68! \u2702\ufe0f"
      ],
      explanation: [
        "Big area = 10 \u00d7 8 = 80. \ud83d\udfe9",
        "Cut piece = 3 \u00d7 4 = 12. \u2702\ufe0f",
        "Left over = 80 \u2212 12 = <span class='math'>68</span> square units!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "An L-shaped room can be split into a <span class='math'>6 × 4</span> rectangle and a <span class='math'>3 × 8</span> rectangle. What is the total area?",
      choices: ["42 ft²", "48 ft²", "50 ft²", "46 ft²"],
      answer: "48 ft²",
      hints: [
        "Split the L into two boxes. \ud83c\udfe0",
        "Box 1: 6 \u00d7 4 = 24. Box 2: 3 \u00d7 8 = 24.",
        "24 + 24 = 48! \ud83c\udf89"
      ],
      explanation: [
        "Break the room into two rectangles. \ud83c\udfe0",
        "Part 1 = 6 \u00d7 4 = 24. Part 2 = 3 \u00d7 8 = 24.",
        "Total = 24 + 24 = <span class='math'>48</span> ft\u00b2!"
      ]
    },

    // --- Topic 4: Missing dimensions (given area, find side) (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangle has an area of <span class='math'>42</span> cm² and a length of <span class='math'>7</span> cm. What is the width?",
      choices: ["5 cm", "6 cm", "7 cm", "8 cm"],
      answer: "6 cm",
      hints: [
        "Area = long side \u00d7 short side. \ud83d\udfe9",
        "So short side = area \u00f7 long side: 42 \u00f7 7.",
        "42 \u00f7 7 = 6! \u2b50"
      ],
      explanation: [
        "Short side = area \u00f7 long side. \ud83d\udfe9",
        "42 \u00f7 7 = 6.",
        "The width is <span class='math'>6</span> cm!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A rectangle has an area of <span class='math'>72</span> m² and a width of <span class='math'>8</span> m. What is the length?",
      answer: "9",
      hints: [
        "Area = long side \u00d7 short side. \ud83d\udfe9",
        "Long side = area \u00f7 short side: 72 \u00f7 8.",
        "72 \u00f7 8 = 9! \ud83c\udf1f"
      ],
      explanation: [
        "Long side = area \u00f7 short side. \ud83d\udfe9",
        "72 \u00f7 8 = 9.",
        "The length is <span class='math'>9</span> m!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A square has an area of <span class='math'>81</span> cm². What is the length of each side?",
      choices: ["7 cm", "8 cm", "9 cm", "10 cm"],
      answer: "9 cm",
      hints: [
        "What number times itself = 81? \ud83d\udfe6",
        "Try it! 8 \u00d7 8 = 64. 9 \u00d7 9 = ?",
        "9 \u00d7 9 = 81! The side is 9! \ud83c\udf89"
      ],
      explanation: [
        "We need: ? \u00d7 ? = 81. \ud83d\udfe6",
        "9 \u00d7 9 = 81!",
        "Each side is <span class='math'>9</span> cm!"
      ]
    },

    // --- Topic 5: Word problems with area/perimeter (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A soccer field is <span class='math'>100</span> m long and <span class='math'>50</span> m wide. What is its area?",
      choices: ["150 m²", "300 m²", "5000 m²", "500 m²"],
      answer: "5000 m²",
      hints: [
        "Times the long side by the short side. \u26bd",
        "100 \u00d7 50 = ?",
        "100 \u00d7 50 = 5000! That\u2019s big! \ud83c\udf1f"
      ],
      explanation: [
        "Area = long side \u00d7 short side. \u26bd",
        "100 \u00d7 50 = 5000.",
        "The field is <span class='math'>5000</span> m\u00b2!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A farmer wants to put a fence around a rectangular field that is <span class='math'>25</span> m long and <span class='math'>15</span> m wide. How many meters of fencing does he need?",
      choices: ["40 m", "80 m", "375 m", "65 m"],
      answer: "80 m",
      hints: [
        "A fence goes all the way around! \ud83e\udea4",
        "Add all sides: 25 + 15 + 25 + 15.",
        "25 + 15 + 25 + 15 = 80! \ud83c\udf1f"
      ],
      explanation: [
        "A fence = distance around the field. \ud83e\udea4",
        "25 + 15 + 25 + 15 = 80.",
        "He needs <span class='math'>80</span> m of fencing!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A room is <span class='math'>9</span> m by <span class='math'>7</span> m. Carpet costs $3 per square meter. How much does it cost to carpet the entire room?",
      choices: ["$48", "$63", "$96", "$189"],
      answer: "$189",
      hints: [
        "First find the room\u2019s area. \ud83c\udfe0",
        "Area = 9 \u00d7 7 = 63 squares.",
        "63 squares \u00d7 $3 each = $189! \ud83d\udcb0"
      ],
      explanation: [
        "Area = 9 \u00d7 7 = 63 m\u00b2. \ud83c\udfe0",
        "Each square costs $3: 63 \u00d7 3 = 189.",
        "It costs <span class='math'>$189</span> for carpet!"
      ]
    }
  ],

  // ── BOSS (10 questions, difficulty 2-3) ─────────────────────────────────
  boss: [
    {
      type: "mc",
      difficulty: 2,
      question: "Areax stomps the ground! A rectangle is <span class='math'>11</span> cm by <span class='math'>9</span> cm. What is its area?",
      choices: ["20 cm²", "40 cm²", "99 cm²", "81 cm²"],
      answer: "99 cm²",
      hints: [
        "Times the two sides together! \ud83d\udfe9",
        "11 \u00d7 9 = ?",
        "11 \u00d7 9 = 99! You can do it! \ud83d\udcaa"
      ],
      explanation: [
        "Area = long side \u00d7 short side. \ud83d\udfe9",
        "11 \u00d7 9 = 99.",
        "The area is <span class='math'>99</span> cm\u00b2!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Areax challenges you! What is the perimeter of a rectangle that is <span class='math'>13</span> m long and <span class='math'>6</span> m wide?",
      answer: "38",
      hints: [
        "Add all four sides together! \ud83d\udeb6",
        "13 + 6 + 13 + 6 = ?",
        "13 + 6 + 13 + 6 = 38! \u2b50"
      ],
      explanation: [
        "Add all four sides. \ud83d\udeb6",
        "13 + 6 + 13 + 6 = 38.",
        "The distance around is <span class='math'>38</span> m!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A triangle has a base of <span class='math'>14</span> cm and a height of <span class='math'>6</span> cm. What is its area?",
      choices: ["42 cm²", "84 cm²", "20 cm²", "48 cm²"],
      answer: "42 cm²",
      hints: [
        "A triangle is half a rectangle! \ud83d\udfa4",
        "14 \u00d7 6 = 84. Now take half!",
        "84 \u00f7 2 = 42! \ud83c\udf1f"
      ],
      explanation: [
        "A triangle = half a rectangle. \ud83d\udfa4",
        "14 \u00d7 6 = 84, then half = 42.",
        "The area is <span class='math'>42</span> cm\u00b2!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Areax guards a room that is <span class='math'>8</span> m by <span class='math'>6</span> m with a <span class='math'>2 × 2</span> pillar in the middle. What is the floor area?",
      choices: ["44 m²", "48 m²", "46 m²", "40 m²"],
      answer: "44 m²",
      hints: [
        "Find the big room first: 8 \u00d7 6. \ud83c\udfe0",
        "The pillar takes up space: 2 \u00d7 2 = 4.",
        "48 \u2212 4 = 44! Take away the pillar! \ud83e\uddf1"
      ],
      explanation: [
        "Room = 8 \u00d7 6 = 48. \ud83c\udfe0",
        "Pillar = 2 \u00d7 2 = 4. \ud83e\uddf1",
        "Floor = 48 \u2212 4 = <span class='math'>44</span> m\u00b2!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A square has a perimeter of <span class='math'>36</span> cm. What is the length of one side?",
      answer: "9",
      hints: [
        "A square has 4 same-size sides. \ud83d\udfe6",
        "All 4 sides add to 36. So one side = ?",
        "36 \u00f7 4 = 9! \ud83c\udf1f"
      ],
      explanation: [
        "4 equal sides add up to 36. \ud83d\udfe6",
        "One side = 36 \u00f7 4 = 9.",
        "Each side is <span class='math'>9</span> cm!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A rectangle has an area of <span class='math'>48</span> cm² and a width of <span class='math'>6</span> cm. What is its length?",
      choices: ["6 cm", "7 cm", "8 cm", "9 cm"],
      answer: "8 cm",
      hints: [
        "Area = long side \u00d7 short side. \ud83d\udfe9",
        "Long side = 48 \u00f7 6 = ?",
        "48 \u00f7 6 = 8! \u2b50"
      ],
      explanation: [
        "Long side = area \u00f7 short side. \ud83d\udfe9",
        "48 \u00f7 6 = 8.",
        "The length is <span class='math'>8</span> cm!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A parallelogram has a base of <span class='math'>15</span> cm and a height of <span class='math'>8</span> cm. What is its area?",
      choices: ["23 cm²", "46 cm²", "100 cm²", "120 cm²"],
      answer: "120 cm²",
      hints: [
        "Works just like a rectangle! \u25b1\ufe0f",
        "Bottom \u00d7 height: 15 \u00d7 8 = ?",
        "15 \u00d7 8 = 120! Awesome! \ud83c\udf1f"
      ],
      explanation: [
        "Bottom \u00d7 height = area. \u25b1\ufe0f",
        "15 \u00d7 8 = 120.",
        "The area is <span class='math'>120</span> cm\u00b2!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Areax creates an L-shaped arena from a <span class='math'>10 × 6</span> rectangle with a <span class='math'>4 × 3</span> piece removed. What is the arena's area?",
      choices: ["48", "52", "56", "60"],
      answer: "48",
      hints: [
        "Start with the big rectangle. \ud83d\udfe9",
        "Big: 10 \u00d7 6 = 60. Cut: 4 \u00d7 3 = 12.",
        "60 \u2212 12 = 48! \u2702\ufe0f"
      ],
      explanation: [
        "Big shape = 10 \u00d7 6 = 60. \ud83d\udfe9",
        "Cut out = 4 \u00d7 3 = 12. \u2702\ufe0f",
        "Left over = 60 \u2212 12 = <span class='math'>48</span> square units!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two rectangles have the same perimeter of <span class='math'>24</span> cm. One is <span class='math'>8 × 4</span>. Which could be the other?",
      choices: ["10 × 2", "9 × 3", "7 × 5", "6 × 4"],
      answer: "7 × 5",
      hints: [
        "Check: 8 + 4 + 8 + 4 = 24. \u2705",
        "Which answer also adds to 24?",
        "7 + 5 + 7 + 5 = 24! That\u2019s it! \ud83c\udf89"
      ],
      explanation: [
        "We need sides that add to 24 around. \ud83d\udeb6",
        "7 + 5 + 7 + 5 = 24. \u2705",
        "The other one is <span class='math'>7 \u00d7 5</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Areax's final puzzle: A rectangle's area is <span class='math'>60</span> cm² and its perimeter is <span class='math'>34</span> cm. What are its dimensions?",
      choices: ["10 × 6", "12 × 5", "15 × 4", "20 × 3"],
      answer: "12 × 5",
      hints: [
        "Try each! Sides must times to 60. \ud83d\udfe9",
        "Sides also add: ? + ? + ? + ? = 34.",
        "12 \u00d7 5 = 60 \u2705 and 12+5+12+5 = 34 \u2705 Both work! \ud83c\udf89"
      ],
      explanation: [
        "We need: sides \u00d7 = 60 AND around = 34. \ud83d\udfe9",
        "12 \u00d7 5 = 60 \u2705 and 12+5+12+5 = 34 \u2705",
        "The answer is <span class='math'>12 \u00d7 5</span> cm!"
      ]
    }
  ]
};


// ── World 10: Angle Academy ─────────────────────────────────────────────────
WORLDS[10].pool = {

  // ── TUTORIAL (5 topics × 3 = 15 questions) ──────────────────────────────
  tutorial: [

    // --- Topic 1: Types of angles (acute, right, obtuse, straight) (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "An angle that measures exactly <span class='math'>90°</span> is called a:",
      choices: ["Acute angle", "Right angle", "Obtuse angle", "Straight angle"],
      answer: "Right angle",
      hints: [
        "Look at the corner of a book. \ud83d\udcd6",
        "That perfect L-shape is 90\u00b0.",
        "It\u2019s called a right angle! \ud83d\udcd0"
      ],
      explanation: [
        "A right angle = exactly 90\u00b0. \ud83d\udcd0",
        "It looks like a book corner. \ud83d\udcd6",
        "A <span class='math'>90\u00b0</span> angle is a right angle!"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "An angle that is less than <span class='math'>90°</span> is called:",
      choices: ["Acute", "Right", "Obtuse", "Straight"],
      answer: "Acute",
      hints: [
        "Think of a tiny, pointy angle. \ud83d\udccc",
        "Smaller than a book corner = acute!",
        "Acute means small and sharp! \ud83d\udccd"
      ],
      explanation: [
        "Acute = smaller than 90\u00b0. \ud83d\udccc",
        "They look sharp and pointy.",
        "Less than 90\u00b0 is <span class='math'>acute</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "An angle of <span class='math'>135°</span> is what type?",
      choices: ["Acute", "Right", "Obtuse", "Straight"],
      answer: "Obtuse",
      hints: [
        "Is 135\u00b0 bigger than a book corner? \ud83d\udcd0",
        "Yes! 135\u00b0 is bigger than 90\u00b0.",
        "Big and wide = obtuse! \ud83e\udd29"
      ],
      explanation: [
        "Obtuse = bigger than 90\u00b0 but less than 180\u00b0. \ud83d\udcd0",
        "135\u00b0 is between 90\u00b0 and 180\u00b0.",
        "So <span class='math'>135\u00b0</span> is obtuse!"
      ]
    },

    // --- Topic 2: Measuring angles with protractor (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "What tool do we use to measure angles?",
      choices: ["Ruler", "Compass", "Protractor", "Calculator"],
      answer: "Protractor",
      hints: [
        "A ruler measures how long things are. \ud83d\udccf",
        "Angles need a half-circle tool! \ud83c\udf19",
        "It\u2019s called a protractor! \ud83d\udcd0"
      ],
      explanation: [
        "A protractor is a half-circle tool. \ud83c\udf19",
        "It has numbers for degrees on it.",
        "We use a <span class='math'>protractor</span> for angles!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A protractor shows that an angle's ray points to <span class='math'>65°</span>. What type of angle is this?",
      choices: ["Acute", "Right", "Obtuse", "Straight"],
      answer: "Acute",
      hints: [
        "Is 65\u00b0 less than 90\u00b0? \ud83e\udd14",
        "Yes! 65 is less than 90.",
        "So it\u2019s an acute angle! \ud83d\udccc"
      ],
      explanation: [
        "65\u00b0 is less than 90\u00b0. \ud83d\udccc",
        "Smaller than a corner = acute.",
        "<span class='math'>65\u00b0</span> is acute!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A protractor reads <span class='math'>110°</span>. What type of angle is this?",
      choices: ["Acute", "Right", "Obtuse", "Straight"],
      answer: "Obtuse",
      hints: [
        "Is 110\u00b0 bigger than 90\u00b0? \ud83e\udd14",
        "Yes! 110 is bigger than 90.",
        "Big and wide = obtuse! \ud83d\udcd0"
      ],
      explanation: [
        "110\u00b0 is bigger than 90\u00b0. \ud83d\udcd0",
        "Wider than a corner = obtuse.",
        "<span class='math'>110\u00b0</span> is obtuse!"
      ]
    },

    // --- Topic 3: Complementary angles (sum to 90) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Two angles are complementary. One measures <span class='math'>35°</span>. What is the other?",
      choices: ["45°", "55°", "65°", "145°"],
      answer: "55°",
      hints: [
        "These two angles make a corner! \ud83d\udcd0",
        "A corner is 90\u00b0. So 90 \u2212 35 = ?",
        "90 \u2212 35 = 55! \u2b50"
      ],
      explanation: [
        "Together they make 90\u00b0 (a corner). \ud83d\udcd0",
        "90 \u2212 35 = 55.",
        "The other angle is <span class='math'>55\u00b0</span>!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "An angle of <span class='math'>28°</span> has a complement. What is the measure of the complement?",
      answer: "62",
      hints: [
        "They add up to a corner: 90\u00b0. \ud83d\udcd0",
        "90 \u2212 28 = ?",
        "90 \u2212 28 = 62! \ud83c\udf1f"
      ],
      explanation: [
        "Together they fill a 90\u00b0 corner. \ud83d\udcd0",
        "90 \u2212 28 = 62.",
        "The other angle is <span class='math'>62\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which pair of angles are complementary?",
      choices: ["40° and 50°", "60° and 60°", "45° and 55°", "30° and 70°"],
      answer: "40° and 50°",
      hints: [
        "They must add up to 90\u00b0. \ud83d\udcd0",
        "Try each: 40+50=90, 60+60=120, 45+55=100.",
        "Only 40 + 50 = 90! \u2705"
      ],
      explanation: [
        "Together they must be 90\u00b0. \ud83d\udcd0",
        "40 + 50 = 90! \u2705",
        "<span class='math'>40\u00b0</span> and <span class='math'>50\u00b0</span> make a corner!"
      ]
    },

    // --- Topic 4: Supplementary angles (sum to 180) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Two angles are supplementary. One measures <span class='math'>120°</span>. What is the other?",
      choices: ["30°", "60°", "90°", "120°"],
      answer: "60°",
      hints: [
        "These make a straight line! \u2194\ufe0f",
        "A straight line = 180\u00b0. So 180 \u2212 120 = ?",
        "180 \u2212 120 = 60! \ud83c\udf1f"
      ],
      explanation: [
        "Together they make a straight line (180\u00b0). \u2194\ufe0f",
        "180 \u2212 120 = 60.",
        "The other angle is <span class='math'>60\u00b0</span>!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "An angle measures <span class='math'>73°</span>. What is its supplement?",
      answer: "107",
      hints: [
        "They add to a straight line: 180\u00b0. \u2194\ufe0f",
        "180 \u2212 73 = ?",
        "180 \u2212 73 = 107! \u2b50"
      ],
      explanation: [
        "Together = 180\u00b0 (a straight line). \u2194\ufe0f",
        "180 \u2212 73 = 107.",
        "The other angle is <span class='math'>107\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which pair of angles are supplementary?",
      choices: ["45° and 45°", "90° and 80°", "110° and 70°", "60° and 60°"],
      answer: "110° and 70°",
      hints: [
        "They must add to 180\u00b0. \u2194\ufe0f",
        "Try each: 45+45=90, 90+80=170, 110+70=?",
        "110 + 70 = 180! That\u2019s it! \u2705"
      ],
      explanation: [
        "Together = 180\u00b0 (straight line). \u2194\ufe0f",
        "110 + 70 = 180! \u2705",
        "<span class='math'>110\u00b0</span> and <span class='math'>70\u00b0</span> make a line!"
      ]
    },

    // --- Topic 5: Angles in triangles (sum to 180) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "The three angles in any triangle always add up to:",
      choices: ["90°", "180°", "270°", "360°"],
      answer: "180°",
      hints: [
        "This is a super cool rule! \ud83d\udfa4",
        "Rip off a triangle\u2019s 3 corners. \u2702\ufe0f",
        "Line them up \u2014 they make a straight line = 180\u00b0!"
      ],
      explanation: [
        "Triangle corners always add to 180\u00b0! \ud83d\udfa4",
        "This is true for every triangle.",
        "The three angles = <span class='math'>180\u00b0</span>!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A triangle has angles of <span class='math'>50°</span> and <span class='math'>60°</span>. What is the third angle?",
      answer: "70",
      hints: [
        "All three must add to 180\u00b0. \ud83d\udfa4",
        "50 + 60 = 110. What\u2019s left?",
        "180 \u2212 110 = 70! \ud83c\udf1f"
      ],
      explanation: [
        "Triangle angles add to 180\u00b0. \ud83d\udfa4",
        "50 + 60 = 110.",
        "Third angle = 180 \u2212 110 = <span class='math'>70\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A right triangle has a <span class='math'>90°</span> angle and a <span class='math'>40°</span> angle. What is the third angle?",
      choices: ["40°", "50°", "60°", "90°"],
      answer: "50°",
      hints: [
        "All three add to 180\u00b0. \ud83d\udfa4",
        "90 + 40 = 130. What\u2019s left?",
        "180 \u2212 130 = 50! \u2b50"
      ],
      explanation: [
        "Triangle = 180\u00b0 total. \ud83d\udfa4",
        "90 + 40 = 130.",
        "Third angle = 180 \u2212 130 = <span class='math'>50\u00b0</span>!"
      ]
    }
  ],

  // ── CHALLENGE (5 topics × 3 = 15 questions) ────────────────────────────
  challenge: [

    // --- Topic 1: Vertical angles (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "When two lines cross, the opposite angles are called <b>vertical angles</b>. If one angle is <span class='math'>75°</span>, what is the angle directly opposite it?",
      choices: ["15°", "75°", "105°", "180°"],
      answer: "75°",
      hints: [
        "Two lines cross like an X. \u2716\ufe0f",
        "The angles across from each other match!",
        "So the other side is also 75\u00b0! \ud83c\udf1f"
      ],
      explanation: [
        "When lines cross, opposite angles match. \u2716\ufe0f",
        "They are always the same!",
        "The other angle is <span class='math'>75\u00b0</span>!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Two lines cross. One angle is <span class='math'>130°</span>. What is the angle adjacent to it (next to it on a straight line)?",
      answer: "50",
      hints: [
        "Side-by-side angles make a line. \u2194\ufe0f",
        "A straight line = 180\u00b0. So 180 \u2212 130 = ?",
        "180 \u2212 130 = 50! \u2b50"
      ],
      explanation: [
        "Angles next to each other = 180\u00b0. \u2194\ufe0f",
        "180 \u2212 130 = 50.",
        "The next angle is <span class='math'>50\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two lines intersect. The four angles formed are <span class='math'>a°</span>, <span class='math'>b°</span>, <span class='math'>a°</span>, and <span class='math'>b°</span>. If <span class='math'>a = 65°</span>, what is <span class='math'>b</span>?",
      choices: ["25°", "65°", "115°", "130°"],
      answer: "115°",
      hints: [
        "Side-by-side angles make a line. \u2194\ufe0f",
        "a + b = 180\u00b0.",
        "65 + b = 180, so b = 115! \ud83c\udf1f"
      ],
      explanation: [
        "Next-door angles add to 180\u00b0. \u2194\ufe0f",
        "b = 180 \u2212 65 = 115.",
        "b = <span class='math'>115\u00b0</span>!"
      ]
    },

    // --- Topic 2: Angles in quadrilaterals (sum to 360) (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "The four angles in any quadrilateral always add up to:",
      choices: ["180°", "270°", "360°", "540°"],
      answer: "360°",
      hints: [
        "A quadrilateral has 4 sides and 4 corners. \u25fb\ufe0f",
        "It\u2019s like 2 triangles put together!",
        "2 \u00d7 180 = 360\u00b0! \ud83c\udf1f"
      ],
      explanation: [
        "A 4-sided shape = 2 triangles inside. \u25fb\ufe0f",
        "2 \u00d7 180 = 360.",
        "The 4 corners add to <span class='math'>360\u00b0</span>!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A quadrilateral has angles of <span class='math'>80°</span>, <span class='math'>90°</span>, and <span class='math'>110°</span>. What is the fourth angle?",
      answer: "80",
      hints: [
        "All 4 angles add to 360\u00b0. \u25fb\ufe0f",
        "80 + 90 + 110 = 280. What\u2019s left?",
        "360 \u2212 280 = 80! \u2b50"
      ],
      explanation: [
        "All 4 corners = 360\u00b0. \u25fb\ufe0f",
        "80 + 90 + 110 = 280.",
        "Last angle = 360 \u2212 280 = <span class='math'>80\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A parallelogram has one angle of <span class='math'>70°</span>. What are the other three angles?",
      choices: ["70°, 110°, 110°", "70°, 70°, 150°", "110°, 110°, 70°", "80°, 100°, 110°"],
      answer: "70°, 110°, 110°",
      hints: [
        "Across corners are the same! \u25b1\ufe0f",
        "Next-door corners add to 180\u00b0.",
        "70 and 70 across. 180\u221270 = 110 next door! \ud83c\udf1f"
      ],
      explanation: [
        "Across = same: 70\u00b0 and 70\u00b0. \u25b1\ufe0f",
        "Next door: 180 \u2212 70 = 110\u00b0.",
        "Angles: 70\u00b0, <span class='math'>110\u00b0, 110\u00b0, 70\u00b0</span>!"
      ]
    },

    // --- Topic 3: Angles in regular polygons (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Each angle in a regular (equilateral) triangle measures:",
      choices: ["45°", "60°", "90°", "120°"],
      answer: "60°",
      hints: [
        "All 3 corners are the same size! \ud83d\udfa4",
        "Total = 180\u00b0. Split into 3 equal parts.",
        "180 \u00f7 3 = 60! \u2b50"
      ],
      explanation: [
        "All 3 corners are equal. \ud83d\udfa4",
        "180 \u00f7 3 = 60.",
        "Each angle is <span class='math'>60\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A regular rectangle (square) has all angles equal. What does each angle measure?",
      choices: ["60°", "90°", "120°", "180°"],
      answer: "90°",
      hints: [
        "A square has 4 same-size corners. \ud83d\udfe6",
        "Total = 360\u00b0. Split into 4 equal parts.",
        "360 \u00f7 4 = 90! \ud83c\udf1f"
      ],
      explanation: [
        "A square has 4 equal corners. \ud83d\udfe6",
        "360 \u00f7 4 = 90.",
        "Each angle is <span class='math'>90\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A regular hexagon has 6 equal angles. The sum of angles in a hexagon is <span class='math'>720°</span>. What is each angle?",
      choices: ["100°", "108°", "120°", "135°"],
      answer: "120°",
      hints: [
        "All 6 corners are the same size! \u2b21",
        "Total = 720\u00b0. Split into 6 equal parts.",
        "720 \u00f7 6 = 120! \ud83c\udf1f"
      ],
      explanation: [
        "A hexagon has 6 equal corners. \u2b21",
        "720 \u00f7 6 = 120.",
        "Each angle is <span class='math'>120\u00b0</span>!"
      ]
    },

    // --- Topic 4: Finding missing angles (difficulty 2-3) ---
    {
      type: "numeric",
      difficulty: 2,
      question: "Two angles on a straight line measure <span class='math'>x°</span> and <span class='math'>125°</span>. What is <span class='math'>x</span>?",
      answer: "55",
      hints: [
        "A straight line = 180\u00b0. \u2194\ufe0f",
        "x + 125 = 180. What is x?",
        "180 \u2212 125 = 55! \u2b50"
      ],
      explanation: [
        "A line = 180\u00b0. \u2194\ufe0f",
        "x = 180 \u2212 125 = 55.",
        "x = <span class='math'>55\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "An isosceles triangle has two equal angles of <span class='math'>65°</span> each. What is the third angle?",
      choices: ["40°", "50°", "55°", "65°"],
      answer: "50°",
      hints: [
        "All three add to 180\u00b0. \ud83d\udfa4",
        "65 + 65 = 130. What\u2019s left?",
        "180 \u2212 130 = 50! \ud83c\udf1f"
      ],
      explanation: [
        "Triangle = 180\u00b0 total. \ud83d\udfa4",
        "65 + 65 = 130.",
        "Third angle = 180 \u2212 130 = <span class='math'>50\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "In a triangle, one angle is twice as large as another. The three angles are <span class='math'>x°</span>, <span class='math'>2x°</span>, and <span class='math'>60°</span>. What is <span class='math'>x</span>?",
      choices: ["30°", "40°", "50°", "60°"],
      answer: "40°",
      hints: [
        "Add them: x + 2x + 60 = 180. \ud83d\udfa4",
        "3x + 60 = 180. So 3x = 120.",
        "120 \u00f7 3 = 40! \ud83c\udf1f"
      ],
      explanation: [
        "x + 2x + 60 = 180. \ud83d\udfa4",
        "3x = 120.",
        "x = <span class='math'>40\u00b0</span>!"
      ]
    },

    // --- Topic 5: Word problems with angles (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A clock shows 3:00. The angle between the hour and minute hands is:",
      choices: ["60°", "90°", "120°", "180°"],
      answer: "90°",
      hints: [
        "At 3:00, hands make an L shape. \ud83d\udd50",
        "From 12 to 3 is one-quarter of the clock.",
        "One quarter of 360\u00b0 = 90\u00b0! \ud83c\udf1f"
      ],
      explanation: [
        "The clock is a full circle = 360\u00b0. \ud83d\udd50",
        "12 to 3 = a quarter turn: 360 \u00f7 4 = 90.",
        "The angle is <span class='math'>90\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A ladder leans against a wall making a <span class='math'>65°</span> angle with the ground. What angle does it make with the wall?",
      choices: ["15°", "25°", "35°", "65°"],
      answer: "25°",
      hints: [
        "The wall and ground make a corner (90\u00b0). \ud83e\ude9c",
        "65 + 90 + wall angle = 180.",
        "Wall angle = 180 \u2212 155 = 25! \u2b50"
      ],
      explanation: [
        "Wall meets ground at 90\u00b0. \ud83e\ude9c",
        "65 + 90 + ? = 180.",
        "Wall angle = 180 \u2212 155 = <span class='math'>25\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "A pizza is cut into <span class='math'>8</span> equal slices. What is the angle at the tip of each slice?",
      choices: ["30°", "36°", "40°", "45°"],
      answer: "45°",
      hints: [
        "A whole pizza is a circle = 360\u00b0. \ud83c\udf55",
        "Cut into 8 equal slices: 360 \u00f7 8 = ?",
        "360 \u00f7 8 = 45! Yum! \ud83c\udf89"
      ],
      explanation: [
        "A circle = 360\u00b0. \ud83c\udf55",
        "8 slices: 360 \u00f7 8 = 45.",
        "Each slice tip is <span class='math'>45\u00b0</span>!"
      ]
    }
  ],

  // ── BOSS (10 questions, difficulty 2-3) ─────────────────────────────────
  boss: [
    {
      type: "mc",
      difficulty: 2,
      question: "Angulor spins! An angle of <span class='math'>48°</span> is what type?",
      choices: ["Acute", "Right", "Obtuse", "Straight"],
      answer: "Acute",
      hints: [
        "Is 48 smaller than 90? \ud83e\udd14",
        "Yes! 48 is less than 90.",
        "Small and pointy = acute! \ud83d\udccc"
      ],
      explanation: [
        "48\u00b0 is less than 90\u00b0. \ud83d\udccc",
        "Smaller than a corner = acute.",
        "<span class='math'>48\u00b0</span> is acute!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "Angulor challenges you! What is the complement of <span class='math'>37°</span>?",
      answer: "53",
      hints: [
        "Together they make a corner: 90\u00b0. \ud83d\udcd0",
        "90 \u2212 37 = ?",
        "90 \u2212 37 = 53! You did it! \ud83c\udf89"
      ],
      explanation: [
        "Together = 90\u00b0 (a corner). \ud83d\udcd0",
        "90 \u2212 37 = 53.",
        "The other angle is <span class='math'>53\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the supplement of <span class='math'>95°</span>?",
      choices: ["5°", "75°", "85°", "95°"],
      answer: "85°",
      hints: [
        "Together they make a straight line. \u2194\ufe0f",
        "A line = 180\u00b0. So 180 \u2212 95 = ?",
        "180 \u2212 95 = 85! \u2b50"
      ],
      explanation: [
        "Together = 180\u00b0 (a line). \u2194\ufe0f",
        "180 \u2212 95 = 85.",
        "The other angle is <span class='math'>85\u00b0</span>!"
      ]
    },
    {
      type: "numeric",
      difficulty: 2,
      question: "A triangle has angles of <span class='math'>45°</span> and <span class='math'>85°</span>. What is the third angle?",
      answer: "50",
      hints: [
        "All three add to 180\u00b0. \ud83d\udfa4",
        "45 + 85 = 130. What\u2019s left?",
        "180 \u2212 130 = 50! \ud83c\udf1f"
      ],
      explanation: [
        "Triangle = 180\u00b0. \ud83d\udfa4",
        "45 + 85 = 130.",
        "Third = 180 \u2212 130 = <span class='math'>50\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two lines cross. One angle is <span class='math'>42°</span>. What is the vertical angle (opposite angle)?",
      choices: ["42°", "48°", "138°", "180°"],
      answer: "42°",
      hints: [
        "Across angles always match! \u2716\ufe0f",
        "The one across is the same size.",
        "It\u2019s also 42\u00b0! \ud83c\udf1f"
      ],
      explanation: [
        "Across angles are twins! \u2716\ufe0f",
        "The other side is also 42\u00b0.",
        "The answer is <span class='math'>42\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Angulor guards a quadrilateral with angles <span class='math'>95°</span>, <span class='math'>85°</span>, and <span class='math'>100°</span>. What is the fourth angle?",
      choices: ["70°", "80°", "90°", "100°"],
      answer: "80°",
      hints: [
        "All 4 corners add to 360\u00b0. \u25fb\ufe0f",
        "95 + 85 + 100 = 280. What\u2019s left?",
        "360 \u2212 280 = 80! \u2b50"
      ],
      explanation: [
        "4 corners = 360\u00b0 total. \u25fb\ufe0f",
        "95 + 85 + 100 = 280.",
        "Last corner = 360 \u2212 280 = <span class='math'>80\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A clock shows 6:00. What is the angle between the hands?",
      choices: ["90°", "120°", "150°", "180°"],
      answer: "180°",
      hints: [
        "At 6:00, hands point opposite ways. \ud83d\udd55",
        "That\u2019s half the clock face!",
        "Half of 360\u00b0 = 180\u00b0! \ud83c\udf1f"
      ],
      explanation: [
        "At 6:00, hands are on opposite sides. \ud83d\udd55",
        "Half a circle: 360 \u00f7 2 = 180.",
        "The angle is <span class='math'>180\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Each interior angle of a regular pentagon (5 sides) measures <span class='math'>108°</span>. What is the sum of all interior angles?",
      choices: ["450°", "500°", "540°", "600°"],
      answer: "540°",
      hints: [
        "A pentagon has 5 same-size corners. \u2b1f",
        "Each is 108\u00b0. So 5 \u00d7 108 = ?",
        "5 \u00d7 108 = 540! \u2b50"
      ],
      explanation: [
        "5 corners, each 108\u00b0. \u2b1f",
        "5 \u00d7 108 = 540.",
        "All corners add to <span class='math'>540\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Angulor's puzzle: In a triangle, one angle is three times another. The angles are <span class='math'>x°</span>, <span class='math'>3x°</span>, and <span class='math'>40°</span>. Find <span class='math'>x</span>.",
      choices: ["25°", "30°", "35°", "40°"],
      answer: "35°",
      hints: [
        "Add them: x + 3x + 40 = 180. \ud83d\udfa4",
        "4x + 40 = 180. So 4x = 140.",
        "140 \u00f7 4 = 35! \ud83c\udf1f"
      ],
      explanation: [
        "x + 3x + 40 = 180. \ud83d\udfa4",
        "4x = 140.",
        "x = <span class='math'>35\u00b0</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Angulor's final challenge! A straight angle (<span class='math'>180°</span>) is divided into three angles: <span class='math'>x°</span>, <span class='math'>(x + 10)°</span>, and <span class='math'>(x + 20)°</span>. What is <span class='math'>x</span>?",
      choices: ["45°", "50°", "55°", "60°"],
      answer: "50°",
      hints: [
        "All three fill a straight line: 180\u00b0. \u2194\ufe0f",
        "x + (x+10) + (x+20) = 180. That\u2019s 3x + 30 = 180.",
        "3x = 150. So x = 50! \ud83c\udf89"
      ],
      explanation: [
        "x + (x+10) + (x+20) = 180. \u2194\ufe0f",
        "3x + 30 = 180, so 3x = 150.",
        "x = <span class='math'>50\u00b0</span>. The angles are 50\u00b0, 60\u00b0, 70\u00b0!"
      ]
    }
  ]
};


// ── World 11: Factor Fortress ───────────────────────────────────────────────
WORLDS[11].pool = {

  // ── TUTORIAL (5 topics × 3 = 15 questions) ──────────────────────────────
  tutorial: [

    // --- Topic 1: Finding factors of a number (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these is a factor of <span class='math'>12</span>?",
      choices: ["5", "7", "4", "8"],
      answer: "4",
      hints: [
        "A factor fits in with no leftovers. \ud83e\udde9",
        "Does 12 \u00f7 4 have leftovers?",
        "12 \u00f7 4 = 3 exactly! So 4 is a factor! \u2b50"
      ],
      explanation: [
        "A factor splits a number evenly. \ud83e\udde9",
        "12 \u00f7 4 = 3 with nothing left over.",
        "<span class='math'>4</span> is a factor of 12!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How many factors does <span class='math'>18</span> have?",
      choices: ["4", "5", "6", "8"],
      answer: "6",
      hints: [
        "Find pairs: 1\u00d718, 2\u00d79, 3\u00d76. \ud83e\udde9",
        "List them: 1, 2, 3, 6, 9, 18.",
        "Count them up \u2014 that\u2019s 6! \ud83c\udf1f"
      ],
      explanation: [
        "Pairs: 1\u00d718, 2\u00d79, 3\u00d76. \ud83e\udde9",
        "All factors: 1, 2, 3, 6, 9, 18.",
        "18 has <span class='math'>6</span> factors!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which list shows ALL the factors of <span class='math'>20</span>?",
      choices: [
        "1, 2, 4, 5, 10, 20",
        "1, 2, 5, 10, 20",
        "2, 4, 5, 10",
        "1, 2, 4, 10, 20"
      ],
      answer: "1, 2, 4, 5, 10, 20",
      hints: [
        "Try dividing 20 by 1, 2, 3, 4, 5\u2026 \ud83e\udde9",
        "Pairs: 1\u00d720, 2\u00d710, 4\u00d75.",
        "All of them: 1, 2, 4, 5, 10, 20! \u2705"
      ],
      explanation: [
        "Pairs: 1\u00d720, 2\u00d710, 4\u00d75. \ud83e\udde9",
        "Full list: 1, 2, 4, 5, 10, 20.",
        "The factors of 20 are <span class='math'>1, 2, 4, 5, 10, 20</span>!"
      ]
    },

    // --- Topic 2: Identifying prime numbers (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these numbers is prime?",
      choices: ["4", "6", "7", "9"],
      answer: "7",
      hints: [
        "Prime = only 1 and itself can divide it. \u2b50",
        "4 = 2\u00d72, 6 = 2\u00d73, 9 = 3\u00d73. Those split up!",
        "7 can only be split by 1 and 7. It\u2019s prime! \ud83c\udf1f"
      ],
      explanation: [
        "Prime = only 2 ways to split it. \u2b50",
        "7 can only be 1 \u00d7 7.",
        "<span class='math'>7</span> is prime!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which of these is a prime number?",
      choices: ["15", "21", "23", "25"],
      answer: "23",
      hints: [
        "Try to split each number. \ud83e\udd14",
        "15 = 3\u00d75, 21 = 3\u00d77, 25 = 5\u00d75.",
        "23 can\u2019t be split! It\u2019s prime! \ud83c\udf1f"
      ],
      explanation: [
        "15, 21, and 25 can all be split.",
        "23 only splits as 1 \u00d7 23.",
        "<span class='math'>23</span> is prime!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Is <span class='math'>1</span> a prime number?",
      choices: ["Yes", "No"],
      answer: "No",
      hints: [
        "Prime needs exactly 2 ways to split. \ud83e\udd14",
        "1 only has one way: 1 \u00d7 1.",
        "That\u2019s just 1 way. So 1 is NOT prime! \u274c"
      ],
      explanation: [
        "Prime = exactly 2 ways (1 and itself).",
        "1 only has 1 way to split: 1 \u00d7 1.",
        "<span class='math'>1</span> is NOT prime!"
      ]
    },

    // --- Topic 3: Identifying composite numbers (difficulty 1-2) ---
    {
      type: "mc",
      difficulty: 1,
      question: "Which of these numbers is composite?",
      choices: ["2", "3", "5", "9"],
      answer: "9",
      hints: [
        "Composite = can be split more ways. \ud83e\udde9",
        "2, 3, and 5 only split 2 ways (prime!).",
        "9 = 3 \u00d7 3. It splits more ways! \ud83c\udf1f"
      ],
      explanation: [
        "Composite = more than 2 ways to split. \ud83e\udde9",
        "9 splits as 1\u00d79 and 3\u00d73 (three factors!).",
        "<span class='math'>9</span> is composite!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How do you know that <span class='math'>24</span> is composite?",
      choices: [
        "It's an odd number",
        "It has exactly 2 factors",
        "It can be divided by numbers other than 1 and itself",
        "It's less than 50"
      ],
      answer: "It can be divided by numbers other than 1 and itself",
      hints: [
        "Can other numbers split into 24? \ud83e\udd14",
        "24 \u00f7 2 = 12, 24 \u00f7 3 = 8, 24 \u00f7 4 = 6!",
        "Lots of numbers work! That makes it composite! \ud83e\udde9"
      ],
      explanation: [
        "Composite = lots of ways to split it. \ud83e\udde9",
        "24 can be split by 2, 3, 4, 6, 8, and 12!",
        "Many numbers divide <span class='math'>24</span>, so it\u2019s composite!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Sort: <span class='math'>11, 12, 13, 14</span>. Which two are composite?",
      choices: ["11 and 13", "12 and 14", "11 and 14", "12 and 13"],
      answer: "12 and 14",
      hints: [
        "Try to split each one. \ud83e\udd14",
        "11: prime. 12 = 2\u00d76. 13: prime. 14 = 2\u00d77.",
        "12 and 14 can be split \u2014 they\u2019re composite! \ud83c\udf1f"
      ],
      explanation: [
        "11 and 13 are prime (can\u2019t split). \u2b50",
        "12 = 2 \u00d7 6 and 14 = 2 \u00d7 7.",
        "The composite ones are <span class='math'>12 and 14</span>!"
      ]
    },

    // --- Topic 4: Multiples of a number (difficulty 1) ---
    {
      type: "mc",
      difficulty: 1,
      question: "Which is a multiple of <span class='math'>6</span>?",
      choices: ["14", "18", "22", "26"],
      answer: "18",
      hints: [
        "Skip count by 6: 6, 12, 18, 24\u2026 \ud83d\udc3e",
        "Is 18 in that list?",
        "Yes! 6 \u00d7 3 = 18! \ud83c\udf89"
      ],
      explanation: [
        "Count by 6s: 6, 12, 18, 24\u2026 \ud83d\udc3e",
        "6 \u00d7 3 = 18.",
        "<span class='math'>18</span> is a multiple of 6!"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "What are the first four multiples of <span class='math'>7</span>?",
      choices: ["7, 14, 21, 27", "7, 14, 21, 28", "7, 17, 27, 37", "1, 7, 14, 21"],
      answer: "7, 14, 21, 28",
      hints: [
        "Skip count by 7: 7, 14, 21\u2026 \ud83d\udc3e",
        "What comes after 21? 7 \u00d7 4 = ?",
        "7 \u00d7 4 = 28! \ud83c\udf1f"
      ],
      explanation: [
        "7\u00d71=7, 7\u00d72=14, 7\u00d73=21, 7\u00d74=28. \ud83d\udc3e",
        "Skip count: 7, 14, 21, 28!",
        "The answer is <span class='math'>7, 14, 21, 28</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 1,
      question: "Is <span class='math'>35</span> a multiple of <span class='math'>5</span>?",
      choices: ["Yes", "No"],
      answer: "Yes",
      hints: [
        "Can 5 go into 35 with nothing left? \ud83e\udd14",
        "35 \u00f7 5 = 7. No leftovers!",
        "Yes! 35 is a multiple of 5! \u2705"
      ],
      explanation: [
        "35 \u00f7 5 = 7 exactly. \u2705",
        "5 \u00d7 7 = 35.",
        "<span class='math'>35</span> is a multiple of 5!"
      ]
    },

    // --- Topic 5: Divisibility rules (by 2, 3, 5, 10) (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A number is divisible by <span class='math'>3</span> if the sum of its digits is divisible by 3. Is <span class='math'>123</span> divisible by 3?",
      choices: ["Yes", "No"],
      answer: "Yes",
      hints: [
        "Add the digits: 1 + 2 + 3 = ? \ud83e\udd14",
        "1 + 2 + 3 = 6. Can 3 go into 6?",
        "6 \u00f7 3 = 2. Yes! 123 splits by 3! \u2705"
      ],
      explanation: [
        "Add digits: 1 + 2 + 3 = 6. \ud83e\udd14",
        "6 \u00f7 3 = 2. It works! \u2705",
        "<span class='math'>123</span> can be split by 3!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Which number is divisible by both <span class='math'>2</span> and <span class='math'>3</span>?",
      choices: ["14", "15", "21", "24"],
      answer: "24",
      hints: [
        "Splits by 2 = even number. \ud83e\udd14",
        "Splits by 3 = digits add to a 3-friendly number.",
        "24 is even \u2705 and 2+4=6 (splits by 3) \u2705! \ud83c\udf89"
      ],
      explanation: [
        "24 is even (splits by 2). \u2705",
        "2 + 4 = 6, and 6 splits by 3. \u2705",
        "<span class='math'>24</span> splits by both 2 and 3!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A number is divisible by <span class='math'>10</span> if it ends in <span class='math'>0</span>. Which of these is divisible by 10?",
      choices: ["45", "100", "55", "101"],
      answer: "100",
      hints: [
        "Look at the last digit of each number. \ud83d\udc40",
        "45 ends in 5, 100 ends in 0, 55 ends in 5.",
        "Only 100 ends in 0! \u2705"
      ],
      explanation: [
        "Splits by 10 = must end in 0. \ud83d\udc40",
        "100 ends in 0! \u2705",
        "<span class='math'>100</span> splits by 10!"
      ]
    }
  ],

  // ── CHALLENGE (5 topics × 3 = 15 questions) ────────────────────────────
  challenge: [

    // --- Topic 1: Prime factorization (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is the prime factorization of <span class='math'>12</span>?",
      choices: ["2 × 6", "3 × 4", "2 × 2 × 3", "2 × 3 × 3"],
      answer: "2 × 2 × 3",
      hints: [
        "Break 12 into tiny prime pieces! \ud83e\udde9",
        "12 = 2 \u00d7 6. But 6 = 2 \u00d7 3.",
        "So 12 = 2 \u00d7 2 \u00d7 3! All prime! \ud83c\udf1f"
      ],
      explanation: [
        "12 = 2 \u00d7 6. \ud83e\udde9",
        "6 = 2 \u00d7 3.",
        "So 12 = <span class='math'>2 \u00d7 2 \u00d7 3</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the prime factorization of <span class='math'>30</span>?",
      choices: ["2 × 15", "2 × 3 × 5", "3 × 10", "5 × 6"],
      answer: "2 × 3 × 5",
      hints: [
        "Break 30 into small prime pieces! \ud83e\udde9",
        "30 = 2 \u00d7 15. And 15 = 3 \u00d7 5.",
        "So 30 = 2 \u00d7 3 \u00d7 5! All prime! \u2b50"
      ],
      explanation: [
        "30 = 2 \u00d7 15. \ud83e\udde9",
        "15 = 3 \u00d7 5.",
        "So 30 = <span class='math'>2 \u00d7 3 \u00d7 5</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the prime factorization of <span class='math'>36</span>?",
      choices: ["2 × 2 × 9", "4 × 9", "2 × 2 × 3 × 3", "6 × 6"],
      answer: "2 × 2 × 3 × 3",
      hints: [
        "Break it down to tiny primes! \ud83e\udde9",
        "36 = 4 \u00d7 9. But 4 = 2\u00d72 and 9 = 3\u00d73.",
        "36 = 2 \u00d7 2 \u00d7 3 \u00d7 3! \ud83c\udf1f"
      ],
      explanation: [
        "36 = 4 \u00d7 9 = (2\u00d72) \u00d7 (3\u00d73). \ud83e\udde9",
        "Now all pieces are prime!",
        "36 = <span class='math'>2 \u00d7 2 \u00d7 3 \u00d7 3</span>!"
      ]
    },

    // --- Topic 2: GCD (greatest common divisor) (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is the GCD (greatest common divisor) of <span class='math'>12</span> and <span class='math'>18</span>?",
      choices: ["2", "3", "6", "9"],
      answer: "6",
      hints: [
        "Find factors that both numbers share! \ud83e\udd1d",
        "12: 1,2,3,4,6,12. 18: 1,2,3,6,9,18.",
        "Both have 1,2,3,6. Biggest = 6! \ud83c\udf1f"
      ],
      explanation: [
        "Factors of 12: 1,2,3,4,6,12. \ud83e\udd1d",
        "Factors of 18: 1,2,3,6,9,18.",
        "Biggest shared factor = <span class='math'>6</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the GCD of <span class='math'>20</span> and <span class='math'>30</span>?",
      choices: ["5", "10", "15", "20"],
      answer: "10",
      hints: [
        "What factors do they share? \ud83e\udd1d",
        "20: 1,2,4,5,10,20. 30: 1,2,3,5,6,10,15,30.",
        "Both have 1,2,5,10. Biggest = 10! \u2b50"
      ],
      explanation: [
        "Factors of 20: 1,2,4,5,10,20. \ud83e\udd1d",
        "Factors of 30: 1,2,3,5,6,10,15,30.",
        "Biggest shared = <span class='math'>10</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is the GCD of <span class='math'>24</span> and <span class='math'>36</span>?",
      choices: ["4", "6", "8", "12"],
      answer: "12",
      hints: [
        "List factors of both numbers! \ud83e\udd1d",
        "24: 1,2,3,4,6,8,12,24. 36: 1,2,3,4,6,9,12,18,36.",
        "Both share 12. That\u2019s the biggest! \ud83c\udf1f"
      ],
      explanation: [
        "Factors of 24: 1,2,3,4,6,8,12,24. \ud83e\udd1d",
        "Factors of 36: 1,2,3,4,6,9,12,18,36.",
        "Biggest shared = <span class='math'>12</span>!"
      ]
    },

    // --- Topic 3: LCM (least common multiple) (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "What is the LCM (least common multiple) of <span class='math'>4</span> and <span class='math'>6</span>?",
      choices: ["8", "12", "18", "24"],
      answer: "12",
      hints: [
        "Skip count by 4: 4, 8, 12, 16\u2026 \ud83d\udc3e",
        "Skip count by 6: 6, 12, 18\u2026 \ud83d\udc3e",
        "12 is in BOTH lists! It\u2019s the smallest match! \ud83c\udf89"
      ],
      explanation: [
        "Count by 4: 4, 8, 12, 16\u2026 \ud83d\udc3e",
        "Count by 6: 6, 12, 18\u2026 \ud83d\udc3e",
        "First match = <span class='math'>12</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the LCM of <span class='math'>3</span> and <span class='math'>5</span>?",
      choices: ["8", "10", "15", "30"],
      answer: "15",
      hints: [
        "Count by 3: 3, 6, 9, 12, 15\u2026 \ud83d\udc3e",
        "Count by 5: 5, 10, 15\u2026 \ud83d\udc3e",
        "15 is in both! That\u2019s the smallest match! \u2b50"
      ],
      explanation: [
        "Count by 3: 3, 6, 9, 12, 15\u2026 \ud83d\udc3e",
        "Count by 5: 5, 10, 15\u2026 \ud83d\udc3e",
        "First match = <span class='math'>15</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "What is the LCM of <span class='math'>6</span> and <span class='math'>8</span>?",
      choices: ["16", "24", "36", "48"],
      answer: "24",
      hints: [
        "Count by 6: 6, 12, 18, 24\u2026 \ud83d\udc3e",
        "Count by 8: 8, 16, 24\u2026 \ud83d\udc3e",
        "24 is in both lists! \ud83c\udf1f"
      ],
      explanation: [
        "Count by 6: 6, 12, 18, 24\u2026 \ud83d\udc3e",
        "Count by 8: 8, 16, 24\u2026 \ud83d\udc3e",
        "First match = <span class='math'>24</span>!"
      ]
    },

    // --- Topic 4: Factor pairs (difficulty 2) ---
    {
      type: "mc",
      difficulty: 2,
      question: "Which is a factor pair of <span class='math'>28</span>?",
      choices: ["3 and 9", "4 and 7", "6 and 5", "8 and 4"],
      answer: "4 and 7",
      hints: [
        "A factor pair times to make the number. \ud83e\udde9",
        "Does 4 \u00d7 7 = 28?",
        "4 \u00d7 7 = 28! Yes! \u2705"
      ],
      explanation: [
        "Two numbers that times to 28. \ud83e\udde9",
        "4 \u00d7 7 = 28! \u2705",
        "<span class='math'>4 and 7</span> is a factor pair of 28!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "List all factor pairs of <span class='math'>24</span>.",
      choices: [
        "(1,24), (2,12), (3,8), (4,6)",
        "(1,24), (2,12), (3,8)",
        "(1,24), (2,12), (4,6)",
        "(1,24), (2,12), (3,8), (4,6), (5,5)"
      ],
      answer: "(1,24), (2,12), (3,8), (4,6)",
      hints: [
        "Find all pairs that times to 24! \ud83e\udde9",
        "1\u00d724, 2\u00d712, 3\u00d78, 4\u00d76. Does 5 work? No!",
        "Four pairs total! \ud83c\udf1f"
      ],
      explanation: [
        "Pairs: 1\u00d724, 2\u00d712, 3\u00d78, 4\u00d76. \ud83e\udde9",
        "5 doesn\u2019t split 24 evenly.",
        "All pairs: <span class='math'>(1,24), (2,12), (3,8), (4,6)</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "How many factor pairs does <span class='math'>16</span> have?",
      choices: ["2", "3", "4", "5"],
      answer: "3",
      hints: [
        "Find pairs that times to 16! \ud83e\udde9",
        "1\u00d716, 2\u00d78, 4\u00d74. That\u2019s it!",
        "3 pairs! Even 4\u00d74 counts as one pair! \ud83c\udf1f"
      ],
      explanation: [
        "1\u00d716, 2\u00d78, 4\u00d74. \ud83e\udde9",
        "No more pairs after that!",
        "16 has <span class='math'>3</span> factor pairs!"
      ]
    },

    // --- Topic 5: Word problems with factors/multiples (difficulty 2-3) ---
    {
      type: "mc",
      difficulty: 2,
      question: "A baker has <span class='math'>24</span> cupcakes to arrange in equal rows. Which of these is NOT a possible number of rows?",
      choices: ["3 rows", "5 rows", "6 rows", "8 rows"],
      answer: "5 rows",
      hints: [
        "The rows must split 24 evenly. \ud83e\uddc1",
        "24 \u00f7 5 = 4 leftover 4. Oops!",
        "5 doesn\u2019t work! There\u2019d be leftovers! \u274c"
      ],
      explanation: [
        "Rows must split 24 with no leftovers. \ud83e\uddc1",
        "24 \u00f7 5 = not a whole number!",
        "<span class='math'>5 rows</span> won\u2019t work!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Two friends run laps. One completes a lap every <span class='math'>4</span> minutes, the other every <span class='math'>6</span> minutes. They start together. When will they next be at the start together?",
      choices: ["8 minutes", "10 minutes", "12 minutes", "24 minutes"],
      answer: "12 minutes",
      hints: [
        "Count by 4: 4, 8, 12\u2026 Count by 6: 6, 12\u2026 \ud83c\udfc3",
        "When do both lists match first?",
        "They both hit 12! They meet at 12 min! \ud83c\udf1f"
      ],
      explanation: [
        "Count by 4: 4, 8, 12\u2026 Count by 6: 6, 12\u2026 \ud83c\udfc3",
        "12 is the first number in both!",
        "They meet again at <span class='math'>12</span> minutes!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "You have <span class='math'>18</span> red marbles and <span class='math'>24</span> blue marbles. You want to divide them into identical groups with no marbles left over. What is the largest number of groups you can make?",
      choices: ["3", "4", "6", "8"],
      answer: "6",
      hints: [
        "Groups must split both 18 and 24 evenly. \ud83d\udd34\ud83d\udd35",
        "What\u2019s the biggest number that fits both?",
        "6 fits into 18 and 24! That\u2019s the most groups! \ud83c\udf89"
      ],
      explanation: [
        "Find the biggest shared factor! \ud83d\udd34\ud83d\udd35",
        "6 goes into 18 (3 times) and 24 (4 times).",
        "You can make <span class='math'>6</span> groups! 3 red + 4 blue each!"
      ]
    }
  ],

  // ── BOSS (10 questions, difficulty 2-3) ─────────────────────────────────
  boss: [
    {
      type: "mc",
      difficulty: 2,
      question: "Factorus roars! Which number is prime?",
      choices: ["27", "29", "33", "39"],
      answer: "29",
      hints: [
        "Try to split each number! \ud83e\udd14",
        "27 = 3\u00d79, 33 = 3\u00d711, 39 = 3\u00d713.",
        "29 can\u2019t be split! It\u2019s prime! \ud83c\udf1f"
      ],
      explanation: [
        "27, 33, and 39 all split by 3. \ud83e\udd14",
        "29 only splits as 1 \u00d7 29.",
        "<span class='math'>29</span> is prime!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Factorus challenges: What is the prime factorization of <span class='math'>40</span>?",
      choices: ["2 × 20", "4 × 10", "2 × 2 × 2 × 5", "2 × 4 × 5"],
      answer: "2 × 2 × 2 × 5",
      hints: [
        "Break 40 into tiny prime pieces! \ud83e\udde9",
        "40 = 2\u00d720 = 2\u00d72\u00d710 = 2\u00d72\u00d72\u00d75.",
        "All pieces are prime now! \u2b50"
      ],
      explanation: [
        "40 = 8 \u00d7 5 = 2\u00d72\u00d72\u00d75. \ud83e\udde9",
        "Every piece is prime!",
        "Answer: <span class='math'>2 \u00d7 2 \u00d7 2 \u00d7 5</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the GCD of <span class='math'>16</span> and <span class='math'>28</span>?",
      choices: ["2", "4", "7", "8"],
      answer: "4",
      hints: [
        "Find factors both numbers share! \ud83e\udd1d",
        "16: 1,2,4,8,16. 28: 1,2,4,7,14,28.",
        "Both have 1,2,4. Biggest = 4! \ud83c\udf1f"
      ],
      explanation: [
        "Factors of 16: 1,2,4,8,16. \ud83e\udd1d",
        "Factors of 28: 1,2,4,7,14,28.",
        "Biggest shared = <span class='math'>4</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "What is the LCM of <span class='math'>5</span> and <span class='math'>8</span>?",
      choices: ["13", "20", "35", "40"],
      answer: "40",
      hints: [
        "Count by 5: 5,10,15,20,25,30,35,40\u2026 \ud83d\udc3e",
        "Count by 8: 8,16,24,32,40\u2026 \ud83d\udc3e",
        "40 is in both! That\u2019s the smallest match! \ud83c\udf89"
      ],
      explanation: [
        "Count by 5: 5,10,15,20,25,30,35,40\u2026 \ud83d\udc3e",
        "Count by 8: 8,16,24,32,40\u2026 \ud83d\udc3e",
        "First match = <span class='math'>40</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "Factorus asks: How many factors does <span class='math'>36</span> have?",
      choices: ["6", "7", "8", "9"],
      answer: "9",
      hints: [
        "Find all pairs: 1\u00d736, 2\u00d718, 3\u00d712, 4\u00d79, 6\u00d76. \ud83e\udde9",
        "List: 1,2,3,4,6,9,12,18,36.",
        "Count them: that\u2019s 9! \u2b50"
      ],
      explanation: [
        "All factors: 1,2,3,4,6,9,12,18,36. \ud83e\udde9",
        "Count them up: 9 total!",
        "36 has <span class='math'>9</span> factors!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Is <span class='math'>51</span> prime or composite?",
      choices: ["Prime", "Composite"],
      answer: "Composite",
      hints: [
        "Try the digit trick for 3! \ud83e\udd14",
        "5 + 1 = 6. Does 3 go into 6?",
        "Yes! 51 = 3 \u00d7 17. It\u2019s composite! \ud83e\udde9"
      ],
      explanation: [
        "Digits: 5 + 1 = 6. 6 splits by 3! \ud83e\udd14",
        "51 = 3 \u00d7 17.",
        "<span class='math'>51</span> is composite!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Factorus guards the gate! What is the LCM of <span class='math'>9</span> and <span class='math'>12</span>?",
      choices: ["18", "24", "36", "72"],
      answer: "36",
      hints: [
        "Count by 9: 9, 18, 27, 36\u2026 \ud83d\udc3e",
        "Count by 12: 12, 24, 36\u2026 \ud83d\udc3e",
        "36 is in both lists! \ud83c\udf1f"
      ],
      explanation: [
        "Count by 9: 9, 18, 27, 36\u2026 \ud83d\udc3e",
        "Count by 12: 12, 24, 36\u2026 \ud83d\udc3e",
        "First match = <span class='math'>36</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 2,
      question: "A number is divisible by <span class='math'>6</span> if it is divisible by both 2 and 3. Which number is divisible by 6?",
      choices: ["22", "33", "42", "55"],
      answer: "42",
      hints: [
        "Must be even AND digits add to a 3-number. \ud83e\udd14",
        "42 is even \u2705. Digits: 4+2 = 6. Splits by 3 \u2705.",
        "42 splits by both! So it splits by 6! \ud83c\udf89"
      ],
      explanation: [
        "42 is even (splits by 2) \u2705. \ud83e\udd14",
        "4 + 2 = 6 (splits by 3) \u2705.",
        "<span class='math'>42</span> splits by 6!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Factorus's riddle: I am the smallest number that is a multiple of both <span class='math'>4</span> and <span class='math'>10</span>. What am I?",
      choices: ["10", "14", "20", "40"],
      answer: "20",
      hints: [
        "Count by 4: 4, 8, 12, 16, 20\u2026 \ud83d\udc3e",
        "Count by 10: 10, 20, 30\u2026 \ud83d\udc3e",
        "20 is in both! That\u2019s the smallest! \ud83c\udf1f"
      ],
      explanation: [
        "Count by 4: 4,8,12,16,20\u2026 Count by 10: 10,20\u2026 \ud83d\udc3e",
        "20 shows up in both lists first!",
        "The answer is <span class='math'>20</span>!"
      ]
    },
    {
      type: "mc",
      difficulty: 3,
      question: "Factorus's final challenge! You have <span class='math'>30</span> apples and <span class='math'>45</span> oranges. You want to make identical fruit baskets with no fruit left over. What is the maximum number of baskets?",
      choices: ["5", "10", "15", "30"],
      answer: "15",
      hints: [
        "Baskets must split both 30 and 45 evenly. \ud83c\udf4e\ud83c\udf4a",
        "What\u2019s the biggest number that fits both?",
        "15 goes into 30 (twice) and 45 (3 times)! \ud83c\udf89"
      ],
      explanation: [
        "Biggest shared factor of 30 and 45! \ud83c\udf4e\ud83c\udf4a",
        "15 baskets: 2 apples + 3 oranges each!",
        "You can make <span class='math'>15</span> baskets!"
      ]
    }
  ]
};
