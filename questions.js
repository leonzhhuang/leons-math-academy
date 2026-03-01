// ============================================================
// Leon's Math Academy Realm — Question Data
// Worlds 0–2 fully populated, worlds 3–14 stubbed
// ============================================================

const LEVEL_TITLES = [
  { level: 1, xp: 0, title: "Math Cub" },
  { level: 2, xp: 200, title: "Number Pup" },
  { level: 3, xp: 500, title: "Problem Solver" },
  { level: 4, xp: 1000, title: "Math Apprentice" },
  { level: 5, xp: 1800, title: "Math Champion" },
  { level: 6, xp: 3000, title: "Puzzle Master" },
  { level: 7, xp: 4500, title: "Crystal Seeker" },
  { level: 8, xp: 6500, title: "Academy Scholar" },
  { level: 9, xp: 9000, title: "Academy Champion" },
  { level: 10, xp: 12000, title: "Grand Math Master" },
];

const WORLDS = [

  // ============================================================
  // WORLD 0 — Number Lair: Place Value & Number Sense
  // ============================================================
  {
    id: 0,
    name: "Number Lair",
    icon: "🔢",
    chapter: "Place Value & Number Sense",
    color: "#E63946",
    bossName: "Numera, the Digit Dragon",
    bossDesc: "A serpent made of shifting numbers",
    pool: {

      // ----------------------------------------------------------
      // TUTORIAL  (15 questions — 5 topics × 3)
      // ----------------------------------------------------------
      tutorial: [

        // ---- Topic 1: Reading Numbers (difficulty 1) ----
        {
          type: "mc",
          difficulty: 1,
          question: "Which of these is the number <span class='math'>three hundred forty-seven</span>?",
          choices: ["374", "347", "734", "473"],
          answer: "347",
          hints: [
            "Three hundred means 3 is first! \u2B50",
            "Forty means 4 tens. Seven means 7 ones!",
            "Put them together: 3, then 4, then 7!"
          ],
          explanation: [
            "Three hundred = 300. \u2705",
            "Forty-seven = 47.",
            "300 + 47 = <span class='math'>347</span>! Great job! \u2B50"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "How do you read the number <span class='math'>215</span>?",
          choices: [
            "Two hundred fifteen",
            "Two hundred fifty-one",
            "Twenty-one five",
            "Two thousand fifteen"
          ],
          answer: "Two hundred fifteen",
          hints: [
            "The 2 is in the hundreds spot! \u2705",
            "The 1 and 5 make fifteen.",
            "Say it: two hundred fifteen!"
          ],
          explanation: [
            "The 2 means two hundred.",
            "The 1 and 5 together make fifteen!",
            "So it\u2019s <span class='math'>two hundred fifteen</span>! \u2B50"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "Which number is <span class='math'>six hundred nine</span>?",
          choices: ["690", "609", "906", "69"],
          answer: "609",
          hints: [
            "Six hundred means 6 goes first!",
            "Nine means 9 ones. But no tens! \ud83e\udd14",
            "Put a 0 in the tens spot: 6-0-9!"
          ],
          explanation: [
            "Six hundred = 600.",
            "Nine = 9 ones (zero tens).",
            "600 + 9 = <span class='math'>609</span>! \u2705"
          ]
        },

        // ---- Topic 2: Place Value (difficulty 1) ----
        {
          type: "mc",
          difficulty: 1,
          question: "In the number <span class='math'>482</span>, what digit is in the <b>tens</b> place?",
          choices: ["4", "8", "2", "48"],
          answer: "8",
          hints: [
            "The ones spot is the last number on the right!",
            "The tens spot is right next to it!",
            "In 482: 2 is ones, 8 is tens, 4 is hundreds!"
          ],
          explanation: [
            "Let\u2019s look: 4 hundreds, 8 tens, 2 ones.",
            "The tens digit is the 8 in the middle!",
            "The answer is <span class='math'>8</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "What is the value of the digit <span class='math'>5</span> in the number <span class='math'>573</span>?",
          choices: ["5", "50", "500", "53"],
          answer: "500",
          hints: [
            "Where is the 5? It\u2019s the first digit!",
            "The first spot in a 3-digit number is hundreds!",
            "5 in the hundreds spot means 500! \ud83c\udf1f"
          ],
          explanation: [
            "The 5 is in the hundreds spot.",
            "Hundreds means we count by 100s!",
            "5 hundreds = <span class='math'>500</span>! \u2B50"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "In <span class='math'>306</span>, what digit is in the <b>ones</b> place?",
          choices: ["3", "0", "6", "30"],
          answer: "6",
          hints: [
            "The ones spot is the very last digit!",
            "Look at 306. What\u2019s at the end?",
            "It\u2019s 6! \ud83c\udf89"
          ],
          explanation: [
            "The ones spot is the last one on the right!",
            "In 306: 6 is ones, 0 is tens, 3 is hundreds.",
            "The ones digit is <span class='math'>6</span>! \u2705"
          ]
        },

        // ---- Topic 3: Comparing Numbers (difficulty 1) ----
        {
          type: "mc",
          difficulty: 1,
          question: "Which symbol makes this true? <span class='math'>458 ___ 485</span>",
          choices: ["&gt;", "&lt;", "=", "None of these"],
          answer: "&lt;",
          hints: [
            "Both start with 4. Look at the tens!",
            "458 has 5 tens. 485 has 8 tens.",
            "5 is less than 8, so 458 is smaller! \ud83d\udc47"
          ],
          explanation: [
            "The hundreds are the same (both 4).",
            "5 tens is less than 8 tens!",
            "So 458 is less than 485: <span class='math'>&lt;</span> \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "Which number is <b>greater</b>: <span class='math'>372</span> or <span class='math'>327</span>?",
          choices: ["372", "327", "They are equal", "Cannot tell"],
          answer: "372",
          hints: [
            "Both start with 3. Check the tens!",
            "372 has 7 tens. 327 has 2 tens.",
            "7 is bigger than 2! \ud83d\udcaa"
          ],
          explanation: [
            "Hundreds are both 3. Look at the tens!",
            "7 tens is more than 2 tens!",
            "<span class='math'>372</span> is the bigger number! \u2B50"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "True or false: <span class='math'>599 &gt; 601</span>",
          choices: ["True", "False"],
          answer: "False",
          hints: [
            "Look at the hundreds first!",
            "599 has 5 hundreds. 601 has 6 hundreds.",
            "5 is less than 6. So 599 is smaller!"
          ],
          explanation: [
            "5 hundreds vs 6 hundreds. 5 is less!",
            "So 599 is less than 601.",
            "The answer is <span class='math'>False</span>! \u2705"
          ]
        },

        // ---- Topic 4: Ordering Numbers (difficulty 1-2) ----
        {
          type: "mc",
          difficulty: 1,
          question: "Put these numbers in order from <b>least to greatest</b>: <span class='math'>45, 29, 63</span>",
          choices: [
            "29, 45, 63",
            "63, 45, 29",
            "45, 29, 63",
            "29, 63, 45"
          ],
          answer: "29, 45, 63",
          hints: [
            "Find the smallest number first! \ud83d\udd0d",
            "29 is the smallest. 63 is the biggest!",
            "Smallest to biggest: 29, 45, 63!"
          ],
          explanation: [
            "29 is less than 45. 45 is less than 63!",
            "Least to greatest = smallest first!",
            "The order is <span class='math'>29, 45, 63</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Which list shows numbers from <b>greatest to least</b>? <span class='math'>312, 321, 213</span>",
          choices: [
            "213, 312, 321",
            "321, 312, 213",
            "312, 213, 321",
            "321, 213, 312"
          ],
          answer: "321, 312, 213",
          hints: [
            "Greatest to least = biggest first! \ud83d\udcaa",
            "321 and 312 both start with 3. 213 starts with 2.",
            "321 is bigger than 312. 213 is the smallest!"
          ],
          explanation: [
            "321 is the biggest. It has 3 hundreds and 2 tens!",
            "312 is next. It has 3 hundreds and 1 ten.",
            "213 is smallest. Order: <span class='math'>321, 312, 213</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Which number comes right <b>after</b> <span class='math'>499</span>?",
          choices: ["500", "498", "4910", "409"],
          answer: "500",
          hints: [
            "After means one more!",
            "499 + 1 = ? \ud83e\udd14",
            "All the 9s flip to 0 and we get 500!"
          ],
          explanation: [
            "Add 1 to 499!",
            "9 + 1 = 10! Carry it over!",
            "We get <span class='math'>500</span>! \ud83c\udf89"
          ]
        },

        // ---- Topic 5: Rounding Numbers (difficulty 2) ----
        {
          type: "mc",
          difficulty: 2,
          question: "Round <span class='math'>67</span> to the nearest <b>ten</b>.",
          choices: ["60", "70", "65", "80"],
          answer: "70",
          hints: [
            "Look at the ones digit. Is it 5 or more?",
            "The ones digit is 7. That\u2019s big! \ud83d\udcaa",
            "5 or more means round up to the next ten!"
          ],
          explanation: [
            "67 is between 60 and 70.",
            "The 7 is big (5 or more), so round UP!",
            "67 rounds to <span class='math'>70</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Round <span class='math'>432</span> to the nearest <b>hundred</b>.",
          choices: ["400", "500", "430", "440"],
          answer: "400",
          hints: [
            "To round to hundreds, look at the tens digit!",
            "The tens digit is 3. That\u2019s small!",
            "Less than 5 means round DOWN! \ud83d\udc47"
          ],
          explanation: [
            "432 is between 400 and 500.",
            "The 3 is small (less than 5), so round DOWN!",
            "432 rounds to <span class='math'>400</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Round <span class='math'>850</span> to the nearest <b>hundred</b>.",
          choices: ["800", "900", "850", "860"],
          answer: "900",
          hints: [
            "Look at the tens digit: it\u2019s 5!",
            "When it\u2019s exactly 5, we round UP!",
            "850 rounds up to the next hundred!"
          ],
          explanation: [
            "850 is between 800 and 900.",
            "The tens digit is 5. Round UP! \u2B06\uFE0F",
            "850 rounds to <span class='math'>900</span>! \u2705"
          ]
        }
      ],

      // ----------------------------------------------------------
      // CHALLENGE  (15 questions — 5 topics × 3)
      // ----------------------------------------------------------
      challenge: [

        // ---- Topic 1: Expanded Form (difficulty 2) ----
        {
          type: "mc",
          difficulty: 2,
          question: "What is the expanded form of <span class='math'>534</span>?",
          choices: [
            "500 + 30 + 4",
            "50 + 30 + 4",
            "500 + 3 + 4",
            "5 + 3 + 4"
          ],
          answer: "500 + 30 + 4",
          hints: [
            "Break it into hundreds, tens, and ones!",
            "5 hundreds = 500. 3 tens = 30. 4 ones = 4.",
            "Add them up: 500 + 30 + 4! \ud83e\udde9"
          ],
          explanation: [
            "The 5 means 500.",
            "The 3 means 30. The 4 means 4!",
            "Expanded form: <span class='math'>500 + 30 + 4</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Which number equals <span class='math'>700 + 60 + 8</span>?",
          choices: ["768", "786", "678", "876"],
          answer: "768",
          hints: [
            "700 means 7 goes in the hundreds spot!",
            "60 means 6 goes in the tens spot!",
            "8 goes in the ones spot. Squish them together! \ud83e\udde9"
          ],
          explanation: [
            "7 hundreds, 6 tens, 8 ones.",
            "Put them together: 7-6-8!",
            "The number is <span class='math'>768</span>! \u2B50"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What is the expanded form of <span class='math'>205</span>?",
          choices: [
            "200 + 5",
            "200 + 50",
            "20 + 5",
            "200 + 0 + 50"
          ],
          answer: "200 + 5",
          hints: [
            "The tens spot has a 0. Zero means nothing there!",
            "We have 2 hundreds and 5 ones.",
            "So it\u2019s just 200 + 5! Easy! \ud83c\udf1f"
          ],
          explanation: [
            "205 = 2 hundreds + 0 tens + 5 ones.",
            "0 tens means we skip that part!",
            "Expanded form: <span class='math'>200 + 5</span>! \u2705"
          ]
        },

        // ---- Topic 2: Skip Counting (difficulty 1-2) ----
        {
          type: "mc",
          difficulty: 1,
          question: "What comes next when counting by <b>5s</b>? <span class='math'>15, 20, 25, ___</span>",
          choices: ["26", "28", "30", "35"],
          answer: "30",
          hints: [
            "We add 5 each time! \u270B",
            "25 + 5 = ? Think about it!",
            "25 + 5 = 30! You got this!"
          ],
          explanation: [
            "Counting by 5s means +5 each time!",
            "15, 20, 25... next is 25 + 5!",
            "The answer is <span class='math'>30</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What comes next when counting by <b>10s</b>? <span class='math'>340, 350, 360, ___</span>",
          choices: ["361", "365", "370", "400"],
          answer: "370",
          hints: [
            "We add 10 each time! \ud83d\udd1f",
            "360 + 10 = ?",
            "360 + 10 = 370!"
          ],
          explanation: [
            "Counting by 10s: add 10 each time!",
            "360 + 10 = 370.",
            "The next number is <span class='math'>370</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Fill in the blank: <span class='math'>12, 14, 16, ___, 20</span> (counting by 2s)",
          choices: ["17", "18", "19", "22"],
          answer: "18",
          hints: [
            "We add 2 each time! \u270C\uFE0F",
            "16 + 2 = ?",
            "16 + 2 = 18! And 18 + 2 = 20! \u2705"
          ],
          explanation: [
            "Counting by 2s: add 2 each time!",
            "16 + 2 = 18.",
            "The missing number is <span class='math'>18</span>! \u2B50"
          ]
        },

        // ---- Topic 3: Even/Odd Numbers (difficulty 1) ----
        {
          type: "mc",
          difficulty: 1,
          question: "Is <span class='math'>47</span> even or odd?",
          choices: ["Even", "Odd"],
          answer: "Odd",
          hints: [
            "Look at the last digit!",
            "The last digit is 7.",
            "1, 3, 5, 7, 9 are odd numbers! \ud83e\uddd0"
          ],
          explanation: [
            "Check the last digit: it\u2019s 7!",
            "7 is odd. You can\u2019t split it in half evenly!",
            "<span class='math'>47</span> is odd! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "Which of these numbers is <b>even</b>?",
          choices: ["33", "51", "76", "89"],
          answer: "76",
          hints: [
            "Even numbers end in 0, 2, 4, 6, or 8!",
            "Check the last digit of each number.",
            "76 ends in 6. That\u2019s even! \ud83c\udf89"
          ],
          explanation: [
            "33 ends in 3 (odd!). 51 ends in 1 (odd!). 89 ends in 9 (odd!).",
            "76 ends in 6. You CAN split 6 evenly!",
            "The even number is <span class='math'>76</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "If you add two odd numbers, is the result even or odd? Try <span class='math'>3 + 5</span>.",
          choices: ["Even", "Odd"],
          answer: "Even",
          hints: [
            "3 + 5 = 8. Is 8 even or odd? \ud83e\udd14",
            "8 ends in 8. That\u2019s even!",
            "Odd + odd always makes even! Cool! \ud83c\udf1f"
          ],
          explanation: [
            "3 + 5 = 8.",
            "8 is even! It ends in 8.",
            "Odd + Odd = <span class='math'>Even</span>. It always works! \u2B50"
          ]
        },

        // ---- Topic 4: Number Patterns (difficulty 2) ----
        {
          type: "mc",
          difficulty: 2,
          question: "What is the next number? <span class='math'>2, 4, 8, 16, ___</span>",
          choices: ["18", "20", "24", "32"],
          answer: "32",
          hints: [
            "Look! Each number gets doubled! \ud83d\udd2e",
            "2 doubled is 4. 4 doubled is 8. 8 doubled is 16!",
            "16 doubled is... think big!"
          ],
          explanation: [
            "The trick: double it each time! \u00d72!",
            "2 \u2192 4 \u2192 8 \u2192 16 \u2192 ?",
            "16 \u00d7 2 = <span class='math'>32</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What number is missing? <span class='math'>10, 20, ___, 40, 50</span>",
          choices: ["25", "30", "35", "15"],
          answer: "30",
          hints: [
            "Each number goes up by the same amount!",
            "20 take away 10 = 10. So we add 10!",
            "20 + 10 = 30! \ud83c\udfaf"
          ],
          explanation: [
            "Each number is 10 more!",
            "10, 20, ?, 40, 50. The gap is 10!",
            "20 + 10 = <span class='math'>30</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What comes next? <span class='math'>100, 95, 90, 85, ___</span>",
          choices: ["75", "80", "84", "70"],
          answer: "80",
          hints: [
            "The numbers are going down! By how much? \ud83d\udc47",
            "100 take away 95 = 5. We take away 5 each time!",
            "85 take away 5 = ?"
          ],
          explanation: [
            "We take away 5 each time!",
            "100, 95, 90, 85...",
            "85 \u2212 5 = <span class='math'>80</span>! \u2705"
          ]
        },

        // ---- Topic 5: Word Problems with Numbers (difficulty 2) ----
        {
          type: "mc",
          difficulty: 2,
          question: "A library has <span class='math'>482</span> books. A school has <span class='math'>478</span> books. Which place has <b>more</b> books?",
          choices: [
            "The library",
            "The school",
            "They have the same",
            "Cannot tell"
          ],
          answer: "The library",
          hints: [
            "Compare 482 and 478! \ud83d\udcda",
            "Both start with 4 hundreds. Check the tens!",
            "482 has 8 tens. 478 has 7 tens. 8 is more!"
          ],
          explanation: [
            "Hundreds are the same! Look at tens!",
            "8 tens beats 7 tens. 482 is bigger!",
            "<span class='math'>The library</span> has more books! \ud83d\udcda"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Max has a number that has <span class='math'>6</span> hundreds, <span class='math'>0</span> tens, and <span class='math'>3</span> ones. What is Max's number?",
          answer: "603",
          hints: [
            "6 hundreds = 600. That\u2019s a lot!",
            "0 tens = nothing in the middle. 3 ones = 3.",
            "600 + 0 + 3 = ? \ud83e\udd14"
          ],
          explanation: [
            "6 hundreds makes 600. \u2705",
            "0 tens, then 3 ones!",
            "600 + 3 = <span class='math'>603</span>! \u2B50"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Zara is thinking of a number between <span class='math'>350</span> and <span class='math'>360</span>. It is an even number with a ones digit greater than 5. What is Zara's number?",
          choices: ["352", "356", "357", "358"],
          answer: "358",
          hints: [
            "The number is between 350 and 360! \ud83d\udd0d",
            "It must be even AND end in a digit bigger than 5!",
            "Even numbers end in 0, 2, 4, 6, or 8. Bigger than 5: 6 or 8. Try 358!"
          ],
          explanation: [
            "Between 350 and 360, even ones: 352, 354, 356, 358.",
            "Last digit must be bigger than 5! That\u2019s 6 or 8.",
            "The answer is <span class='math'>358</span>! \ud83c\udf89"
          ]
        }
      ],

      // ----------------------------------------------------------
      // BOSS  (10 questions — mix of all topics, difficulty 2-3)
      // ----------------------------------------------------------
      boss: [
        {
          type: "mc",
          difficulty: 2,
          question: "Numera scrambled a number! The expanded form is <span class='math'>400 + 70 + 6</span>. What number is it?",
          choices: ["476", "467", "746", "674"],
          answer: "476",
          hints: [
            "400 means 4 hundreds!",
            "70 means 7 tens!",
            "6 means 6 ones. Smash them together! \ud83d\udc8e"
          ],
          explanation: [
            "4 hundreds, 7 tens, 6 ones!",
            "Put them together: 4-7-6!",
            "The number is <span class='math'>476</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Which number is the <b>greatest</b>? <span class='math'>589, 598, 895, 859</span>",
          choices: ["589", "598", "895", "859"],
          answer: "895",
          hints: [
            "Check the hundreds first! \ud83d\udd0d",
            "895 and 859 have 8 hundreds. That\u2019s the most!",
            "895 vs 859: 9 tens beats 5 tens! \ud83d\udcaa"
          ],
          explanation: [
            "8 hundreds is bigger than 5 hundreds!",
            "895 vs 859: 9 tens wins!",
            "The greatest is <span class='math'>895</span>! \ud83c\udfc6"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Round <span class='math'>465</span> to the nearest ten.",
          answer: "470",
          hints: [
            "Look at the ones digit: it\u2019s 5!",
            "When it\u2019s 5, we round UP! \u2B06\uFE0F",
            "465 rounds up to 470!"
          ],
          explanation: [
            "465 is between 460 and 470.",
            "The 5 means round UP!",
            "<span class='math'>465</span> rounds to <span class='math'>470</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Numera says: 'My number has a 9 in the tens place and is between <span class='math'>190</span> and <span class='math'>200</span>.' Which could it be?",
          choices: ["189", "192", "195", "199"],
          answer: "195",
          hints: [
            "Between 190 and 200: that\u2019s 191 to 199!",
            "We need a 9 in the tens spot!",
            "All numbers 190\u2013199 have 9 in the tens! Pick <span class='math'>195</span>! \ud83c\udfaf"
          ],
          explanation: [
            "Numbers between 190 and 200: 191 to 199.",
            "All of them have 9 in the tens spot!",
            "The answer is <span class='math'>195</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 3,
          question: "Which number sentence is <b>true</b>?",
          choices: [
            "345 > 354",
            "672 < 627",
            "498 < 500",
            "811 = 818"
          ],
          answer: "498 < 500",
          hints: [
            "Check each one! Is it true or false? \ud83e\uddd0",
            "345 > 354? No way! 345 is smaller!",
            "498 < 500? Yes! 4 hundreds is less than 5!"
          ],
          explanation: [
            "345 > 354? Nope! 345 is smaller. \u274c",
            "672 < 627? Nope! 672 is bigger. \u274c 811 = 818? Nope! \u274c",
            "498 < 500? YES! <span class='math'>498 &lt; 500</span> is true! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What comes next? <span class='math'>250, 300, 350, 400, ___</span>",
          choices: ["410", "425", "450", "500"],
          answer: "450",
          hints: [
            "How much do we add each time? \ud83e\udd14",
            "300 take away 250 = 50. We add 50!",
            "400 + 50 = ?"
          ],
          explanation: [
            "We add 50 each time!",
            "250, 300, 350, 400...",
            "400 + 50 = <span class='math'>450</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 3,
          question: "Numera hid three digits: <span class='math'>8, 3, 6</span>. Arrange them to make the <b>largest</b> possible three-digit number.",
          answer: "863",
          hints: [
            "Put the biggest digit first! \ud83d\udcaa",
            "8 is the biggest! Then 6, then 3.",
            "8 in hundreds, 6 in tens, 3 in ones!"
          ],
          explanation: [
            "Biggest to smallest: 8, 6, 3.",
            "8 hundreds, 6 tens, 3 ones!",
            "The largest number is <span class='math'>863</span>! \ud83c\udfc6"
          ]
        },
        {
          type: "mc",
          difficulty: 3,
          question: "Numera asks: 'I'm an odd number between <span class='math'>720</span> and <span class='math'>730</span>. My ones digit is greater than my tens digit. What am I?'",
          choices: ["721", "723", "725", "729"],
          answer: "729",
          hints: [
            "Odd numbers: 721, 723, 725, 727, 729!",
            "The tens digit is 2 for all of them!",
            "Ones must be bigger than 2! 9 is the biggest! \ud83c\udf1f"
          ],
          explanation: [
            "Odd numbers between 720 and 730: 721, 723, 725, 727, 729.",
            "Tens = 2. Which ones are bigger than 2? 3, 5, 7, 9!",
            "The answer is <span class='math'>729</span> (9 is the biggest)! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 3,
          question: "How many even numbers are there between <span class='math'>11</span> and <span class='math'>21</span> (not including 11 and 21)?",
          choices: ["3", "4", "5", "6"],
          answer: "4",
          hints: [
            "List the numbers between 11 and 21! \ud83d\udcdd",
            "12, 13, 14, 15, 16, 17, 18, 19, 20.",
            "Even ones: 12, 14, 16, 18. Count them!"
          ],
          explanation: [
            "Numbers between 11 and 21: 12 to 20.",
            "Even ones: 12, 14, 16, 18!",
            "That\u2019s <span class='math'>4</span> even numbers! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 3,
          question: "Numera's final challenge: What is <span class='math'>800 + 90 + 7</span>?",
          answer: "897",
          hints: [
            "Put the hundreds, tens, and ones together! \ud83e\udde9",
            "800 + 90 = 890.",
            "890 + 7 = 897!"
          ],
          explanation: [
            "8 hundreds, 9 tens, 7 ones!",
            "800 + 90 = 890. Then add 7!",
            "800 + 90 + 7 = <span class='math'>897</span>! You beat Numera! \ud83c\udfc6"
          ]
        }
      ]
    }
  },

  // ============================================================
  // WORLD 1 — Addition Alcove: Addition
  // ============================================================
  {
    id: 1,
    name: "Addition Alcove",
    icon: "➕",
    chapter: "Addition",
    color: "#FF6B35",
    bossName: "Addix, the Sum Guardian",
    bossDesc: "A creature that grows stronger with each number it absorbs",
    pool: {

      // ----------------------------------------------------------
      // TUTORIAL  (15 questions — 5 topics × 3)
      // ----------------------------------------------------------
      tutorial: [

        // ---- Topic 1: Single-digit Addition (difficulty 1) ----
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>3 + 5</span>?",
          answer: "8",
          hints: [
            "Start at 3 and count up 5 more! \u261d\uFE0F",
            "3... 4, 5, 6, 7, 8!",
            "You land on 8! Think: \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e + \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e = 8!"
          ],
          explanation: [
            "Start at 3. Count up 5 more!",
            "4, 5, 6, 7, 8!",
            "<span class='math'>3 + 5 = 8</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>7 + 6</span>?",
          answer: "13",
          hints: [
            "Try making a 10 first! 7 + 3 = 10. \ud83c\udfaf",
            "You used 3 from the 6. That leaves 3!",
            "10 + 3 = 13!"
          ],
          explanation: [
            "Break 6 into 3 + 3!",
            "7 + 3 = 10. Then 10 + 3 more!",
            "10 + 3 = <span class='math'>13</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "What is <span class='math'>9 + 4</span>?",
          choices: ["11", "12", "13", "14"],
          answer: "13",
          hints: [
            "9 is SO close to 10! Let\u2019s make 10! \ud83c\udfaf",
            "Take 1 from the 4. Now: 9 + 1 = 10!",
            "You have 3 left. 10 + 3 = 13!"
          ],
          explanation: [
            "Give 1 from the 4 to the 9. Now it\u2019s 10!",
            "You have 3 left over.",
            "10 + 3 = <span class='math'>13</span>! \u2705"
          ]
        },

        // ---- Topic 2: Adding with Zero and Doubles (difficulty 1) ----
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>8 + 0</span>?",
          answer: "8",
          hints: [
            "Adding zero means nothing extra! \ud83e\udd37",
            "Think: 8 \ud83c\udf6a cookies + 0 more cookies?",
            "Still 8 cookies! Yum!"
          ],
          explanation: [
            "Any number plus zero stays the same!",
            "8 + 0 = 8. Nothing changes!",
            "<span class='math'>8 + 0 = 8</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>6 + 6</span>?",
          answer: "12",
          hints: [
            "Same number twice! That\u2019s a double! \ud83c\udfb2\ud83c\udfb2",
            "Think of two hands with 6 fingers up!",
            "6 + 6 = 12!"
          ],
          explanation: [
            "6 + 6 is a double!",
            "Double 6 = 12!",
            "<span class='math'>6 + 6 = 12</span>! \u2B50"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "What is <span class='math'>7 + 7</span>?",
          choices: ["12", "13", "14", "15"],
          answer: "14",
          hints: [
            "Same number twice! It\u2019s a double! \ud83c\udfb2\ud83c\udfb2",
            "7 doubled means 7 + 7!",
            "7 + 7 = 14!"
          ],
          explanation: [
            "7 + 7 is a double!",
            "Double 7 = 14!",
            "<span class='math'>7 + 7 = 14</span>! \u2705"
          ]
        },

        // ---- Topic 3: Two-digit Addition, no regrouping (difficulty 1) ----
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>23 + 14</span>?",
          answer: "37",
          hints: [
            "Add the ones first: 3 + 4 = 7! \u261d\uFE0F",
            "Add the tens: 2 + 1 = 3!",
            "Put them together: 37!"
          ],
          explanation: [
            "Ones: 3 + 4 = 7.",
            "Tens: 20 + 10 = 30.",
            "30 + 7 = <span class='math'>37</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>41 + 25</span>?",
          answer: "66",
          hints: [
            "Add the ones: 1 + 5 = 6!",
            "Add the tens: 4 + 2 = 6!",
            "The answer is 66! Same digits! \ud83c\udf1f"
          ],
          explanation: [
            "Ones: 1 + 5 = 6.",
            "Tens: 40 + 20 = 60.",
            "60 + 6 = <span class='math'>66</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "What is <span class='math'>52 + 36</span>?",
          choices: ["86", "88", "78", "98"],
          answer: "88",
          hints: [
            "Add ones: 2 + 6 = 8!",
            "Add tens: 5 + 3 = 8!",
            "The answer is 88! Double 8s! \ud83c\udf1f"
          ],
          explanation: [
            "Ones: 2 + 6 = 8.",
            "Tens: 50 + 30 = 80.",
            "80 + 8 = <span class='math'>88</span>! \u2705"
          ]
        },

        // ---- Topic 4: Two-digit Addition with regrouping (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>47 + 36</span>?",
          answer: "83",
          hints: [
            "Add ones: 7 + 6 = 13. That\u2019s more than 9! \ud83d\ude2e",
            "Write the 3. Carry the 1 to the tens!",
            "Tens: 4 + 3 + 1 = 8. Answer: 83!"
          ],
          explanation: [
            "Ones: 7 + 6 = 13. Write 3, carry 1!",
            "Tens: 4 + 3 + 1 = 8.",
            "<span class='math'>47 + 36 = 83</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>58 + 27</span>?",
          answer: "85",
          hints: [
            "Ones: 8 + 7 = 15. Carry the 1! \u261d\uFE0F",
            "Tens: 5 + 2 + 1 = 8!",
            "Answer: 85!"
          ],
          explanation: [
            "Ones: 8 + 7 = 15. Write 5, carry 1!",
            "Tens: 5 + 2 + 1 = 8.",
            "<span class='math'>58 + 27 = 85</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What is <span class='math'>69 + 25</span>?",
          choices: ["84", "94", "104", "89"],
          answer: "94",
          hints: [
            "Ones: 9 + 5 = 14. Carry the 1! \u261d\uFE0F",
            "Tens: 6 + 2 + 1 = 9!",
            "Answer: 94!"
          ],
          explanation: [
            "Ones: 9 + 5 = 14. Write 4, carry 1!",
            "Tens: 6 + 2 + 1 = 9.",
            "<span class='math'>69 + 25 = 94</span>! \u2705"
          ]
        },

        // ---- Topic 5: Three-digit Addition (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>245 + 132</span>?",
          answer: "377",
          hints: [
            "Add ones: 5 + 2 = 7! \u261d\uFE0F",
            "Add tens: 4 + 3 = 7!",
            "Add hundreds: 2 + 1 = 3. Answer: 377!"
          ],
          explanation: [
            "Ones: 5 + 2 = 7.",
            "Tens: 4 + 3 = 7. Hundreds: 2 + 1 = 3.",
            "<span class='math'>245 + 132 = 377</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>367 + 218</span>?",
          answer: "585",
          hints: [
            "Ones: 7 + 8 = 15. Carry the 1! \u261d\uFE0F",
            "Tens: 6 + 1 + 1 = 8!",
            "Hundreds: 3 + 2 = 5. Answer: 585!"
          ],
          explanation: [
            "Ones: 7 + 8 = 15. Write 5, carry 1!",
            "Tens: 6 + 1 + 1 = 8. Hundreds: 3 + 2 = 5.",
            "<span class='math'>367 + 218 = 585</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What is <span class='math'>459 + 326</span>?",
          choices: ["775", "785", "685", "795"],
          answer: "785",
          hints: [
            "Ones: 9 + 6 = 15. Carry the 1! \u261d\uFE0F",
            "Tens: 5 + 2 + 1 = 8!",
            "Hundreds: 4 + 3 = 7. Answer: 785!"
          ],
          explanation: [
            "Ones: 9 + 6 = 15. Write 5, carry 1!",
            "Tens: 5 + 2 + 1 = 8. Hundreds: 4 + 3 = 7.",
            "<span class='math'>459 + 326 = 785</span>! \u2705"
          ]
        }
      ],

      // ----------------------------------------------------------
      // CHALLENGE  (15 questions — 5 topics × 3)
      // ----------------------------------------------------------
      challenge: [

        // ---- Topic 1: Adding Multiple Numbers (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>4 + 7 + 6</span>?",
          answer: "17",
          hints: [
            "Look for friends that make 10! 4 + 6 = 10! \ud83e\udd1d",
            "Now add 7: 10 + 7 = 17!",
            "Finding 10s makes adding easier! \ud83e\udde0"
          ],
          explanation: [
            "Smart trick: 4 + 6 = 10! \ud83c\udfaf",
            "10 + 7 = 17!",
            "<span class='math'>4 + 7 + 6 = 17</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>5 + 8 + 5</span>?",
          answer: "18",
          hints: [
            "Find the pair that makes 10! 5 + 5 = 10! \ud83e\udd1d",
            "10 + 8 = 18!",
            "Doubles and tens are super helpers!"
          ],
          explanation: [
            "5 + 5 = 10! A double! \ud83c\udfaf",
            "10 + 8 = 18!",
            "<span class='math'>5 + 8 + 5 = 18</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What is <span class='math'>3 + 9 + 7 + 1</span>?",
          choices: ["18", "19", "20", "21"],
          answer: "20",
          hints: [
            "Find pairs that make 10! \ud83d\udd0d",
            "3 + 7 = 10! And 9 + 1 = 10!",
            "10 + 10 = 20! Two tens! \ud83c\udf89"
          ],
          explanation: [
            "Smart pairs: 3 + 7 = 10 and 9 + 1 = 10!",
            "10 + 10 = 20!",
            "<span class='math'>3 + 9 + 7 + 1 = 20</span>! \u2705"
          ]
        },

        // ---- Topic 2: Addition Properties (difficulty 2) ----
        {
          type: "mc",
          difficulty: 2,
          question: "If <span class='math'>8 + 5 = 13</span>, what is <span class='math'>5 + 8</span>?",
          choices: ["12", "13", "14", "15"],
          answer: "13",
          hints: [
            "Does the order matter when you add? \ud83e\udd14",
            "8 + 5 and 5 + 8 use the same numbers!",
            "You can add in any order! Same answer!"
          ],
          explanation: [
            "You can swap the numbers when you add!",
            "8 + 5 = 5 + 8. Same thing!",
            "<span class='math'>5 + 8 = 13</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Which shows the <b>associative property</b> of addition?",
          choices: [
            "(2 + 3) + 4 = 2 + (3 + 4)",
            "2 + 3 = 3 + 2",
            "5 + 0 = 5",
            "2 + 3 = 5"
          ],
          answer: "(2 + 3) + 4 = 2 + (3 + 4)",
          hints: [
            "This is about grouping numbers! \ud83e\udd17",
            "You can group them any way you want!",
            "(2 + 3) + 4 = 5 + 4 = 9. And 2 + (3 + 4) = 2 + 7 = 9. Same!"
          ],
          explanation: [
            "You can group numbers any way!",
            "(2 + 3) + 4 = 5 + 4 = 9.",
            "2 + (3 + 4) = 2 + 7 = 9. Same answer! <span class='math'>(2 + 3) + 4 = 2 + (3 + 4)</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Fill in the blank using the commutative property: <span class='math'>15 + 23 = ___ + 15</span>",
          choices: ["15", "23", "38", "8"],
          answer: "23",
          hints: [
            "You can swap the numbers when you add!",
            "15 + 23 is the same as 23 + 15!",
            "The blank is 23! \ud83c\udfaf"
          ],
          explanation: [
            "You can flip the order!",
            "15 + 23 = 23 + 15.",
            "The blank is <span class='math'>23</span>! \u2705"
          ]
        },

        // ---- Topic 3: Mental Math Strategies (difficulty 2) ----
        {
          type: "mc",
          difficulty: 2,
          question: "Use mental math to add <span class='math'>38 + 47</span>. What strategy helps?",
          choices: [
            "Round 38 to 40, add 47, subtract 2 → 85",
            "Round 38 to 40, add 47, add 2 → 89",
            "Just guess → 90",
            "Round both to 40 and 50 → 90"
          ],
          answer: "Round 38 to 40, add 47, subtract 2 → 85",
          hints: [
            "38 is close to 40! Round up by 2! \ud83e\udde0",
            "40 + 47 = 87. But we added 2 extra!",
            "Take away the extra 2: 87 \u2212 2 = 85!"
          ],
          explanation: [
            "Round 38 up to 40 (added 2 extra).",
            "40 + 47 = 87.",
            "Take back 2: 87 \u2212 2 = <span class='math'>85</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Use mental math: <span class='math'>99 + 56</span>. (Hint: 99 is close to 100!)",
          answer: "155",
          hints: [
            "99 is just 1 less than 100! So close! \ud83e\udde0",
            "100 + 56 = 156. Easy!",
            "But we added 1 extra. Take it back: 156 \u2212 1 = 155!"
          ],
          explanation: [
            "Think: 99 is almost 100!",
            "100 + 56 = 156.",
            "156 \u2212 1 = <span class='math'>155</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Break apart to add: <span class='math'>26 + 37</span>. Try breaking 37 into 30 + 7.",
          answer: "63",
          hints: [
            "Break 37 into 30 and 7! \ud83e\udde9",
            "26 + 30 = 56!",
            "56 + 7 = 63! You did it!"
          ],
          explanation: [
            "Break 37 into 30 + 7.",
            "26 + 30 = 56.",
            "56 + 7 = <span class='math'>63</span>! \u2705"
          ]
        },

        // ---- Topic 4: Missing Addend (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "Find the missing number: <span class='math'>___ + 7 = 15</span>",
          answer: "8",
          hints: [
            "What plus 7 makes 15? \ud83e\udd14",
            "Think backwards! 15 take away 7 = ?",
            "15 \u2212 7 = 8!"
          ],
          explanation: [
            "We need: ? + 7 = 15.",
            "Take away: 15 \u2212 7 = 8!",
            "<span class='math'>8</span> + 7 = 15! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Find the missing number: <span class='math'>24 + ___ = 51</span>",
          answer: "27",
          hints: [
            "24 + what = 51? \ud83e\udd14",
            "How far is it from 24 to 51?",
            "51 take away 24 = 27!"
          ],
          explanation: [
            "We need: 24 + ? = 51.",
            "Take away: 51 \u2212 24 = 27!",
            "<span class='math'>27</span> is the missing number! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What goes in the blank? <span class='math'>___ + 35 = 100</span>",
          choices: ["55", "65", "75", "45"],
          answer: "65",
          hints: [
            "What plus 35 makes 100? \ud83e\udd14",
            "100 take away 35 = ?",
            "100 \u2212 35 = 65!"
          ],
          explanation: [
            "We need: ? + 35 = 100.",
            "100 take away 35 = 65!",
            "<span class='math'>65</span> + 35 = 100! \u2705"
          ]
        },

        // ---- Topic 5: Word Problems (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "Mia picked <span class='math'>28</span> apples on Monday and <span class='math'>35</span> apples on Tuesday. How many apples did she pick in all?",
          answer: "63",
          hints: [
            "Add Monday\u2019s and Tuesday\u2019s apples! \ud83c\udf4e",
            "28 + 35 = ?",
            "8 + 5 = 13. Carry the 1! 2 + 3 + 1 = 6. Answer: 63!"
          ],
          explanation: [
            "Total apples = 28 + 35!",
            "Ones: 8 + 5 = 13, carry 1! Tens: 2 + 3 + 1 = 6.",
            "Mia picked <span class='math'>63</span> apples! \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "A bookshelf has <span class='math'>147</span> books on the top shelf and <span class='math'>236</span> on the bottom shelf. How many books are there altogether?",
          answer: "383",
          hints: [
            "Add the top and bottom! \ud83d\udcda",
            "147 + 236. Ones: 7 + 6 = 13, carry 1!",
            "Tens: 4 + 3 + 1 = 8. Hundreds: 1 + 2 = 3. Answer: 383!"
          ],
          explanation: [
            "147 + 236!",
            "Ones: 13, carry 1! Tens: 8. Hundreds: 3.",
            "Total: <span class='math'>383</span> books! \ud83d\udcda"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Leo read <span class='math'>45</span> pages on Saturday, <span class='math'>32</span> pages on Sunday, and <span class='math'>18</span> pages on Monday. How many pages did he read in all?",
          choices: ["85", "90", "95", "100"],
          answer: "95",
          hints: [
            "Add all three days! \ud83d\udcd6",
            "45 + 32 = 77. Then 77 + 18 = ?",
            "77 + 18 = 95!"
          ],
          explanation: [
            "First: 45 + 32 = 77.",
            "Then: 77 + 18 = 95!",
            "Leo read <span class='math'>95</span> pages! Great reader! \ud83d\udcda"
          ]
        }
      ],

      // ----------------------------------------------------------
      // BOSS  (10 questions — mix of all topics, difficulty 2-3)
      // ----------------------------------------------------------
      boss: [
        {
          type: "numeric",
          difficulty: 2,
          question: "Addix roars: 'Add <span class='math'>48 + 35</span> before I absorb them!'",
          answer: "83",
          hints: [
            "Quick! 8 + 5 = 13. Carry the 1! \u26a1",
            "4 + 3 + 1 = 8!",
            "Answer: 83! You\u2019re fast!"
          ],
          explanation: [
            "Ones: 8 + 5 = 13. Write 3, carry 1!",
            "Tens: 4 + 3 + 1 = 8.",
            "<span class='math'>48 + 35 = 83</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Addix challenges you: <span class='math'>256 + 389</span> = ?",
          answer: "645",
          hints: [
            "Ones: 6 + 9 = 15. Carry the 1! \u261d\uFE0F",
            "Tens: 5 + 8 + 1 = 14. Carry the 1!",
            "Hundreds: 2 + 3 + 1 = 6!"
          ],
          explanation: [
            "Ones: 6 + 9 = 15. Write 5, carry 1!",
            "Tens: 5 + 8 + 1 = 14. Write 4, carry 1!",
            "Hundreds: 2 + 3 + 1 = 6. <span class='math'>256 + 389 = 645</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Addix hides a number: <span class='math'>___ + 46 = 93</span>. What is it?",
          choices: ["37", "43", "47", "57"],
          answer: "47",
          hints: [
            "What + 46 = 93? Think backwards! \ud83e\udd14",
            "93 take away 46 = ?",
            "13 \u2212 6 = 7. 8 \u2212 4 = 4. Answer: 47!"
          ],
          explanation: [
            "We need: 93 \u2212 46.",
            "Ones: 13 \u2212 6 = 7. Tens: 8 \u2212 4 = 4.",
            "<span class='math'>47</span> + 46 = 93! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Addix absorbed 3 numbers: <span class='math'>25 + 18 + 37</span>. What's the total?",
          answer: "80",
          hints: [
            "Add two numbers first! 25 + 37 = 62! \ud83e\udd1d",
            "Then 62 + 18 = 80!",
            "You can also do 25 + 18 = 43, then 43 + 37 = 80!"
          ],
          explanation: [
            "25 + 37 = 62.",
            "62 + 18 = 80!",
            "<span class='math'>25 + 18 + 37 = 80</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 3,
          question: "Addix grows stronger! What is <span class='math'>475 + 368</span>?",
          choices: ["833", "843", "743", "853"],
          answer: "843",
          hints: [
            "Ones: 5 + 8 = 13. Carry the 1! \u261d\uFE0F",
            "Tens: 7 + 6 + 1 = 14. Carry the 1!",
            "Hundreds: 4 + 3 + 1 = 8!"
          ],
          explanation: [
            "Ones: 5 + 8 = 13. Write 3, carry 1!",
            "Tens: 7 + 6 + 1 = 14. Write 4, carry 1!",
            "Hundreds: 4 + 3 + 1 = 8. <span class='math'>475 + 368 = 843</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 3,
          question: "Mental math! <span class='math'>199 + 45</span> = ? (Hint: 199 is close to 200!)",
          answer: "244",
          hints: [
            "199 is SO close to 200! Just 1 away! \ud83e\udde0",
            "200 + 45 = 245. Easy!",
            "Take back 1: 245 \u2212 1 = 244!"
          ],
          explanation: [
            "199 is almost 200!",
            "200 + 45 = 245.",
            "245 \u2212 1 = <span class='math'>244</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Addix says: 'If <span class='math'>a + b = 100</span> and <span class='math'>a = 37</span>, what is <span class='math'>b</span>?'",
          choices: ["53", "63", "67", "73"],
          answer: "63",
          hints: [
            "37 + what = 100? \ud83e\udd14",
            "100 take away 37 = ?",
            "100 \u2212 37 = 63!"
          ],
          explanation: [
            "b = 100 \u2212 37.",
            "100 \u2212 37 = 63!",
            "<span class='math'>b = 63</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 3,
          question: "A beast drops three coins worth <span class='math'>125</span>, <span class='math'>250</span>, and <span class='math'>175</span> gold. How much gold total?",
          answer: "550",
          hints: [
            "Look for nice round pairs! \ud83e\udde0",
            "125 + 175 = 300! That\u2019s a nice round number!",
            "300 + 250 = 550! \ud83d\udcb0"
          ],
          explanation: [
            "Smart trick: 125 + 175 = 300!",
            "300 + 250 = 550!",
            "Total gold: <span class='math'>550</span>! \ud83d\udcb0"
          ]
        },
        {
          type: "mc",
          difficulty: 3,
          question: "Addix's power-up: <span class='math'>287 + 456 + 13</span> = ?",
          choices: ["746", "756", "766", "656"],
          answer: "756",
          hints: [
            "Look! 287 + 13 = 300! Nice and round! \ud83e\udde0",
            "300 + 456 = 756!",
            "Finding round numbers makes it easy!"
          ],
          explanation: [
            "287 + 13 = 300! A nice round number! \ud83c\udfaf",
            "300 + 456 = 756!",
            "<span class='math'>287 + 456 + 13 = 756</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 3,
          question: "Final Addix challenge: Two numbers add up to <span class='math'>500</span>. One of them is <span class='math'>238</span>. What is the other?",
          choices: ["252", "262", "272", "242"],
          answer: "262",
          hints: [
            "238 + what = 500? \ud83e\udd14",
            "500 take away 238 = ?",
            "10 \u2212 8 = 2. 9 \u2212 3 = 6. 4 \u2212 2 = 2. Answer: 262!"
          ],
          explanation: [
            "500 take away 238.",
            "500 \u2212 238 = 262!",
            "The other number is <span class='math'>262</span>! You beat Addix! \ud83c\udfc6"
          ]
        }
      ]
    }
  },

  // ============================================================
  // WORLD 2 — Subtraction Swamp: Subtraction
  // ============================================================
  {
    id: 2,
    name: "Subtraction Swamp",
    icon: "➖",
    chapter: "Subtraction",
    color: "#2A9D8F",
    bossName: "Subtractus, the Minus Leviathan",
    bossDesc: "A swamp beast that devours numbers whole",
    pool: {

      // ----------------------------------------------------------
      // TUTORIAL  (15 questions — 5 topics × 3)
      // ----------------------------------------------------------
      tutorial: [

        // ---- Topic 1: Single-digit Subtraction (difficulty 1) ----
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>9 - 3</span>?",
          answer: "6",
          hints: [
            "Start at 9 and count back 3! \ud83d\udc47",
            "9... 8, 7, 6!",
            "You land on 6! Think: \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e\ud83c\udf4e take away \ud83c\udf4e\ud83c\udf4e\ud83c\udf4e = 6!"
          ],
          explanation: [
            "Start at 9. Count back 3!",
            "8, 7, 6!",
            "<span class='math'>9 \u2212 3 = 6</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>14 - 6</span>?",
          answer: "8",
          hints: [
            "14 take away 6. \ud83e\udd14",
            "Think: 6 + what = 14?",
            "6 + 8 = 14! So 14 \u2212 6 = 8!"
          ],
          explanation: [
            "Think: 6 + what = 14?",
            "6 + 8 = 14!",
            "<span class='math'>14 \u2212 6 = 8</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "What is <span class='math'>15 - 7</span>?",
          choices: ["6", "7", "8", "9"],
          answer: "8",
          hints: [
            "15 take away 7. Let\u2019s break it up! \ud83e\udde9",
            "First take away 5: 15 \u2212 5 = 10!",
            "Still need to take away 2 more: 10 \u2212 2 = 8!"
          ],
          explanation: [
            "Break 7 into 5 + 2!",
            "15 \u2212 5 = 10. Then 10 \u2212 2 = 8!",
            "<span class='math'>15 \u2212 7 = 8</span>! \u2705"
          ]
        },

        // ---- Topic 2: Subtracting Zero and Same Number (difficulty 1) ----
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>12 - 0</span>?",
          answer: "12",
          hints: [
            "Take away zero means take away nothing! \ud83e\udd37",
            "You have 12 \ud83c\udf6a cookies and eat 0!",
            "Still 12 cookies! Yummy!"
          ],
          explanation: [
            "Take away 0 means nothing changes!",
            "12 \u2212 0 = 12!",
            "<span class='math'>12 \u2212 0 = 12</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>7 - 7</span>?",
          answer: "0",
          hints: [
            "If you take away ALL of them... \ud83e\udd14",
            "You have nothing left!",
            "7 \u2212 7 = 0! All gone!"
          ],
          explanation: [
            "Any number take away itself = zero!",
            "7 \u2212 7 = 0. Nothing left!",
            "<span class='math'>7 \u2212 7 = 0</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 1,
          question: "What is <span class='math'>100 - 0</span>?",
          choices: ["0", "10", "99", "100"],
          answer: "100",
          hints: [
            "Take away zero means nothing changes!",
            "100 take away nothing is still 100!",
            "100 \u2212 0 = 100! Easy peasy! \ud83c\udf1f"
          ],
          explanation: [
            "Take away 0 doesn\u2019t change anything!",
            "100 \u2212 0 = 100!",
            "<span class='math'>100 \u2212 0 = 100</span>! \u2705"
          ]
        },

        // ---- Topic 3: Two-digit Subtraction, no borrowing (difficulty 1-2) ----
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>87 - 23</span>?",
          answer: "64",
          hints: [
            "Take away the ones: 7 \u2212 3 = 4!",
            "Take away the tens: 8 \u2212 2 = 6!",
            "Answer: 64! You got it!"
          ],
          explanation: [
            "Ones: 7 \u2212 3 = 4.",
            "Tens: 8 \u2212 2 = 6.",
            "<span class='math'>87 \u2212 23 = 64</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 1,
          question: "What is <span class='math'>96 - 41</span>?",
          answer: "55",
          hints: [
            "Ones: 6 \u2212 1 = 5!",
            "Tens: 9 \u2212 4 = 5!",
            "Answer: 55! Double 5s! \ud83c\udf1f"
          ],
          explanation: [
            "Ones: 6 \u2212 1 = 5.",
            "Tens: 9 \u2212 4 = 5.",
            "<span class='math'>96 \u2212 41 = 55</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What is <span class='math'>78 - 35</span>?",
          choices: ["33", "43", "53", "42"],
          answer: "43",
          hints: [
            "Ones: 8 \u2212 5 = 3!",
            "Tens: 7 \u2212 3 = 4!",
            "Answer: 43!"
          ],
          explanation: [
            "Ones: 8 \u2212 5 = 3.",
            "Tens: 7 \u2212 3 = 4.",
            "<span class='math'>78 \u2212 35 = 43</span>! \u2705"
          ]
        },

        // ---- Topic 4: Two-digit Subtraction with borrowing (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>52 - 38</span>?",
          answer: "14",
          hints: [
            "Ones: 2 \u2212 8? Uh oh! 2 is too small! \ud83d\ude31",
            "Borrow a ten! Now it\u2019s 12 \u2212 8 = 4!",
            "Tens: 4 \u2212 3 = 1. Answer: 14!"
          ],
          explanation: [
            "Ones: 2 is too small! Borrow! 12 \u2212 8 = 4.",
            "Tens: 4 (was 5, gave 1 away) \u2212 3 = 1.",
            "<span class='math'>52 \u2212 38 = 14</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>73 - 47</span>?",
          answer: "26",
          hints: [
            "Ones: 3 is less than 7! Borrow a ten! \ud83e\udd1d",
            "Now: 13 \u2212 7 = 6!",
            "Tens: 6 \u2212 4 = 2. Answer: 26!"
          ],
          explanation: [
            "Ones: 3 is too small! Borrow! 13 \u2212 7 = 6.",
            "Tens: 6 (was 7, gave 1 away) \u2212 4 = 2.",
            "<span class='math'>73 \u2212 47 = 26</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What is <span class='math'>61 - 29</span>?",
          choices: ["22", "32", "42", "38"],
          answer: "32",
          hints: [
            "Ones: 1 is less than 9! Borrow a ten! \ud83e\udd1d",
            "Now: 11 \u2212 9 = 2!",
            "Tens: 5 \u2212 2 = 3. Answer: 32!"
          ],
          explanation: [
            "Ones: 1 is too small! Borrow! 11 \u2212 9 = 2.",
            "Tens: 5 (was 6, gave 1 away) \u2212 2 = 3.",
            "<span class='math'>61 \u2212 29 = 32</span>! \u2705"
          ]
        },

        // ---- Topic 5: Three-digit Subtraction (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>456 - 123</span>?",
          answer: "333",
          hints: [
            "Ones: 6 \u2212 3 = 3!",
            "Tens: 5 \u2212 2 = 3!",
            "Hundreds: 4 \u2212 1 = 3. All threes! 333! \ud83c\udf1f"
          ],
          explanation: [
            "Ones: 6 \u2212 3 = 3.",
            "Tens: 5 \u2212 2 = 3. Hundreds: 4 \u2212 1 = 3.",
            "<span class='math'>456 \u2212 123 = 333</span>! Triple threes! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>582 - 247</span>?",
          answer: "335",
          hints: [
            "Ones: 2 is less than 7! Borrow! 12 \u2212 7 = 5! \ud83e\udd1d",
            "Tens: 7 \u2212 4 = 3!",
            "Hundreds: 5 \u2212 2 = 3. Answer: 335!"
          ],
          explanation: [
            "Ones: 2 is too small! Borrow! 12 \u2212 7 = 5.",
            "Tens: 7 \u2212 4 = 3. Hundreds: 5 \u2212 2 = 3.",
            "<span class='math'>582 \u2212 247 = 335</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What is <span class='math'>700 - 356</span>?",
          choices: ["344", "354", "346", "444"],
          answer: "344",
          hints: [
            "Lots of borrowing here! Start with ones! \ud83d\ude2e",
            "0 is less than 6. Tens is 0 too! Borrow from hundreds!",
            "700 becomes 6 hundreds, 9 tens, 10 ones. Now take away!"
          ],
          explanation: [
            "700 needs extra borrowing! Becomes 6|9|10.",
            "Ones: 10 \u2212 6 = 4. Tens: 9 \u2212 5 = 4. Hundreds: 6 \u2212 3 = 3.",
            "<span class='math'>700 \u2212 356 = 344</span>! \u2705"
          ]
        }
      ],

      // ----------------------------------------------------------
      // CHALLENGE  (15 questions — 5 topics × 3)
      // ----------------------------------------------------------
      challenge: [

        // ---- Topic 1: Subtraction as Comparison (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "Sam has <span class='math'>52</span> stickers. Kai has <span class='math'>38</span> stickers. How many <b>more</b> stickers does Sam have?",
          answer: "14",
          hints: [
            "How many MORE means find the gap! \ud83d\udd0d",
            "52 take away 38 = ?",
            "Borrow! 12 \u2212 8 = 4. Then 4 \u2212 3 = 1. Answer: 14!"
          ],
          explanation: [
            "Find the gap: 52 \u2212 38!",
            "52 \u2212 38 = 14!",
            "Sam has <span class='math'>14</span> more stickers! \u2B50"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "A tree is <span class='math'>84</span> feet tall. A building is <span class='math'>67</span> feet tall. How much taller is the tree?",
          choices: ["13 feet", "17 feet", "23 feet", "27 feet"],
          answer: "17 feet",
          hints: [
            "How much TALLER means take away! \ud83c\udf33",
            "84 \u2212 67 = ? Borrow! 14 \u2212 7 = 7!",
            "Then 7 \u2212 6 = 1. Answer: 17 feet!"
          ],
          explanation: [
            "84 \u2212 67!",
            "Ones: 14 \u2212 7 = 7. Tens: 7 \u2212 6 = 1.",
            "The tree is <span class='math'>17</span> feet taller! \ud83c\udf33"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Room A has <span class='math'>125</span> chairs. Room B has <span class='math'>98</span> chairs. How many <b>fewer</b> chairs does Room B have?",
          answer: "27",
          hints: [
            "How many FEWER means find the gap! \ud83d\udd0d",
            "125 take away 98 = ?",
            "Borrow! 15 \u2212 8 = 7. 11 \u2212 9 = 2. Answer: 27!"
          ],
          explanation: [
            "125 \u2212 98.",
            "Ones: 15 \u2212 8 = 7. Tens: 11 \u2212 9 = 2.",
            "Room B has <span class='math'>27</span> fewer chairs! \u2705"
          ]
        },

        // ---- Topic 2: Counting Back Strategy (difficulty 1-2) ----
        {
          type: "mc",
          difficulty: 1,
          question: "Use counting back! Start at <span class='math'>20</span> and subtract <span class='math'>3</span>. What do you get?",
          choices: ["16", "17", "18", "23"],
          answer: "17",
          hints: [
            "Start at 20 and count back 3! \ud83d\udc47",
            "20... 19, 18, 17!",
            "You land on 17!"
          ],
          explanation: [
            "Start at 20. Count back!",
            "19, 18, 17!",
            "<span class='math'>20 \u2212 3 = 17</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Count back from <span class='math'>53</span> by <span class='math'>5</span>. Where do you land?",
          answer: "48",
          hints: [
            "53 take away 5! \ud83d\udc47",
            "Count back 5: 52, 51, 50, 49, 48!",
            "You land on 48!"
          ],
          explanation: [
            "53 \u2212 5 = ?",
            "Count back: 52, 51, 50, 49, 48!",
            "<span class='math'>53 \u2212 5 = 48</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Count back from <span class='math'>100</span> by <span class='math'>7</span>. What number do you get?",
          choices: ["103", "97", "93", "83"],
          answer: "93",
          hints: [
            "100 take away 7! \ud83e\udd14",
            "100 \u2212 7 = ?",
            "100 \u2212 7 = 93! You got it!"
          ],
          explanation: [
            "100 take away 7!",
            "100 \u2212 7 = 93!",
            "<span class='math'>100 \u2212 7 = 93</span>! \u2705"
          ]
        },

        // ---- Topic 3: Missing Number (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "Find the missing number: <span class='math'>___ \u2212 8 = 7</span>",
          answer: "15",
          hints: [
            "What take away 8 makes 7? \ud83e\udd14",
            "Think adding! 7 + 8 = ?",
            "7 + 8 = 15! So the answer is 15!"
          ],
          explanation: [
            "? take away 8 = 7.",
            "Use adding! 7 + 8 = 15!",
            "<span class='math'>15</span> \u2212 8 = 7! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Solve: <span class='math'>50 \u2212 ___ = 23</span>",
          answer: "27",
          hints: [
            "50 take away what makes 23? \ud83e\udd14",
            "50 take away 23 = the answer!",
            "50 \u2212 23 = 27!"
          ],
          explanation: [
            "50 take away ? = 23.",
            "50 \u2212 23 = 27!",
            "The missing number is <span class='math'>27</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What goes in the blank? <span class='math'>___ \u2212 45 = 30</span>",
          choices: ["65", "70", "75", "85"],
          answer: "75",
          hints: [
            "What take away 45 makes 30? \ud83e\udd14",
            "Add 45 + 30 to find out!",
            "45 + 30 = 75!"
          ],
          explanation: [
            "? take away 45 = 30.",
            "Add them up: 30 + 45 = 75!",
            "<span class='math'>75</span> \u2212 45 = 30! \u2705"
          ]
        },

        // ---- Topic 4: Mixed Add/Subtract (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "What is <span class='math'>15 + 3 \u2212 7</span>?",
          answer: "11",
          hints: [
            "Go left to right! 15 + 3 first! \u27a1\uFE0F",
            "15 + 3 = 18!",
            "Now take away 7: 18 \u2212 7 = 11!"
          ],
          explanation: [
            "First: 15 + 3 = 18!",
            "Then: 18 \u2212 7 = 11!",
            "<span class='math'>15 + 3 \u2212 7 = 11</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Solve: <span class='math'>30 \u2212 12 + 8</span>",
          answer: "26",
          hints: [
            "Go left to right! 30 \u2212 12 first! \u27a1\uFE0F",
            "30 \u2212 12 = 18!",
            "Then add 8: 18 + 8 = 26!"
          ],
          explanation: [
            "First: 30 \u2212 12 = 18!",
            "Then: 18 + 8 = 26!",
            "<span class='math'>30 \u2212 12 + 8 = 26</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "What is <span class='math'>50 + 25 \u2212 30</span>?",
          choices: ["35", "40", "45", "55"],
          answer: "45",
          hints: [
            "First add: 50 + 25 = 75! \u2795",
            "Then take away: 75 \u2212 30 = ?",
            "75 \u2212 30 = 45!"
          ],
          explanation: [
            "50 + 25 = 75!",
            "75 \u2212 30 = 45!",
            "<span class='math'>50 + 25 \u2212 30 = 45</span>! \u2705"
          ]
        },

        // ---- Topic 5: Word Problems (difficulty 2) ----
        {
          type: "numeric",
          difficulty: 2,
          question: "Emma had <span class='math'>85</span> crayons. She gave <span class='math'>29</span> to her friend. How many does she have now?",
          answer: "56",
          hints: [
            "She gave some away, so take away! \ud83c\udfa8",
            "85 \u2212 29 = ?",
            "Borrow! 15 \u2212 9 = 6. Then 7 \u2212 2 = 5. Answer: 56!"
          ],
          explanation: [
            "85 \u2212 29!",
            "Ones: 15 \u2212 9 = 6. Tens: 7 \u2212 2 = 5.",
            "Emma has <span class='math'>56</span> crayons left! \ud83c\udfa8"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "A baker made <span class='math'>200</span> cookies and sold <span class='math'>137</span>. How many are left?",
          choices: ["53", "63", "73", "67"],
          answer: "63",
          hints: [
            "200 take away 137! Sold means gone! \ud83c\udf6a",
            "Lots of borrowing! 0 is less than 7!",
            "200 becomes 1|9|10. Then: 10\u22127=3, 9\u22123=6, 1\u22121=0. Answer: 63!"
          ],
          explanation: [
            "200 \u2212 137.",
            "Borrow through the zeros: 10\u22127=3, 9\u22123=6, 1\u22121=0.",
            "<span class='math'>63</span> cookies are left! \ud83c\udf6a"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Jake had <span class='math'>74</span> trading cards. He lost <span class='math'>18</span> and then found <span class='math'>5</span>. How many does he have now?",
          answer: "61",
          hints: [
            "First take away the lost ones: 74 \u2212 18! \ud83c\udccf",
            "74 \u2212 18 = 56.",
            "Then add the found ones: 56 + 5 = 61!"
          ],
          explanation: [
            "Start with 74 cards!",
            "74 \u2212 18 = 56 (lost some). Then 56 + 5 = 61 (found some)!",
            "Jake has <span class='math'>61</span> cards now! \ud83c\udccf"
          ]
        }
      ],

      // ----------------------------------------------------------
      // BOSS  (10 questions — mix of all topics, difficulty 2-3)
      // ----------------------------------------------------------
      boss: [
        {
          type: "numeric",
          difficulty: 2,
          question: "Subtractus attacks! Solve: <span class='math'>93 - 47</span>",
          answer: "46",
          hints: [
            "Ones: 3 is less than 7! Borrow! \ud83e\udd1d",
            "13 \u2212 7 = 6!",
            "Tens: 8 \u2212 4 = 4. Answer: 46!"
          ],
          explanation: [
            "Ones: 13 \u2212 7 = 6 (borrowed)!",
            "Tens: 8 \u2212 4 = 4.",
            "<span class='math'>93 \u2212 47 = 46</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "Subtractus devours numbers! <span class='math'>500 - 267</span> = ?",
          answer: "233",
          hints: [
            "Ones: 0 is less than 7! And tens is 0 too! \ud83d\ude31",
            "Borrow from hundreds! 500 becomes 4|9|10!",
            "10\u22127=3, 9\u22126=3, 4\u22122=2. Answer: 233!"
          ],
          explanation: [
            "500 borrows through the zeros: 4|9|10.",
            "10\u22127=3. 9\u22126=3. 4\u22122=2.",
            "<span class='math'>500 \u2212 267 = 233</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Subtractus hides a number: <span class='math'>___ \u2212 35 = 48</span>. What is it?",
          choices: ["73", "83", "78", "93"],
          answer: "83",
          hints: [
            "What take away 35 makes 48? \ud83e\udd14",
            "Add them up! 48 + 35 = ?",
            "48 + 35 = 83!"
          ],
          explanation: [
            "Add: 48 + 35 = 83!",
            "Check: 83 \u2212 35 = 48! \u2705",
            "The hidden number is <span class='math'>83</span>! \u2B50"
          ]
        },
        {
          type: "numeric",
          difficulty: 2,
          question: "A swamp monster had <span class='math'>365</span> gems. It dropped <span class='math'>178</span> in the mud. How many gems are left?",
          answer: "187",
          hints: [
            "365 take away 178! \ud83d\udc8e",
            "Ones: 5 is less than 8! Borrow! 15\u22128=7.",
            "Tens: 5 is less than 7! Borrow! 15\u22127=8. Hundreds: 2\u22121=1. Answer: 187!"
          ],
          explanation: [
            "Ones: 5 is too small! Borrow! 15\u22128=7.",
            "Tens: 5 is too small! Borrow! 15\u22127=8.",
            "Hundreds: 2\u22121=1. <span class='math'>365 \u2212 178 = 187</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 3,
          question: "Subtractus challenges: <span class='math'>1000 - 537</span> = ?",
          choices: ["463", "473", "563", "437"],
          answer: "463",
          hints: [
            "1000 take away 537. So many zeros! \ud83d\ude31",
            "Cool trick: 999 \u2212 537 + 1!",
            "999\u2212537 = 462. Then 462+1 = 463!"
          ],
          explanation: [
            "Cool trick: 999 \u2212 537 = 462!",
            "462 + 1 = 463!",
            "<span class='math'>1000 \u2212 537 = 463</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 3,
          question: "Mental math: <span class='math'>200 - 87</span>. (Hint: what's 200 \u2212 100 + 13?)",
          answer: "113",
          hints: [
            "200 take away 87! Use a trick! \ud83e\udde0",
            "Take away 100 instead: 200\u2212100=100. But that\u2019s too much!",
            "We took 13 too many! Add 13 back: 100+13=113!"
          ],
          explanation: [
            "200 \u2212 100 = 100. But 100 is too much!",
            "We took away 13 extra. Add it back!",
            "100 + 13 = <span class='math'>113</span>! \u2705"
          ]
        },
        {
          type: "mc",
          difficulty: 2,
          question: "Solve the chain: <span class='math'>80 \u2212 25 + 10 \u2212 15</span>",
          choices: ["40", "45", "50", "55"],
          answer: "50",
          hints: [
            "Go left to right! 80 \u2212 25 = 55! \u27a1\uFE0F",
            "55 + 10 = 65!",
            "65 \u2212 15 = 50!"
          ],
          explanation: [
            "80 \u2212 25 = 55.",
            "55 + 10 = 65.",
            "65 \u2212 15 = <span class='math'>50</span>! \u2705"
          ]
        },
        {
          type: "numeric",
          difficulty: 3,
          question: "Subtractus swallowed a number! <span class='math'>??? \u2212 246 = 389</span>. What was the number?",
          answer: "635",
          hints: [
            "What take away 246 = 389? \ud83e\udd14",
            "Add them! 389 + 246 = ?",
            "9+6=15, carry 1! 8+4+1=13, carry 1! 3+2+1=6. Answer: 635!"
          ],
          explanation: [
            "Add: 389 + 246!",
            "389 + 246 = 635!",
            "The swallowed number was <span class='math'>635</span>! \ud83c\udf1f"
          ]
        },
        {
          type: "mc",
          difficulty: 3,
          question: "A frog jumped from lily pad <span class='math'>482</span> and landed <span class='math'>195</span> pads back. Which pad did it land on?",
          choices: ["277", "287", "297", "387"],
          answer: "287",
          hints: [
            "482 take away 195! The frog jumped back! \ud83d\udc38",
            "Ones: 12\u22125=7! Tens: 17\u22129=8! Borrow!",
            "Hundreds: 3\u22121=2. Answer: 287!"
          ],
          explanation: [
            "482 \u2212 195!",
            "Ones: 12\u22125=7. Tens: 17\u22129=8. Hundreds: 3\u22121=2.",
            "The frog landed on pad <span class='math'>287</span>! \ud83d\udc38"
          ]
        },
        {
          type: "mc",
          difficulty: 3,
          question: "Subtractus's final test: Which expression equals <span class='math'>150</span>?",
          choices: [
            "200 \u2212 60 + 10",
            "300 \u2212 125 \u2212 25",
            "180 \u2212 40 + 20",
            "250 \u2212 75 \u2212 35"
          ],
          answer: "300 \u2212 125 \u2212 25",
          hints: [
            "Try each one! \ud83e\udde0",
            "200\u221260+10 = 140+10 = 150! That works too!",
            "300\u2212125\u221225 = 175\u221225 = 150! Both make 150!"
          ],
          explanation: [
            "200\u221260+10 = 150! \u2705",
            "300\u2212125\u221225 = 150! \u2705",
            "180\u221240+20 = 160 \u274c. 250\u221275\u221235 = 140 \u274c. The answer is <span class='math'>300 \u2212 125 \u2212 25</span>! \ud83c\udfc6"
          ]
        }
      ]
    }
  },

  // ============================================================
  // WORLDS 3–14 — Stubs (to be populated by chapter files)
  // ============================================================

  {
    id: 3,
    name: "Multiplication Mountain",
    icon: "✖️",
    chapter: "Multiplication",
    color: "#457B9D",
    bossName: "Multiplex, the Array Spider",
    bossDesc: "A giant spider spinning webs of products",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 4,
    name: "Division Den",
    icon: "➗",
    chapter: "Division",
    color: "#7B2D8E",
    bossName: "Dividix, the Splitter",
    bossDesc: "A beast that breaks things into equal parts",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 5,
    name: "Fraction Forest",
    icon: "🥧",
    chapter: "Fractions",
    color: "#F4D35E",
    bossName: "Fractora, the Split Specter",
    bossDesc: "A ghostly fox made of broken wholes",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 6,
    name: "Decimal Depths",
    icon: "🔵",
    chapter: "Decimals",
    color: "#00B4D8",
    bossName: "Decimus, the Point Serpent",
    bossDesc: "A sea snake obsessed with decimal points",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 7,
    name: "Shape Stronghold",
    icon: "🔷",
    chapter: "Geometry Basics",
    color: "#06D6A0",
    bossName: "Geometrix, the Shape Shifter",
    bossDesc: "A creature that morphs between shapes",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 8,
    name: "Measurement Maze",
    icon: "📏",
    chapter: "Measurement",
    color: "#EF476F",
    bossName: "Metrix, the Ruler Worm",
    bossDesc: "An enormous worm that measures everything",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 9,
    name: "Area Arena",
    icon: "⬛",
    chapter: "Area & Perimeter",
    color: "#118AB2",
    bossName: "Areax, the Grid Golem",
    bossDesc: "A stone golem made of square units",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 10,
    name: "Angle Academy",
    icon: "📐",
    chapter: "Angles",
    color: "#073B4C",
    bossName: "Angulor, the Protractor Guardian",
    bossDesc: "A spinning creature that measures all angles",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 11,
    name: "Factor Fortress",
    icon: "🏰",
    chapter: "Factors & Multiples",
    color: "#9B5DE5",
    bossName: "Factorus, the Prime Guardian",
    bossDesc: "An ancient guardian protecting the prime numbers",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 12,
    name: "Ratio Ridge",
    icon: "⚖️",
    chapter: "Ratios & Proportions",
    color: "#F15BB5",
    bossName: "Ratix, the Balance Hawk",
    bossDesc: "A hawk that keeps everything in perfect proportion",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 13,
    name: "Data Dungeon",
    icon: "📊",
    chapter: "Data & Statistics",
    color: "#00BBF9",
    bossName: "Datavore, the Chart Chimera",
    bossDesc: "A chimera that feeds on data",
    pool: { tutorial: [], challenge: [], boss: [] }
  },
  {
    id: 14,
    name: "Logic Labyrinth",
    icon: "🧩",
    chapter: "Logic & Problem Solving",
    color: "#00F5D4",
    bossName: "Logikus, the Puzzle Phoenix",
    bossDesc: "A phoenix reborn from solved puzzles",
    pool: { tutorial: [], challenge: [], boss: [] }
  }
];
