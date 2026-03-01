// ============================================================================
//  Leon's Math Academy — Topic Metadata & Question Pool Builder
//  Loaded AFTER questions.js + chapter files, BEFORE game.js
//
//  1. Reorders questions within each world by topic (if needed)
//  2. Attaches topic metadata (name + knowledge note) to every world
//  3. Builds topicPools array for runtime random question selection
//  4. Merges EXTRA_QUESTIONS when present
// ============================================================================
(function () {
  "use strict";

  // --------------------------------------------------------------------------
  //  Reorder utility — rearranges array elements by an index map
  // --------------------------------------------------------------------------
  function reorder(arr, indices) {
    if (!arr || !indices || arr.length === 0) return arr;
    var result = [];
    for (var i = 0; i < indices.length; i++) {
      if (indices[i] < arr.length) result.push(arr[indices[i]]);
    }
    return result;
  }

  // --------------------------------------------------------------------------
  //  Reorder maps — identity maps since questions are already topic-ordered
  //  (3 questions per topic, 5 tutorial topics + 5 challenge topics)
  // --------------------------------------------------------------------------
  var IDENTITY_15 = [0,1,2, 3,4,5, 6,7,8, 9,10,11, 12,13,14];
  var R = {};
  for (var i = 0; i < 15; i++) {
    R[i] = { t: IDENTITY_15, c: IDENTITY_15 };
  }

  // Apply reordering (no-op with identity maps, but the plumbing is here
  // in case questions ever need to be rearranged)
  for (var w = 0; w < 15; w++) {
    if (!WORLDS[w] || !WORLDS[w].pool) continue;
    var map = R[w];
    if (WORLDS[w].pool.tutorial && WORLDS[w].pool.tutorial.length > 0) {
      WORLDS[w].pool.tutorial = reorder(WORLDS[w].pool.tutorial, map.t);
    }
    if (WORLDS[w].pool.challenge && WORLDS[w].pool.challenge.length > 0) {
      WORLDS[w].pool.challenge = reorder(WORLDS[w].pool.challenge, map.c);
    }
  }

  // --------------------------------------------------------------------------
  //  Topic definitions — 10 per world (5 tutorial + 5 challenge)
  //  Each entry: { name, note } where note is educational HTML
  // --------------------------------------------------------------------------
  var T = {

    // ========================================================================
    //  WORLD 0 — Number Lair: Place Value & Number Sense
    // ========================================================================
    0: [
      // Tutorial topics
      { name: "Reading Numbers",
        note: "<p>Every number is made of <b>digits</b>: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.</p><p>Where a digit sits tells us how big it is!</p><p>Look at <span class='math'>347</span>:</p><table class='note-table'><tr><td>&#x1F7E5; 3</td><td>&#x1F7E8; 4</td><td>&#x1F7E9; 7</td></tr><tr><td>Hundreds</td><td>Tens</td><td>Ones</td></tr><tr><td>= 300</td><td>= 40</td><td>= 7</td></tr></table>" },
      { name: "Place Value",
        note: "<p>Each spot in a number has a name!</p><table class='note-table'><tr><td>&#x1F947;</td><td>&#x1F948;</td><td>&#x1F949;</td></tr><tr><td>Hundreds</td><td>Tens</td><td>Ones</td></tr></table><p>In <span class='math'>258</span>:</p><ul><li>&#x1F947; <b>2</b> hundreds = 200</li><li>&#x1F948; <b>5</b> tens = 50</li><li>&#x1F949; <b>8</b> ones = 8</li></ul>" },
      { name: "Comparing Numbers",
        note: "<p>We can see which number is bigger!</p><p>Think of a hungry alligator &#x1F40A; \u2014 it always eats the <b>bigger</b> number:</p><ul><li><span class='math'>5 &gt; 3</span> &#x1F40A; \u2190 The mouth opens toward 5</li><li><span class='math'>2 &lt; 7</span> &#x1F40A; \u2190 The mouth opens toward 7</li><li><span class='math'>4 = 4</span> &#x1F91D; \u2190 They are the same!</li></ul>" },
      { name: "Ordering Numbers",
        note: "<p>We can line up numbers from <b>smallest to biggest</b>!</p><p>&#x1F424;&#x1F425;&#x1F414; Think of animals by size:</p><p><span class='math'>12, 35, 7, 29</span></p><p>Smallest first: <span class='math'>7, 12, 29, 35</span> &#x2705;</p><p><b>Tip:</b> Look at the first digit. Bigger first digit = bigger number!</p>" },
      { name: "Rounding Numbers",
        note: "<p><b>Rounding</b> means finding a close, easy number.</p><p>Is the number closer to 40 or 50?</p><p>&#x1F3AF; Here\u2019s the trick:</p><ul><li>Look at the next digit.</li><li>Is it <b>5 or more</b>? Round UP! &#x2B06;&#xFE0F;</li><li>Is it <b>4 or less</b>? Round DOWN! &#x2B07;&#xFE0F;</li></ul><p><span class='math'>47</span> \u2192 The 7 says go UP! \u2192 <span class='math'>50</span> &#x2705;</p><p><span class='math'>43</span> \u2192 The 3 says stay DOWN! \u2192 <span class='math'>40</span> &#x2705;</p>" },
      // Challenge topics
      { name: "Expanded Form",
        note: "<p><b>Expanded form</b> means breaking a number apart!</p><p>Think of it like opening a treasure chest &#x1F4E6;:</p><p><span class='math'>534</span> = <span class='math'>500 + 30 + 4</span></p><table class='note-table'><tr><td>&#x1F534; 500</td><td>+</td><td>&#x1F535; 30</td><td>+</td><td>&#x1F7E2; 4</td></tr></table><p>Each piece shows what one digit is worth!</p>" },
      { name: "Skip Counting",
        note: "<p><b>Skip counting</b> = hopping forward by the same number! &#x1F438;</p><ul><li>By 2s: 2 &#x27A1;&#xFE0F; 4 &#x27A1;&#xFE0F; 6 &#x27A1;&#xFE0F; 8 &#x27A1;&#xFE0F; 10</li><li>By 5s: 5 &#x27A1;&#xFE0F; 10 &#x27A1;&#xFE0F; 15 &#x27A1;&#xFE0F; 20 &#x27A1;&#xFE0F; 25</li><li>By 10s: 10 &#x27A1;&#xFE0F; 20 &#x27A1;&#xFE0F; 30 &#x27A1;&#xFE0F; 40 &#x27A1;&#xFE0F; 50</li></ul><p>You are jumping on a number line! &#x1F3C3;</p>" },
      { name: "Even & Odd Numbers",
        note: "<p>Can you split a number into <b>two equal teams</b>?</p><p><b>Even numbers</b> &#x2705; split evenly:</p><p>&#x1F464;&#x1F464; &#x1F464;&#x1F464; \u2190 4 makes 2 and 2!</p><p><b>Odd numbers</b> &#x274C; have one left over:</p><p>&#x1F464;&#x1F464; &#x1F464;&#x1F464; &#x1F464; \u2190 5 leaves 1 out!</p><p>&#x1F4A1; <b>Trick:</b> Look at the <b>last digit</b>!</p><ul><li>Ends in 0, 2, 4, 6, 8 = <b>Even</b></li><li>Ends in 1, 3, 5, 7, 9 = <b>Odd</b></li></ul>" },
      { name: "Number Patterns",
        note: "<p>A <b>pattern</b> is when numbers follow a rule!</p><p>&#x1F50D; Can you see the rule?</p><ul><li>2, 4, 6, 8, <b>?</b> \u2192 Adding 2 each time! Next: <b>10</b> &#x2705;</li><li>5, 10, 15, 20, <b>?</b> \u2192 Adding 5! Next: <b>25</b> &#x2705;</li><li>1, 2, 4, 8, <b>?</b> \u2192 Doubling! Next: <b>16</b> &#x2705;</li></ul><p>Find what changes and you find the pattern! &#x1F31F;</p>" },
      { name: "Number Word Problems",
        note: "<p>Word problems are like little stories with numbers! &#x1F4D6;</p><p>Here\u2019s how to solve them:</p><ol><li>&#x1F440; <b>Read</b> the story carefully</li><li>&#x1F522; <b>Find</b> the numbers</li><li>&#x1F914; <b>Think:</b> Do I add, subtract, or something else?</li><li>&#x270F;&#xFE0F; <b>Solve</b> it and check!</li></ol>" }
    ],

    // ========================================================================
    //  WORLD 1 — Addition Alcove
    // ========================================================================
    1: [
      { name: "Single-Digit Addition",
        note: "<p><b>Adding</b> means putting things together! &#x1F36A;&#x1F36A;&#x1F36A; + &#x1F36A;&#x1F36A; = &#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;</p><p>We write it like this: <span class='math'>3 + 2 = 5</span></p><p>&#x1F4A1; <b>Tip:</b> Start with the bigger number and count up!</p><p><span class='math'>3 + 5</span> = Start at 5, count: 6, 7, <b>8</b>! &#x2705;</p>" },
      { name: "Adding with Zero & Doubles",
        note: "<p>Two cool addition tricks! &#x2728;</p><p><b>Adding zero:</b> Nothing changes!</p><p>&#x1F36D; + (nothing) = &#x1F36D; \u2192 <span class='math'>7 + 0 = 7</span></p><p><b>Doubles:</b> Same + Same!</p><p>&#x1F352;&#x1F352;&#x1F352; + &#x1F352;&#x1F352;&#x1F352; = &#x1F352;&#x1F352;&#x1F352;&#x1F352;&#x1F352;&#x1F352; \u2192 <span class='math'>3 + 3 = 6</span></p><p><span class='math'>6 + 6 = 12</span>, <span class='math'>7 + 7 = 14</span>, <span class='math'>8 + 8 = 16</span></p>" },
      { name: "Two-Digit Addition",
        note: "<p>For bigger numbers, add in two steps! &#x1F4AA;</p><p><span class='math'>23 + 14 = ?</span></p><ol><li>Add the <b>ones</b> (right side): 3 + 4 = <b>7</b></li><li>Add the <b>tens</b> (left side): 2 + 1 = <b>3</b></li></ol><p>Put them together: <span class='math'>37</span> &#x2705;</p>" },
      { name: "Addition with Regrouping",
        note: "<p>What if the ones add up to 10 or more? We <b>carry</b>! &#x1F4E6;</p><p><span class='math'>47 + 36 = ?</span></p><ol><li>Ones: 7 + 6 = <b>13</b> \u2192 Write the <b>3</b>, carry the <b>1</b> &#x2B06;&#xFE0F;</li><li>Tens: 4 + 3 + 1 = <b>8</b></li></ol><p>Answer: <span class='math'>83</span> &#x2705;</p><p>Think of it like trading 10 ones for 1 ten! &#x1F4B0;</p>" },
      { name: "Three-Digit Addition",
        note: "<p>Same idea, just one more step! &#x1F3D7;&#xFE0F;</p><p>Go from <b>right to left</b>:</p><ol><li>&#x1F7E9; Add the <b>ones</b></li><li>&#x1F7E8; Add the <b>tens</b> (carry if needed)</li><li>&#x1F7E5; Add the <b>hundreds</b> (carry if needed)</li></ol><p><span class='math'>245 + 138 = 383</span></p>" },
      // Challenge topics
      { name: "Adding Multiple Numbers",
        note: "<p>Adding 3 or more numbers? Look for <b>friends that make 10</b>! &#x1F91D;</p><p><span class='math'>4 + 7 + 6</span></p><p>See it? 4 and 6 are friends! &#x1F46B;</p><p><span class='math'>4 + 6 = 10</span>, then <span class='math'>10 + 7 = 17</span> &#x2705;</p><p>You can add in <b>any order</b>!</p>" },
      { name: "Addition Properties",
        note: "<p>Cool addition rules! &#x1F31F;</p><p><b>Swap rule:</b> You can flip the numbers!</p><p>&#x1F34E;&#x1F34E;&#x1F34E; + &#x1F34A;&#x1F34A; = &#x1F34A;&#x1F34A; + &#x1F34E;&#x1F34E;&#x1F34E;</p><p><span class='math'>3 + 2 = 2 + 3 = 5</span> &#x2705;</p><p><b>Zero rule:</b> Adding 0 changes nothing!</p><p><span class='math'>9 + 0 = 9</span> &#x2705;</p>" },
      { name: "Mental Math Strategies",
        note: "<p>Math tricks you can do in your head! &#x1F9E0;</p><p><b>Make a 10:</b></p><p><span class='math'>8 + 5</span> \u2192 Take 2 from 5, give to 8:</p><p><span class='math'>10 + 3 = 13</span> &#x2705;</p><p><b>Break it apart:</b></p><p><span class='math'>35 + 27</span> \u2192 35 + 25 + 2 = 60 + 2 = <span class='math'>62</span> &#x2705;</p>" },
      { name: "Missing Addend",
        note: "<p>Find the mystery number! &#x1F575;&#xFE0F;</p><p><span class='math'>___ + 7 = 15</span></p><p>Think: \u201CWhat do I add to 7 to get 15?\u201D</p><p>Count up from 7: 8, 9, 10, 11, 12, 13, 14, <b>15</b>! That\u2019s 8 jumps!</p><p>Or use subtraction: <span class='math'>15 - 7 = 8</span> &#x2705;</p>" },
      { name: "Addition Word Problems",
        note: "<p>Some words tell you to <b>add</b>! &#x1F4AC;</p><p>Listen for:</p><ul><li>&#x1F4E6; <b>in all, altogether, total</b></li><li>&#x2795; <b>how many in all, combined</b></li><li>&#x1F4C8; <b>more, plus</b></li></ul><p>Example: Sam has 3 toys. He gets 5 more. How many <b>in all</b>?</p><p><span class='math'>3 + 5 = 8</span> &#x2705;</p>" }
    ],

    // ========================================================================
    //  WORLD 2 — Subtraction Swamp
    // ========================================================================
    2: [
      { name: "Single-Digit Subtraction",
        note: "<p><b>Subtracting</b> means taking away! &#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A; take away &#x1F36A;&#x1F36A; = &#x1F36A;&#x1F36A;&#x1F36A;</p><p>We write it: <span class='math'>5 - 2 = 3</span></p><p>&#x1F4A1; <b>Tip:</b> Start at the big number and count back!</p><p><span class='math'>9 - 3</span>: Start at 9\u2026 8, 7, <b>6</b>! &#x2705;</p>" },
      { name: "Subtracting Zero & Same",
        note: "<p>Two easy rules! &#x1F389;</p><p><b>Take away zero</b> = nothing changes!</p><p>&#x1F36D;&#x1F36D;&#x1F36D;&#x1F36D;&#x1F36D; - (nothing) = &#x1F36D;&#x1F36D;&#x1F36D;&#x1F36D;&#x1F36D; \u2192 <span class='math'>5 - 0 = 5</span></p><p><b>Take away all</b> = nothing left!</p><p>&#x1F353;&#x1F353;&#x1F353; - &#x1F353;&#x1F353;&#x1F353; = (empty!) \u2192 <span class='math'>3 - 3 = 0</span></p>" },
      { name: "Two-Digit Subtraction",
        note: "<p>For bigger numbers, subtract in two steps! &#x1F4AA;</p><p><span class='math'>87 - 23 = ?</span></p><ol><li>Subtract the <b>ones</b>: 7 - 3 = <b>4</b></li><li>Subtract the <b>tens</b>: 8 - 2 = <b>6</b></li></ol><p>Put them together: <span class='math'>64</span> &#x2705;</p>" },
      { name: "Subtraction with Borrowing",
        note: "<p>What if the top digit is too small? <b>Borrow</b>! &#x1F3E6;</p><p><span class='math'>52 - 38 = ?</span></p><ol><li>Ones: 2 - 8? Can\u2019t do it! &#x1F6AB;</li><li>Borrow 1 ten: Now it\u2019s <b>12</b> - 8 = <b>4</b> &#x2705;</li><li>Tens: 4 - 3 = <b>1</b> (we gave away 1 ten)</li></ol><p>Answer: <span class='math'>14</span> &#x2705;</p>" },
      { name: "Three-Digit Subtraction",
        note: "<p>Same idea, one more step! Go right to left: &#x27A1;&#xFE0F;</p><ol><li>&#x1F7E9; Subtract <b>ones</b> (borrow if needed)</li><li>&#x1F7E8; Subtract <b>tens</b> (borrow if needed)</li><li>&#x1F7E5; Subtract <b>hundreds</b></li></ol><p><span class='math'>463 - 127 = 336</span> &#x2705;</p>" },
      // Challenge topics
      { name: "Subtraction as Comparison",
        note: "<p>Subtraction helps us compare! &#x1F4CF;</p><p>&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50; Sam has 12 stickers</p><p>&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50;&#x2B50; Maya has 8 stickers</p><p>How many <b>more</b> does Sam have?</p><p><span class='math'>12 - 8 = 4</span> more! &#x2705;</p>" },
      { name: "Counting Back Strategy",
        note: "<p><b>Count back</b> to subtract in your head! &#x1F9E0;</p><p><span class='math'>15 - 3 = ?</span></p><p>Start at 15 and hop back 3 times:</p><p>15 &#x2B05;&#xFE0F; 14 &#x2B05;&#xFE0F; 13 &#x2B05;&#xFE0F; <b>12</b></p><p>Answer: <span class='math'>12</span> &#x2705;</p>" },
      { name: "Missing Number",
        note: "<p>Find the mystery number! &#x1F575;&#xFE0F;</p><p><span class='math'>___ - 8 = 7</span></p><p>Think: \u201CWhat number, if I take away 8, gives me 7?\u201D</p><p>&#x1F4A1; Use adding! <span class='math'>7 + 8 = 15</span></p><p>So the mystery number is <b>15</b>! &#x2705;</p>" },
      { name: "Mixed Operations",
        note: "<p>Some problems have <b>adding AND subtracting</b>! &#x1F500;</p><p>Go from <b>left to right</b>, one step at a time:</p><p><span class='math'>15 + 3 - 7 = ?</span></p><ol><li>First: 15 + 3 = <b>18</b></li><li>Then: 18 - 7 = <b>11</b></li></ol><p>Answer: <span class='math'>11</span> &#x2705;</p>" },
      { name: "Subtraction Word Problems",
        note: "<p>Some words tell you to <b>subtract</b>! &#x1F4AC;</p><p>Listen for:</p><ul><li>&#x1F4E4; <b>how many left, remaining</b></li><li>&#x2796; <b>take away, minus</b></li><li>&#x1F4CF; <b>how many more, fewer, less than</b></li></ul><p>Example: I had 10 grapes. I ate 4. How many <b>left</b>?</p><p><span class='math'>10 - 4 = 6</span> &#x2705;</p>" }
    ],

    // ========================================================================
    //  WORLD 3 — Multiplication Mountain
    // ========================================================================
    3: [
      { name: "Multiplication as Groups",
        note: "<p><b>Multiplying</b> = making <b>equal groups</b>! &#x1F4E6;&#x1F4E6;&#x1F4E6;</p><p><span class='math'>3 \\times 4</span> means 3 groups of 4:</p><p>&#x1F34E;&#x1F34E;&#x1F34E;&#x1F34E; | &#x1F34E;&#x1F34E;&#x1F34E;&#x1F34E; | &#x1F34E;&#x1F34E;&#x1F34E;&#x1F34E;</p><p>That\u2019s 4 + 4 + 4 = <span class='math'>12</span> &#x2705;</p>" },
      { name: "Times Tables: 2s, 5s, 10s",
        note: "<p>The easiest times tables! &#x1F31F;</p><p><b>2s = Double it!</b></p><p>2, 4, 6, 8, 10, 12\u2026 &#x1F46F;</p><p><b>5s = Count by fives!</b></p><p>5, 10, 15, 20, 25\u2026 &#x270B;</p><p><b>10s = Add a zero!</b></p><p>10, 20, 30, 40, 50\u2026 &#x1F929;</p><p>3 \\times 10 = just write 3 then 0 = <span class='math'>30</span>!</p>" },
      { name: "Times Tables: 3s, 4s, 6s",
        note: "<p>More times tables! &#x1F4AA;</p><p><b>3s:</b> Skip count by 3!</p><p>3 &#x27A1;&#xFE0F; 6 &#x27A1;&#xFE0F; 9 &#x27A1;&#xFE0F; 12 &#x27A1;&#xFE0F; 15</p><p><b>4s:</b> Double the 2s!</p><p>2 \\times 6 = 12, so 4 \\times 6 = 12 + 12 = <span class='math'>24</span></p><p><b>6s:</b> Think 5 groups + 1 more group!</p><p>6 \\times 3 = 5\\times3 + 3 = 15 + 3 = <span class='math'>18</span></p>" },
      { name: "Multi-Digit Multiplication",
        note: "<p>Multiply a big number by breaking it apart! &#x1F9E9;</p><p><span class='math'>23 \\times 4 = ?</span></p><ol><li>Break 23 into 20 and 3</li><li>20 \\times 4 = <b>80</b></li><li>3 \\times 4 = <b>12</b></li><li>80 + 12 = <span class='math'>92</span> &#x2705;</li></ol>" },
      { name: "Multiplication Properties",
        note: "<p>Cool multiply rules! &#x1F31F;</p><p><b>Swap rule:</b> You can flip!</p><p>&#x1F34E;&#x1F34E;&#x1F34E; rows of 5 = &#x1F34E;&#x1F34E;&#x1F34E;&#x1F34E;&#x1F34E; rows of 3</p><p><span class='math'>3 \\times 5 = 5 \\times 3 = 15</span> &#x2705;</p><p><b>Times 1:</b> Same number! <span class='math'>7 \\times 1 = 7</span></p><p><b>Times 0:</b> Always zero! <span class='math'>9 \\times 0 = 0</span></p>" },
      // Challenge topics
      { name: "Times Tables: 7s, 8s, 9s",
        note: "<p>The tricky tables! You can do it! &#x1F4AA;</p><p><b>9s magic trick:</b> &#x270B;&#x1F91A; Hold up 10 fingers!</p><p>For 9 \\times 3: put down finger #3.</p><p>You see 2 fingers, then 7 fingers = <span class='math'>27</span>!</p><p><b>8s:</b> Double the 4s!</p><p>4 \\times 6 = 24, so 8 \\times 6 = <span class='math'>48</span></p><p><b>7s:</b> Practice makes perfect! &#x1F3AF;</p>" },
      { name: "Two-Digit Multiplication",
        note: "<p>Multiply two big numbers by splitting them! &#x1F9E9;</p><p><span class='math'>12 \\times 15 = ?</span></p><ol><li>Break 12 into 10 and 2</li><li>10 \\times 15 = <b>150</b></li><li>2 \\times 15 = <b>30</b></li><li>150 + 30 = <span class='math'>180</span> &#x2705;</li></ol>" },
      { name: "Missing Factor",
        note: "<p>Find the mystery number! &#x1F575;&#xFE0F;</p><p><span class='math'>___ \\times 6 = 42</span></p><p>Think: \u201CWhat times 6 gives 42?\u201D</p><p>&#x1F4A1; Use dividing! <span class='math'>42 \\div 6 = 7</span></p><p>The mystery number is <b>7</b>! &#x2705;</p>" },
      { name: "Mental Multiplication",
        note: "<p>Multiply in your head! &#x1F9E0;</p><p><b>Break apart:</b></p><p><span class='math'>7 \\times 12</span> = 7 \\times 10 + 7 \\times 2 = 70 + 14 = <span class='math'>84</span> &#x2705;</p><p><b>Double and halve:</b></p><p><span class='math'>4 \\times 15</span> \u2192 cut 4 in half, double 15:</p><p>2 \\times 30 = <span class='math'>60</span> &#x2705;</p>" },
      { name: "Multiplication Word Problems",
        note: "<p>Some words tell you to <b>multiply</b>! &#x1F4AC;</p><p>Listen for:</p><ul><li>&#x1F4E6; <b>groups of, rows of, packs of</b></li><li>&#x1F501; <b>each, every, per</b></li><li>&#x2716;&#xFE0F; <b>times</b></li></ul><p>Example: 4 bags with 5 apples <b>each</b>.</p><p><span class='math'>4 \\times 5 = 20</span> apples! &#x2705;</p>" }
    ],

    // ========================================================================
    //  WORLD 4 — Division Den
    // ========================================================================
    4: [
      { name: "Division as Sharing",
        note: "<p><b>Dividing</b> means sharing equally! &#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;</p><p>Share 12 cookies with 3 friends:</p><p>&#x1F466; &#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A; | &#x1F467; &#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A; | &#x1F9D2; &#x1F36A;&#x1F36A;&#x1F36A;&#x1F36A;</p><p><span class='math'>12 \\div 3 = 4</span> each! &#x2705;</p>" },
      { name: "Division by 2, 5, 10",
        note: "<p>Easy dividing tricks! &#x2728;</p><p><b>Divide by 2</b> = cut in half! &#x2702;&#xFE0F;</p><p>8 \\div 2 = <span class='math'>4</span></p><p><b>Divide by 5</b> = how many 5s fit?</p><p>&#x270B;&#x270B;&#x270B; = 15 \\div 5 = <span class='math'>3</span></p><p><b>Divide by 10</b> = drop the zero!</p><p>50 \\div 10 = <span class='math'>5</span> &#x1F929;</p>" },
      { name: "Division by 3, 4, 6",
        note: "<p>&#x1F4A1; Dividing is the <b>opposite</b> of multiplying!</p><p><span class='math'>24 \\div 6 = ?</span></p><p>Think: \u201CWhat times 6 makes 24?\u201D</p><p><span class='math'>6 \\times 4 = 24</span> &#x2705;</p><p>So <span class='math'>24 \\div 6 = 4</span>!</p><p>If you know your times tables, you know your dividing! &#x1F31F;</p>" },
      { name: "Division with Remainders",
        note: "<p>Sometimes things don\u2019t share evenly! &#x1F625;</p><p>Share 13 candies among 4 friends:</p><p>&#x1F36C;&#x1F36C;&#x1F36C; | &#x1F36C;&#x1F36C;&#x1F36C; | &#x1F36C;&#x1F36C;&#x1F36C; | &#x1F36C;&#x1F36C;&#x1F36C; + &#x1F36C; left over!</p><p><span class='math'>13 \\div 4 = 3 R 1</span></p><p>3 each with <b>1 remaining</b> (left over)! &#x2705;</p>" },
      { name: "Multiplication-Division Connection",
        note: "<p>Multiplying and dividing are a <b>family</b>! &#x1F46A;</p><p>If you know: <span class='math'>6 \\times 7 = 42</span></p><p>Then you also know:</p><ul><li><span class='math'>42 \\div 6 = 7</span> &#x2705;</li><li><span class='math'>42 \\div 7 = 6</span> &#x2705;</li></ul><p>One fact gives you three answers! &#x1F381;</p>" },
      // Challenge topics
      { name: "Long Division",
        note: "<p><b>Long division</b> has 4 steps! Remember: &#x1F4DD;</p><p><b>D</b>ivide, <b>M</b>ultiply, <b>S</b>ubtract, <b>B</b>ring down</p><p><span class='math'>84 \\div 4 = ?</span></p><ol><li>4 into 8 = <b>2</b> &#x2705;</li><li>2 \\times 4 = 8, subtract: 8 - 8 = 0</li><li>Bring down the 4</li><li>4 into 4 = <b>1</b> &#x2705;</li></ol><p>Answer: <span class='math'>21</span> &#x1F389;</p>" },
      { name: "Division by 7, 8, 9",
        note: "<p>For tricky dividing, think of times tables! &#x1F9E0;</p><p><span class='math'>56 \\div 8 = ?</span></p><p>Think: \u201C8 times <b>what</b> = 56?\u201D</p><p><span class='math'>8 \\times 7 = 56</span> &#x2705;</p><p>So <span class='math'>56 \\div 8 = 7</span>!</p><p>Times tables are your best friend here! &#x1F4AA;</p>" },
      { name: "Missing Dividend/Divisor",
        note: "<p>Find the mystery numbers! &#x1F575;&#xFE0F;</p><p><span class='math'>___ \\div 5 = 9</span></p><p>Think backwards: <span class='math'>9 \\times 5 = 45</span> &#x2705;</p><p><span class='math'>36 \\div ___ = 4</span></p><p>Think: \u201CWhat do I divide 36 by to get 4?\u201D</p><p><span class='math'>36 \\div 4 = 9</span> \u2192 Missing number is <b>9</b>! &#x2705;</p>" },
      { name: "Divisibility Rules",
        note: "<p>Quick tricks to check! &#x1F50D;</p><p>Can a number be divided evenly?</p><ul><li><b>By 2:</b> Last digit is 0, 2, 4, 6, or 8 &#x1F46F;</li><li><b>By 5:</b> Ends in 0 or 5 &#x270B;</li><li><b>By 10:</b> Ends in 0 &#x1F51F;</li><li><b>By 3:</b> Add up the digits \u2014 can THAT number be split by 3?</li></ul><p>Is 15 divisible by 3? 1+5=6, and 6\\div3=2. Yes! &#x2705;</p>" },
      { name: "Division Word Problems",
        note: "<p>Some words tell you to <b>divide</b>! &#x1F4AC;</p><p>Listen for:</p><ul><li>&#x1F91D; <b>share equally, split, divide</b></li><li>&#x1F465; <b>how many groups</b></li><li>&#x1F4E6; <b>how many in each group</b></li></ul><p>Example: 20 stickers shared with 5 friends. How many <b>each</b>?</p><p><span class='math'>20 \\div 5 = 4</span> each! &#x2705;</p>" }
    ],

    // ========================================================================
    //  WORLD 5 — Fraction Forest
    // ========================================================================
    5: [
      { name: "What is a Fraction?",
        note: "<p>A <b>fraction</b> is a piece of something! &#x1F355;</p><p>Cut a pizza into 4 equal slices. Eat 1 slice.</p><p>&#x1F355; &#x1F355; &#x1F355; &#x1F4A8;</p><p>You ate <span class='math'>\\frac{1}{4}</span> of the pizza!</p><p>1 out of 4 pieces. That\u2019s a fraction! &#x2705;</p>" },
      { name: "Numerator & Denominator",
        note: "<p>A fraction has a <b>top</b> and a <b>bottom</b>:</p><p style='font-size:1.3em;text-align:center;'><span class='math'>\\frac{3}{4}</span></p><ul><li>&#x2B06;&#xFE0F; <b>Top number (3)</b> = How many pieces you have</li><li>&#x2B07;&#xFE0F; <b>Bottom number (4)</b> = How many pieces total</li></ul><p>&#x1F4A1; The bottom tells you the size of each piece. The top tells you how many!</p>" },
      { name: "Equivalent Fractions",
        note: "<p>These fractions look different but mean the <b>same thing</b>! &#x1F92F;</p><p>&#x1F7E7;&#x2B1C; = &#x1F7E7;&#x1F7E7;&#x2B1C;&#x2B1C; = &#x1F7E7;&#x1F7E7;&#x1F7E7;&#x2B1C;&#x2B1C;&#x2B1C;</p><p><span class='math'>\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}</span></p><p>Half is half, no matter how many pieces! &#x1F31F;</p>" },
      { name: "Comparing Fractions",
        note: "<p>Which fraction is bigger? &#x1F914;</p><p>If the <b>bottom number is the same</b>, just look at the top!</p><p>&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C; vs &#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x2B1C;&#x2B1C;&#x2B1C;</p><p><span class='math'>\\frac{3}{8} &lt; \\frac{5}{8}</span> because 3 pieces &lt; 5 pieces! &#x2705;</p>" },
      { name: "Fractions on a Number Line",
        note: "<p>Fractions live <b>between</b> whole numbers! &#x1F4CF;</p><p>0 \u2500\u2500\u2500 <span class='math'>\\frac{1}{4}</span> \u2500\u2500\u2500 <span class='math'>\\frac{1}{2}</span> \u2500\u2500\u2500 <span class='math'>\\frac{3}{4}</span> \u2500\u2500\u2500 1</p><p><span class='math'>\\frac{1}{2}</span> is right in the <b>middle</b> of 0 and 1! &#x1F3AF;</p>" },
      // Challenge topics
      { name: "Simplifying Fractions",
        note: "<p><b>Simplify</b> = make the fraction smaller but keep it the same! &#x2702;&#xFE0F;</p><p><span class='math'>\\frac{6}{8}</span> \u2192 Both 6 and 8 can be split by 2!</p><p>6 \\div 2 = 3, 8 \\div 2 = 4</p><p><span class='math'>\\frac{6}{8} = \\frac{3}{4}</span> &#x2705; Same amount, simpler numbers!</p>" },
      { name: "Comparing Unlike Fractions",
        note: "<p>Different bottom numbers? Make them the <b>same</b> first! &#x1F504;</p><p>Which is bigger: <span class='math'>\\frac{2}{3}</span> or <span class='math'>\\frac{3}{4}</span>?</p><ol><li>Make both have bottom 12:</li><li><span class='math'>\\frac{2}{3} = \\frac{8}{12}</span></li><li><span class='math'>\\frac{3}{4} = \\frac{9}{12}</span></li></ol><p>9 &gt; 8, so <span class='math'>\\frac{3}{4}</span> is bigger! &#x2705;</p>" },
      { name: "Adding Fractions",
        note: "<p>Same bottom number? Just add the tops! &#x2795;</p><p>&#x1F7E6;&#x1F7E6;&#x2B1C;&#x2B1C;&#x2B1C; + &#x1F7E6;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C; = &#x1F7E6;&#x1F7E6;&#x1F7E6;&#x2B1C;&#x2B1C;</p><p><span class='math'>\\frac{2}{5} + \\frac{1}{5} = \\frac{3}{5}</span> &#x2705;</p><p>The bottom stays the same!</p>" },
      { name: "Subtracting Fractions",
        note: "<p>Same bottom number? Just subtract the tops! &#x2796;</p><p>&#x1F7E7;&#x1F7E7;&#x1F7E7;&#x1F7E7;&#x2B1C;&#x2B1C;&#x2B1C; take away &#x1F7E7;&#x1F7E7; = &#x1F7E7;&#x1F7E7;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;</p><p><span class='math'>\\frac{4}{7} - \\frac{2}{7} = \\frac{2}{7}</span> &#x2705;</p>" },
      { name: "Fraction Word Problems",
        note: "<p>Fractions are everywhere in real life! &#x1F30E;</p><ul><li>&#x1F370; Half a cake = <span class='math'>\\frac{1}{2}</span></li><li>&#x231A; Quarter of an hour = 15 minutes = <span class='math'>\\frac{1}{4}</span></li><li>&#x1F36A; Share 12 cookies among 3 friends = <span class='math'>\\frac{1}{3}</span> of 12 = 4 each!</li></ul>" }
    ],

    // ========================================================================
    //  WORLD 6 — Decimal Depths
    // ========================================================================
    6: [
      { name: "Decimal Place Value",
        note: "<p><b>Decimals</b> are numbers with a dot (.) in them! &#x1F4B0;</p><p>The dot is called the <b>decimal point</b>.</p><p>In <span class='math'>3.47</span>:</p><table class='note-table'><tr><td>3</td><td><b>.</b></td><td>4</td><td>7</td></tr><tr><td>Ones</td><td></td><td>Tenths</td><td>Hundredths</td></tr></table><p>After the dot, digits get <b>smaller and smaller</b>! &#x1F52C;</p>" },
      { name: "Reading & Writing Decimals",
        note: "<p>How to read decimals out loud! &#x1F4E2;</p><p><span class='math'>2.75</span> = \u201Ctwo <b>and</b> seventy-five hundredths\u201D</p><p><span class='math'>0.5</span> = \u201Cfive tenths\u201D (that\u2019s the same as a half! &#x00BD;)</p><p>&#x1F4A1; The dot means \u201Cand\u201D!</p>" },
      { name: "Comparing Decimals",
        note: "<p>Which decimal is bigger? &#x1F914;</p><p>Line up the dots and check left to right!</p><p><span class='math'>0.3</span> vs <span class='math'>0.29</span></p><p>&#x1F4A1; Add a zero to make it easier: 0.<b>30</b> vs 0.<b>29</b></p><p>30 &gt; 29, so <span class='math'>0.3 &gt; 0.29</span> &#x2705;</p>" },
      { name: "Rounding Decimals",
        note: "<p>Rounding decimals works the same way! &#x1F3AF;</p><p>Round <span class='math'>3.47</span> to one decimal:</p><p>Look at the next digit: <b>7</b></p><ul><li>7 is 5 or more \u2192 round UP! &#x2B06;&#xFE0F;</li></ul><p><span class='math'>3.47 \\approx 3.5</span> &#x2705;</p>" },
      { name: "Decimals on a Number Line",
        note: "<p>Decimals live <b>between</b> whole numbers! &#x1F4CF;</p><p>Between 0 and 1:</p><p>0 \u2500 0.1 \u2500 0.2 \u2500 0.3 \u2500 0.4 \u2500 <b>0.5</b> \u2500 0.6 \u2500 0.7 \u2500 0.8 \u2500 0.9 \u2500 1</p><p>0.5 is right in the <b>middle</b>! &#x1F3AF; Just like <span class='math'>\\frac{1}{2}</span>!</p>" },
      // Challenge topics
      { name: "Adding Decimals",
        note: "<p>Adding decimals? Line up the dots! &#x1F4CD;</p><ol><li>Stack the numbers with dots lined up</li><li>Add zeros if one number is shorter</li><li>Add like normal!</li><li>Keep the dot in the same spot</li></ol><p><span class='math'>1.5 + 2.3 = 3.8</span> &#x2705;</p>" },
      { name: "Subtracting Decimals",
        note: "<p>Subtracting decimals? Same trick \u2014 line up the dots! &#x1F4CD;</p><ol><li>Stack with dots lined up</li><li>Add zeros if needed</li><li>Subtract like normal!</li><li>Keep the dot in the same spot</li></ol><p><span class='math'>5.7 - 2.3 = 3.4</span> &#x2705;</p>" },
      { name: "Decimals to Fractions",
        note: "<p>Decimals and fractions are <b>buddies</b>! &#x1F46B;</p><ul><li>0.5 = <span class='math'>\\frac{1}{2}</span> &#x1F355; (half!)</li><li>0.25 = <span class='math'>\\frac{1}{4}</span> &#x1F355; (quarter!)</li><li>0.75 = <span class='math'>\\frac{3}{4}</span> &#x1F355; (three quarters!)</li></ul><p>&#x1F4A1; 0.5 = 5 out of 10 = <span class='math'>\\frac{5}{10} = \\frac{1}{2}</span></p>" },
      { name: "Fractions to Decimals",
        note: "<p>Turn a fraction into a decimal by dividing! &#x2702;&#xFE0F;</p><p>Top \\div bottom = decimal</p><p><span class='math'>\\frac{3}{4}</span> = 3 \\div 4 = <span class='math'>0.75</span></p><p>Remember these friends:</p><ul><li><span class='math'>\\frac{1}{2}</span> = 0.5</li><li><span class='math'>\\frac{1}{4}</span> = 0.25</li><li><span class='math'>\\frac{1}{5}</span> = 0.2</li></ul>" },
      { name: "Decimal Word Problems",
        note: "<p>You use decimals with <b>money</b> every day! &#x1F4B5;</p><p>$3.50 + $2.75 = ?</p><p>Line up the dots:</p><p>$3.50 + $2.75 = <span class='math'>$6.25</span> &#x2705;</p><p>&#x1F4A1; Always line up the dots when adding or subtracting!</p>" }
    ],

    // ========================================================================
    //  WORLD 7 — Shape Stronghold
    // ========================================================================
    7: [
      { name: "Identifying 2D Shapes",
        note: "<p>Flat shapes you can draw! &#x270F;&#xFE0F;</p><ul><li>&#x1F53A; <b>Triangle</b>: 3 sides</li><li>&#x1F7E7; <b>Square</b>: 4 equal sides, 4 square corners</li><li>&#x1F7E6; <b>Rectangle</b>: 4 sides (two long, two short), 4 square corners</li><li>&#x1F534; <b>Circle</b>: Perfectly round! No corners.</li><li>&#x2B1F; <b>Pentagon</b>: 5 sides | <b>Hexagon</b>: 6 sides</li></ul>" },
      { name: "Shape Properties",
        note: "<p>Every shape has special features! &#x1F50D;</p><ul><li><b>Sides</b> = straight edges</li><li><b>Corners</b> (vertices) = where sides meet</li><li><b>Angles</b> = the space at each corner</li></ul><p>&#x1F53A; Triangle: 3 sides, 3 corners</p><p>&#x1F7E6; Rectangle: 4 sides, 4 corners</p><p>&#x1F534; Circle: 0 sides, 0 corners! &#x1F92F;</p>" },
      { name: "Lines of Symmetry",
        note: "<p>Can you fold a shape so both halves <b>match perfectly</b>? &#x1F98B;</p><p>That fold line is called a <b>line of symmetry</b>!</p><ul><li>&#x1F7E7; Square: 4 fold lines &#x2702;&#xFE0F;</li><li>&#x1F7E6; Rectangle: 2 fold lines &#x2702;&#xFE0F;</li><li>&#x1F534; Circle: You can fold it anywhere! &#x267E;&#xFE0F;</li></ul><p>Think: both halves are like a <b>mirror</b>! &#x1FA9E;</p>" },
      { name: "Classifying Triangles",
        note: "<p>Triangles come in 3 types by their sides! &#x1F53A;</p><ul><li><b>All sides equal</b> &#x1F4CF;&#x1F4CF;&#x1F4CF; = <b>Equilateral</b> (like a yield sign!)</li><li><b>Two sides equal</b> &#x1F4CF;&#x1F4CF; = <b>Isosceles</b> (like a tent!)</li><li><b>No sides equal</b> = <b>Scalene</b> (all different!)</li></ul>" },
      { name: "Classifying Quadrilaterals",
        note: "<p>Shapes with <b>4 sides</b> have special names! &#x1F3F7;&#xFE0F;</p><ul><li>&#x1F7E7; <b>Square</b>: 4 equal sides + 4 square corners</li><li>&#x1F7E6; <b>Rectangle</b>: 2 long + 2 short sides + 4 square corners</li><li>&#x1F4A0; <b>Rhombus</b>: 4 equal sides (tilted square!)</li><li>&#x25B1; <b>Parallelogram</b>: Opposite sides match</li><li>&#x23E2; <b>Trapezoid</b>: Only 1 pair of sides that match direction</li></ul>" },
      // Challenge topics
      { name: "3D Shapes",
        note: "<p>3D shapes pop out \u2014 you can hold them! &#x1F91A;</p><ul><li>&#x1F9CA; <b>Cube</b>: Like a dice! 6 flat square faces</li><li>&#x26BD; <b>Sphere</b>: Like a ball! Perfectly round</li><li>&#x1F6E2;&#xFE0F; <b>Cylinder</b>: Like a can! 2 circles + curved side</li><li>&#x1F3D4;&#xFE0F; <b>Cone</b>: Like an ice cream cone! 1 circle + point</li><li>&#x1F6D6; <b>Pyramid</b>: Triangles meeting at a point on top</li></ul>" },
      { name: "Parallel & Perpendicular",
        note: "<p><b>Parallel lines</b> go the same way \u2014 they never touch! &#x1F6E4;&#xFE0F;</p><p>Think of railroad tracks: = = = = = =</p><p><b>Perpendicular lines</b> cross to make a perfect corner! &#x271E;</p><p>Think of a plus sign: <b>+</b></p>" },
      { name: "Congruent & Similar Shapes",
        note: "<p><b>Congruent</b> = exactly the same! Like twins! &#x1F46F;</p><p>&#x1F7E6; and &#x1F7E6; \u2190 Same size, same shape &#x2705;</p><p><b>Similar</b> = same shape, different size! Like a photo and a poster! &#x1F5BC;&#xFE0F;</p><p>&#x25A0; and &#x25AA;&#xFE0F; \u2190 Same shape, different size &#x2705;</p>" },
      { name: "Perimeter of Shapes",
        note: "<p><b>Perimeter</b> = the distance all the way around! &#x1F3C3;</p><p>Like walking around the edge of a playground!</p><p>For a rectangle with sides 5 and 3:</p><p>5 + 3 + 5 + 3 = <span class='math'>16</span> &#x2705;</p><p>Or: 2 \\times 5 + 2 \\times 3 = 10 + 6 = <span class='math'>16</span></p>" },
      { name: "Shape Word Problems",
        note: "<p>Shapes are everywhere in real life! &#x1F30D;</p><ul><li>&#x1F3E0; <b>Fencing a yard</b> = find the perimeter!</li><li>&#x1F9F1; <b>Tiling a floor</b> = find the area!</li><li>&#x1F3DB;&#xFE0F; <b>Buildings</b> are full of rectangles and triangles!</li></ul><p>Look around \u2014 how many shapes can you spot? &#x1F440;</p>" }
    ],

    // ========================================================================
    //  WORLD 8 — Measurement Maze
    // ========================================================================
    8: [
      { name: "Length",
        note: "<p>How long is it? &#x1F4CF;</p><ul><li>&#x1F4CD; <b>Millimeter (mm)</b>: Tiny! Like the thickness of a coin</li><li>&#x1F48E; <b>Centimeter (cm)</b>: About the width of your fingernail</li><li>&#x1F6AA; <b>Meter (m)</b>: About the width of a door</li><li>&#x1F697; <b>Kilometer (km)</b>: A long walk! About 10 minutes</li></ul>" },
      { name: "Weight & Mass",
        note: "<p>How heavy is it? &#x2696;&#xFE0F;</p><ul><li>&#x1F4CE; <b>Gram (g)</b>: A paperclip = about 1 gram (super light!)</li><li>&#x1F4DA; <b>Kilogram (kg)</b>: A big book = about 1 kilogram</li></ul><p>&#x1F4A1; 1 kg = 1,000 grams!</p><p>That\u2019s 1,000 paperclips! &#x1F4CE;&#xD7;1000</p>" },
      { name: "Capacity",
        note: "<p>How much can it hold? &#x1F95B;</p><ul><li>&#x1F4A7; <b>Milliliter (mL)</b>: About 20 drops of water</li><li>&#x1F9C3; <b>Liter (L)</b>: A big water bottle!</li></ul><p>&#x1F4A1; 1 liter = 1,000 mL!</p><p>Your water bottle is about 500 mL = half a liter!</p>" },
      { name: "Converting Units",
        note: "<p>Switching between sizes! &#x1F504;</p><p><b>Big to small = multiply!</b> (more small pieces)</p><p>1 meter = 100 cm, so 3 meters = <span class='math'>300</span> cm &#x2705;</p><p><b>Small to big = divide!</b> (fewer big pieces)</p><p>5,000 grams = 5,000 \\div 1,000 = <span class='math'>5</span> kg &#x2705;</p>" },
      { name: "Telling Time",
        note: "<p>Reading a clock! &#x1F553;</p><ul><li>&#x1F448; <b>Short hand</b> = the hour</li><li>&#x1F449; <b>Long hand</b> = the minutes</li></ul><p>Each number = 5 minutes!</p><p>&#x1F553; Long hand on 12 = <b>:00</b></p><p>&#x1F555; Long hand on 6 = <b>:30</b> (half past!)</p><p>&#x1F552; Long hand on 3 = <b>:15</b> (quarter past!)</p>" },
      // Challenge topics
      { name: "Elapsed Time",
        note: "<p><b>Elapsed time</b> = how much time went by? &#x23F1;&#xFE0F;</p><p>Count forward from start to end!</p><p>From 2:30 to 4:15:</p><ol><li>2:30 to 4:00 = 1 hour 30 minutes</li><li>4:00 to 4:15 = 15 more minutes</li></ol><p>Total: <b>1 hour 45 minutes</b>! &#x2705;</p>" },
      { name: "Temperature",
        note: "<p>How hot or cold? &#x1F321;&#xFE0F;</p><ul><li>&#x2744;&#xFE0F; <b>0\u00B0C</b> = water freezes (brrr!)</li><li>&#x1F3E0; <b>20\u00B0C</b> = nice room temperature</li><li>&#x2615; <b>100\u00B0C</b> = water boils (hot!)</li></ul><p>&#x1F4A1; <b>Celsius (\u00B0C)</b> is used in most places. <b>Fahrenheit (\u00B0F)</b> is used in the US!</p>" },
      { name: "US Customary Units",
        note: "<p>Units used in America! &#x1F1FA;&#x1F1F8;</p><p><b>Length:</b></p><ul><li>&#x1F4CF; 12 inches = 1 foot</li><li>&#x1F9CD; 3 feet = 1 yard</li></ul><p><b>Weight:</b></p><ul><li>&#x2696;&#xFE0F; 16 ounces = 1 pound</li></ul><p><b>Liquid:</b></p><ul><li>&#x1F95B; 4 cups = 1 quart, 4 quarts = 1 gallon</li></ul>" },
      { name: "Choosing Units",
        note: "<p>Pick the right tool for the job! &#x1F527;</p><ul><li>&#x1F41C; Length of an ant \u2192 <b>mm</b> or <b>cm</b> (tiny!)</li><li>&#x1F9CD; Height of a person \u2192 <b>cm</b> or <b>m</b></li><li>&#x1F697; Distance between cities \u2192 <b>km</b> or <b>miles</b> (big!)</li><li>&#x1F34E; Weight of an apple \u2192 <b>grams</b></li></ul>" },
      { name: "Measurement Word Problems",
        note: "<p>Measuring in real life! &#x1F30D;</p><p>Ask yourself:</p><ul><li>&#x1F4CF; How <b>long</b>?</li><li>&#x2696;&#xFE0F; How <b>heavy</b>?</li><li>&#x1F95B; How <b>much liquid</b>?</li><li>&#x23F0; How <b>long did it take</b>?</li></ul><p>&#x1F4A1; Check the units! Are they the same? If not, convert first! &#x1F504;</p>" }
    ],

    // ========================================================================
    //  WORLD 9 — Area Arena
    // ========================================================================
    9: [
      { name: "Counting Square Units",
        note: "<p><b>Area</b> = how much space is inside a shape! &#x1F7E9;</p><p>Count the little squares inside:</p><p>&#x1F7E9;&#x1F7E9;&#x1F7E9;<br>&#x1F7E9;&#x1F7E9;&#x1F7E9;</p><p>That\u2019s <b>6 square units</b>! &#x2705;</p>" },
      { name: "Area of Rectangles",
        note: "<p>For rectangles, there\u2019s a shortcut! &#x1F680;</p><p><b>Area = length \\times width</b></p><p>&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;<br>&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;<br>&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;</p><p>5 across \\times 3 down = <span class='math'>15</span> square units! &#x2705;</p>" },
      { name: "Perimeter of Rectangles",
        note: "<p><b>Perimeter</b> = walk all the way around the outside! &#x1F3C3;</p><p>A rectangle with sides 8 and 5:</p><p>8 + 5 + 8 + 5 = <span class='math'>26</span> &#x2705;</p><p>Or the fast way: 2 \\times 8 + 2 \\times 5 = 16 + 10 = <span class='math'>26</span></p>" },
      { name: "Area of Squares",
        note: "<p>A square has all sides the <b>same</b>! &#x1F7E7;</p><p><b>Area = side \\times side</b></p><p>&#x1F7E7;&#x1F7E7;&#x1F7E7;&#x1F7E7;<br>&#x1F7E7;&#x1F7E7;&#x1F7E7;&#x1F7E7;<br>&#x1F7E7;&#x1F7E7;&#x1F7E7;&#x1F7E7;<br>&#x1F7E7;&#x1F7E7;&#x1F7E7;&#x1F7E7;</p><p>4 \\times 4 = <span class='math'>16</span> square units! &#x2705;</p>" },
      { name: "Area vs Perimeter",
        note: "<p>Don\u2019t mix them up! &#x1F914;</p><p><b>Area</b> &#x1F7E9; = space <b>inside</b> (square units)</p><p><b>Perimeter</b> &#x1F3C3; = distance <b>around</b> the edge</p><p>&#x1F4A1; Two shapes can have the same area but different perimeters!</p>" },
      // Challenge topics
      { name: "Area of Triangles",
        note: "<p>A triangle is <b>half a rectangle</b>! &#x2702;&#xFE0F;</p><p><b>Area = \\frac{1}{2} \\times base \\times height</b></p><p>Base = 10, Height = 6:</p><p>\\frac{1}{2} \\times 10 \\times 6 = <span class='math'>30</span> &#x2705;</p><p>Think: make a rectangle, then cut it in half! &#x1F4A1;</p>" },
      { name: "Area of Parallelograms",
        note: "<p>A parallelogram is like a pushed-over rectangle! &#x1F4A8;</p><p><b>Area = base \\times height</b></p><p>&#x1F4A1; The height goes <b>straight up</b> (not along the slanted side!)</p><p>Base = 8, Height = 5: Area = <span class='math'>40</span> &#x2705;</p>" },
      { name: "Composite Shapes",
        note: "<p><b>Weird shapes?</b> Break them into rectangles! &#x1F9E9;</p><p>For an L-shape:</p><ol><li>&#x2702;&#xFE0F; Cut it into 2 rectangles</li><li>&#x1F4D0; Find each area</li><li>&#x2795; Add them up!</li></ol><p>Like solving a puzzle! &#x1F9E9;</p>" },
      { name: "Missing Dimensions",
        note: "<p>Know the area? Find the missing side! &#x1F575;&#xFE0F;</p><p>Area = length \\times width</p><p>So: <b>width = Area \\div length</b></p><p>Area = 24, length = 8:</p><p>24 \\div 8 = <span class='math'>3</span> &#x2705;</p><p>The missing side is 3!</p>" },
      { name: "Area & Perimeter Word Problems",
        note: "<p>When do you use each? &#x1F914;</p><ul><li>&#x1F7E9; <b>Area</b> (inside space): carpet for a room, paint for a wall, grass for a field</li><li>&#x1F3C3; <b>Perimeter</b> (around the edge): fence for a yard, border for a picture</li></ul><p>&#x1F4A1; \u201CHow much space?\u201D = area. \u201CHow far around?\u201D = perimeter.</p>" }
    ],

    // ========================================================================
    //  WORLD 10 — Angle Academy
    // ========================================================================
    10: [
      { name: "Types of Angles",
        note: "<p>An angle is the <b>opening between two lines</b>! &#x1F4D0;</p><ul><li>&#x1F4CC; <b>Acute</b> = small opening (less than 90\u00B0) \u2190 like a pizza slice!</li><li>&#x1F532; <b>Right</b> = perfect square corner (exactly 90\u00B0) \u2190 like the letter L!</li><li>&#x1F4E2; <b>Obtuse</b> = wide opening (more than 90\u00B0) \u2190 like a lazy chair lean!</li><li>&#x2796; <b>Straight</b> = flat line (180\u00B0)</li></ul>" },
      { name: "Measuring Angles",
        note: "<p>We use a <b>protractor</b> to measure angles! &#x1F4D0;</p><ol><li>&#x1F4CC; Put the center on the corner point</li><li>&#x1F4CF; Line up one side with 0\u00B0</li><li>&#x1F440; Read where the other side points!</li></ol><p>Degrees (\u00B0) tell us how big the angle is!</p>" },
      { name: "Complementary Angles",
        note: "<p>Two angles that add up to <b>90\u00B0</b> are <b>complementary</b>! &#x1F91D;</p><p>They fit together to make a square corner! &#x1F532;</p><p>If one angle is 35\u00B0:</p><p>90\u00B0 - 35\u00B0 = <span class='math'>55\\degree</span></p><p>35\u00B0 + 55\u00B0 = 90\u00B0 &#x2705;</p>" },
      { name: "Supplementary Angles",
        note: "<p>Two angles that add up to <b>180\u00B0</b> are <b>supplementary</b>! &#x1F91D;</p><p>They fit together to make a straight line! &#x2796;</p><p>If one angle is 120\u00B0:</p><p>180\u00B0 - 120\u00B0 = <span class='math'>60\\degree</span></p><p>120\u00B0 + 60\u00B0 = 180\u00B0 &#x2705;</p>" },
      { name: "Triangle Angle Sum",
        note: "<p>The 3 angles in <b>every triangle</b> always add up to <b>180\u00B0</b>! &#x1F53A;</p><p>If two angles are 60\u00B0 and 70\u00B0, what\u2019s the third?</p><p>180\u00B0 - 60\u00B0 - 70\u00B0 = <span class='math'>50\\degree</span> &#x2705;</p><p>This ALWAYS works! &#x1F31F;</p>" },
      // Challenge topics
      { name: "Vertical Angles",
        note: "<p>When two lines cross like an <b>X</b>, they make 4 angles! &#x2716;&#xFE0F;</p><p>The angles across from each other are called <b>vertical angles</b>.</p><p>&#x1F4A1; Vertical angles are always <b>equal</b>!</p><p>If one is 40\u00B0, the one across is also 40\u00B0! &#x2705;</p>" },
      { name: "Quadrilateral Angles",
        note: "<p>4-sided shapes always have angles that add to <b>360\u00B0</b>! &#x1F7E7;</p><p>Think of a rectangle:</p><p>90\u00B0 + 90\u00B0 + 90\u00B0 + 90\u00B0 = 360\u00B0 &#x2705;</p><p>This works for ALL 4-sided shapes! &#x1F31F;</p>" },
      { name: "Regular Polygon Angles",
        note: "<p>Shapes with <b>all sides and angles equal</b> are special! &#x2B50;</p><ul><li>&#x1F53A; Triangle (3 sides): each angle = <b>60\u00B0</b></li><li>&#x1F7E7; Square (4 sides): each angle = <b>90\u00B0</b></li><li>&#x2B21; Hexagon (6 sides): each angle = <b>120\u00B0</b></li></ul><p>More sides = bigger angles! &#x1F4C8;</p>" },
      { name: "Finding Missing Angles",
        note: "<p>Use these rules to find hidden angles! &#x1F575;&#xFE0F;</p><ul><li>&#x2796; Straight line = <b>180\u00B0</b></li><li>&#x1F504; Full turn = <b>360\u00B0</b></li><li>&#x1F53A; Triangle = <b>180\u00B0</b></li><li>&#x2716;&#xFE0F; Across angles are <b>equal</b></li></ul><p>Subtract what you know to find what\u2019s missing!</p>" },
      { name: "Angle Word Problems",
        note: "<p>Angles are everywhere! &#x1F440;</p><ul><li>&#x1F553; Clock hands make angles!</li><li>&#x1F355; Pizza slices are angles!</li><li>&#x1F3C2; Ramps and slides have angles!</li><li>&#x1F504; Turning around = 360\u00B0!</li></ul><p>A quarter turn = 90\u00B0, half turn = 180\u00B0, full spin = 360\u00B0! &#x1F4AB;</p>" }
    ],

    // ========================================================================
    //  WORLD 11 — Factor Fortress
    // ========================================================================
    11: [
      { name: "Finding Factors",
        note: "<p>A <b>factor</b> is a number that divides evenly (no leftovers)! &#x1F4E6;</p><p>Factors of 12: What times what = 12?</p><ul><li>1 \\times 12 &#x2705;</li><li>2 \\times 6 &#x2705;</li><li>3 \\times 4 &#x2705;</li></ul><p>So the factors are: <b>1, 2, 3, 4, 6, 12</b> &#x1F31F;</p>" },
      { name: "Prime Numbers",
        note: "<p>A <b>prime number</b> can only be divided by 1 and itself! &#x1F48E;</p><p>Like a super-strong number that can\u2019t be broken! &#x1F4AA;</p><p>&#x1F48E; 2, 3, 5, 7, 11, 13, 17, 19, 23, 29\u2026</p><p>&#x1F6AB; 1 is NOT prime (too small!)</p><p>&#x1F4A1; 2 is the only <b>even</b> prime!</p>" },
      { name: "Composite Numbers",
        note: "<p>A <b>composite number</b> can be broken into smaller pieces! &#x1F9E9;</p><p>It has <b>more than 2 factors</b>.</p><p>Examples: 4, 6, 8, 9, 10, 12\u2026</p><p>&#x1F4A1; 6 = 2 \\times 3 (it breaks apart!)</p><p>If it\u2019s not prime and not 1, it\u2019s composite!</p>" },
      { name: "Multiples",
        note: "<p>A <b>multiple</b> = what you get when you keep multiplying! &#x1F501;</p><p>Multiples of 6:</p><p>6 &#x27A1;&#xFE0F; 12 &#x27A1;&#xFE0F; 18 &#x27A1;&#xFE0F; 24 &#x27A1;&#xFE0F; 30 &#x27A1;&#xFE0F; 36\u2026</p><p>&#x1F4A1; It\u2019s just the times table for that number!</p><p>6 \\times 1 = 6, 6 \\times 2 = 12, 6 \\times 3 = 18\u2026</p>" },
      { name: "Divisibility Rules",
        note: "<p>Quick tricks to check! &#x1F50D;</p><ul><li><b>By 2:</b> Last digit is even (0, 2, 4, 6, 8) &#x1F46F;</li><li><b>By 3:</b> Add the digits \u2014 is THAT number divisible by 3? &#x1F914;</li><li><b>By 5:</b> Ends in 0 or 5 &#x270B;</li><li><b>By 9:</b> Add the digits \u2014 divisible by 9?</li><li><b>By 10:</b> Ends in 0 &#x1F51F;</li></ul>" },
      // Challenge topics
      { name: "Prime Factorization",
        note: "<p>Break a number into its <b>prime pieces</b>! &#x1F333; (Factor Tree!)</p><p><span class='math'>36</span>:</p><ol><li>36 = 6 \\times 6</li><li>6 = 2 \\times 3, 6 = 2 \\times 3</li><li>So 36 = 2 \\times 2 \\times 3 \\times 3 &#x2705;</li></ol><p>Keep breaking until all pieces are prime! &#x1F48E;</p>" },
      { name: "Greatest Common Divisor",
        note: "<p><b>GCD</b> = the biggest factor two numbers share! &#x1F91D;</p><p>GCD of 12 and 18:</p><ul><li>Factors of 12: 1, 2, 3, 4, <b>6</b>, 12</li><li>Factors of 18: 1, 2, 3, <b>6</b>, 9, 18</li></ul><p>They both have 6! GCD = <b>6</b> &#x2705;</p>" },
      { name: "Least Common Multiple",
        note: "<p><b>LCM</b> = the smallest number they both fit into! &#x1F3AF;</p><p>LCM of 4 and 6:</p><ul><li>4s: 4, 8, <b>12</b>, 16, 20\u2026</li><li>6s: 6, <b>12</b>, 18, 24\u2026</li></ul><p>They both hit 12 first! LCM = <b>12</b> &#x2705;</p>" },
      { name: "Factor Pairs",
        note: "<p><b>Factor pairs</b> = two numbers that multiply to give your number! &#x1F46B;</p><p>Factor pairs of 24:</p><ul><li>1 \\times 24 &#x1F46B;</li><li>2 \\times 12 &#x1F46B;</li><li>3 \\times 8 &#x1F46B;</li><li>4 \\times 6 &#x1F46B;</li></ul><p>That\u2019s all of them! 4 pairs! &#x1F31F;</p>" },
      { name: "Factor & Multiple Word Problems",
        note: "<p>When do you use these? &#x1F914;</p><ul><li>&#x1F4E6; <b>Sharing equally</b> into groups \u2192 use factors!</li><li>&#x1F4C5; <b>When will events happen together?</b> \u2192 use LCM!</li><li>&#x1F465; <b>Biggest equal groups?</b> \u2192 use GCD!</li></ul><p>Example: Hot dogs come in packs of 8, buns in packs of 6. When do they match? LCM = <b>24</b>! &#x1F32D;</p>" }
    ],

    // ========================================================================
    //  WORLD 12 — Ratio Ridge
    // ========================================================================
    12: [
      { name: "Understanding Ratios",
        note: "<p>A <b>ratio</b> compares two things! &#x1F534;&#x1F534;&#x1F534; and &#x1F535;&#x1F535;&#x1F535;&#x1F535;&#x1F535;</p><p>3 red to 5 blue = <b>3 : 5</b></p><p>You can write it as:</p><ul><li>3 : 5</li><li>3 to 5</li><li><span class='math'>\\frac{3}{5}</span></li></ul>" },
      { name: "Writing Ratios",
        note: "<p><b>Order matters!</b> &#x26A0;&#xFE0F;</p><p>&#x1F431;&#x1F431;&#x1F431; and &#x1F436;&#x1F436;&#x1F436;&#x1F436;&#x1F436;</p><ul><li>Cats to dogs = <b>3 : 5</b></li><li>Dogs to cats = <b>5 : 3</b> (flipped!)</li><li>Cats to total = <b>3 : 8</b></li></ul><p>Always read carefully which comes first! &#x1F440;</p>" },
      { name: "Equivalent Ratios",
        note: "<p>These ratios look different but mean the <b>same thing</b>! &#x1F46B;</p><p>2 : 3 = 4 : 6 = 6 : 9</p><p>&#x1F4A1; Multiply BOTH sides by the same number!</p><p>2 : 3 \\times 2 = 4 : 6 &#x2705;</p><p>2 : 3 \\times 3 = 6 : 9 &#x2705;</p>" },
      { name: "Simplifying Ratios",
        note: "<p>Make a ratio simpler! Divide both sides by the same number &#x2702;&#xFE0F;</p><p>12 : 8</p><p>Both can be divided by 4:</p><p>12 \\div 4 = 3, 8 \\div 4 = 2</p><p><b>12 : 8 = 3 : 2</b> &#x2705; Much simpler!</p>" },
      { name: "Unit Rates",
        note: "<p>A <b>unit rate</b> means \u201Cfor each 1\u201D! &#x261D;&#xFE0F;</p><p>&#x1F4B0; $15 for 3 bags \u2192 $5 <b>per bag</b></p><p>&#x1F697; 120 miles in 2 hours \u2192 60 miles <b>per hour</b></p><p>&#x1F4A1; Divide to find the rate for 1!</p>" },
      // Challenge topics
      { name: "Solving Proportions",
        note: "<p>Two equal ratios make a <b>proportion</b>! &#x2696;&#xFE0F;</p><p><span class='math'>\\frac{2}{3} = \\frac{?}{9}</span></p><p>&#x1F4A1; Cross multiply!</p><p>2 \\times 9 = 3 \\times ? \u2192 18 = 3 \\times ? \u2192 ? = <b>6</b> &#x2705;</p>" },
      { name: "Rate Problems",
        note: "<p>Rates help us compare! &#x1F914;</p><p>Which is cheaper?</p><ul><li>&#x1F34E; $3.60 for 4 apples = $0.90 each</li><li>&#x1F34E; $5.40 for 6 apples = $0.90 each</li></ul><p>Same price! &#x1F4B0;</p><p>&#x1F4A1; Divide to find the price for ONE.</p>" },
      { name: "Scale Drawings",
        note: "<p>Maps and models use <b>scale</b>! &#x1F5FA;&#xFE0F;</p><p>Scale 1 : 100 means:</p><p>1 cm on the paper = 100 cm in real life!</p><p>&#x1F4CF; If a room is 5 cm on the drawing:</p><p>5 \\times 100 = <b>500 cm</b> = 5 meters in real life! &#x1F3E0;</p>" },
      { name: "Percent as Ratio",
        note: "<p><b>Percent</b> means \u201Cout of 100\u201D! &#x1F4AF;</p><p>25% = 25 out of 100</p><p>&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x1F7E6;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;&#x2B1C;</p><p>25% = <span class='math'>\\frac{25}{100} = \\frac{1}{4}</span> = one quarter! &#x2705;</p>" },
      { name: "Ratio Word Problems",
        note: "<p>Ratios are everywhere! &#x1F30D;</p><ul><li>&#x1F373; <b>Recipes:</b> 2 cups flour to 1 cup sugar</li><li>&#x1F5FA;&#xFE0F; <b>Maps:</b> 1 inch = 10 miles</li><li>&#x1F3A8; <b>Mixing paint:</b> 3 parts blue to 1 part white</li></ul><p>&#x1F4A1; Always check: what two things are being compared?</p>" }
    ],

    // ========================================================================
    //  WORLD 13 — Data Dungeon
    // ========================================================================
    13: [
      { name: "Reading Bar Graphs",
        note: "<p>A <b>bar graph</b> uses tall and short bars! &#x1F4CA;</p><p>Taller bar = more! Shorter bar = less!</p><p>&#x1F4A1; Always check the numbers on the side to see what each bar means!</p><p>Which bar is tallest? That\u2019s the winner! &#x1F3C6;</p>" },
      { name: "Reading Pictographs",
        note: "<p>A <b>pictograph</b> uses pictures instead of numbers! &#x1F5BC;&#xFE0F;</p><p>&#x2B50;&#x2B50;&#x2B50; could mean 15 students if each &#x2B50; = 5!</p><p>&#x26A0;&#xFE0F; Always check the <b>key</b>! It tells you what each picture means!</p>" },
      { name: "Reading Line Plots",
        note: "<p>A <b>line plot</b> shows data on a number line with X marks! &#x274C;</p><p>Each X = one answer.</p><p>Where there are LOTS of X marks = that\u2019s the most common answer! &#x1F4CD;</p>" },
      { name: "Finding the Mean",
        note: "<p>The <b>mean</b> is the average! &#x1F4CA;</p><p>&#x1F4A1; Add everything up, then divide by how many there are!</p><p>Scores: 4, 8, 6, 10, 12</p><ol><li>Add: 4 + 8 + 6 + 10 + 12 = <b>40</b></li><li>Count: <b>5</b> numbers</li><li>Divide: 40 \\div 5 = <span class='math'>8</span> &#x2705;</li></ol>" },
      { name: "Finding the Median",
        note: "<p>The <b>median</b> is the <b>middle</b> number! &#x1F3AF;</p><p>Put them in order first:</p><p>3, 5, <b>7</b>, 9, 11</p><p>The one in the middle is <b>7</b>! &#x2705;</p><p>&#x1F4A1; If there are two middles, add them and divide by 2!</p>" },
      // Challenge topics
      { name: "Finding the Mode",
        note: "<p>The <b>mode</b> is the number that shows up the <b>most</b>! &#x1F451;</p><p>2, <b>3</b>, <b>3</b>, 5, 7, <b>3</b>, 8</p><p>3 appears 3 times \u2014 more than any other number!</p><p>Mode = <b>3</b> &#x2705;</p><p>&#x1F4A1; Sometimes there\u2019s no mode (all different!) or two modes!</p>" },
      { name: "Finding the Range",
        note: "<p>The <b>range</b> tells you how spread out the numbers are! &#x1F4CF;</p><p><b>Biggest - Smallest = Range</b></p><p>Numbers: 4, 8, 2, 10, 6</p><p>Biggest = 10, Smallest = 2</p><p>10 - 2 = <span class='math'>8</span> &#x2705;</p>" },
      { name: "Making Predictions",
        note: "<p>Use data to <b>guess</b> what might happen! &#x1F52E;</p><p>If 6 out of 10 kids like pizza &#x1F355;:</p><p>In a school of 200 kids, about how many like pizza?</p><p>6 out of 10 = 60%</p><p>200 \\times 0.6 = about <b>120 kids</b>! &#x1F355;</p>" },
      { name: "Circle Graphs",
        note: "<p>A <b>pie chart</b> looks like a pizza! &#x1F355;</p><p>The whole circle = <b>100%</b> (everything!)</p><p>Each slice shows a part of the whole.</p><p>A big slice = a lot! A tiny slice = just a little! &#x1F4A1;</p>" },
      { name: "Data Word Problems",
        note: "<p>Data helps us decide things! &#x1F4CB;</p><p>Steps:</p><ol><li>&#x1F4DD; <b>Collect</b> the data</li><li>&#x1F4CA; <b>Organize</b> it (graph or chart)</li><li>&#x1F440; <b>Look</b> at it carefully</li><li>&#x1F4A1; <b>Answer</b> the question!</li></ol>" }
    ],

    // ========================================================================
    //  WORLD 14 — Logic Labyrinth
    // ========================================================================
    14: [
      { name: "Number Patterns",
        note: "<p>A <b>pattern</b> follows a secret rule! &#x1F50D;</p><p>Can you find it?</p><ul><li>2, 5, 8, 11, <b>?</b> \u2192 Adding 3 each time! Next: <b>14</b> &#x2705;</li><li>1, 2, 4, 8, <b>?</b> \u2192 Doubling each time! Next: <b>16</b> &#x2705;</li></ul><p>Find the rule and you can predict what comes next! &#x1F52E;</p>" },
      { name: "Shape Patterns",
        note: "<p>Shapes can make patterns too! &#x1F534;&#x1F7E6;&#x1F534;&#x1F7E6;&#x1F534;<b>?</b></p><p>What comes next? &#x1F7E6; &#x2705;</p><p>Look for what changes:</p><ul><li>&#x1F3A8; Color?</li><li>&#x1F4CF; Size?</li><li>&#x1F4D0; Shape?</li><li>&#x1F504; Rotation?</li></ul><p>Find the pattern and fill in the blank! &#x1F9E9;</p>" },
      { name: "Input/Output Tables",
        note: "<p>A <b>number machine</b> has a secret rule! &#x1F3ED;</p><p>You put a number IN, and a different number comes OUT!</p><p>IN &#x27A1;&#xFE0F; OUT: 3&#x27A1;&#xFE0F;7, 5&#x27A1;&#xFE0F;11, 8&#x27A1;&#xFE0F;17</p><p>&#x1F50D; The rule: <b>multiply by 2, then add 1!</b></p><p>3\\times2+1=7 &#x2705; 5\\times2+1=11 &#x2705;</p>" },
      { name: "Logic Statements",
        note: "<p>Is it <b>true</b> or <b>false</b>? &#x1F914;</p><ul><li>\u201CAll squares are rectangles\u201D \u2192 <b>TRUE</b> &#x2705; (a square IS a special rectangle!)</li><li>\u201CAll rectangles are squares\u201D \u2192 <b>FALSE</b> &#x274C; (some rectangles are long!)</li></ul><p>Be a detective! Think carefully! &#x1F575;&#xFE0F;</p>" },
      { name: "Working Backwards",
        note: "<p><b>Working backwards</b> = start at the end and undo each step! &#x23EA;</p><p>I doubled a number and added 3. I got 15.</p><p>Go backwards:</p><ol><li>Undo the +3: 15 - 3 = <b>12</b></li><li>Undo the doubling: 12 \\div 2 = <b>6</b></li></ol><p>The starting number was <b>6</b>! &#x2705;</p>" },
      // Challenge topics
      { name: "Advanced Number Patterns",
        note: "<p>Tricky patterns! &#x1F9E0;</p><ul><li><b>Two rules:</b> \\times 2 then +1: 1, 3, 7, 15\u2026</li><li><b>Add the last two:</b> 1, 1, 2, 3, 5, 8, 13\u2026 &#x1F31F;</li><li><b>Square numbers:</b> 1, 4, 9, 16, 25\u2026 (1\\times1, 2\\times2, 3\\times3\u2026)</li></ul>" },
      { name: "Magic Squares",
        note: "<p>A <b>magic square</b> is a number puzzle! &#x2728;</p><p>Every row, column, and diagonal adds to the <b>same number</b>!</p><table class='note-table'><tr><td>2</td><td>7</td><td>6</td></tr><tr><td>9</td><td>5</td><td>1</td></tr><tr><td>4</td><td>3</td><td>8</td></tr></table><p>Every line adds to <b>15</b>! &#x1F929;</p>" },
      { name: "If-Then Reasoning",
        note: "<p><b>If-Then</b> thinking! &#x1F9E0;</p><p><b>If</b> all dogs are animals, <b>and</b> Rex is a dog\u2026</p><p><b>Then</b> Rex is an animal! &#x1F436;&#x2705;</p><p>&#x26A0;&#xFE0F; Be careful! It doesn\u2019t work backwards!</p><p>\u201CRex is an animal\u201D does NOT mean Rex is a dog \u2014 Rex could be a cat! &#x1F431;</p>" },
      { name: "Guess and Check",
        note: "<p><b>Guess and check</b> \u2014 a great strategy! &#x1F3AF;</p><ol><li>&#x1F914; Make a smart guess</li><li>&#x2705; Check: does it work?</li><li>&#x1F504; If not, try again! Use what you learned.</li><li>&#x1F389; Keep going until you get it!</li></ol><p>Each guess gets you closer! &#x1F4AA;</p>" },
      { name: "Multi-Step Problems",
        note: "<p>Big problems need <b>small steps</b>! &#x1F9E9;</p><p>Like climbing stairs \u2014 one step at a time! &#x1FA9C;</p><ol><li>&#x1F440; What do I need to find?</li><li>&#x1F4DD; What info do I have?</li><li>&#x1F4A1; Solve one piece at a time</li><li>&#x2705; Use each answer for the next step!</li></ol>" }
    ]

  }; // end T

  // --------------------------------------------------------------------------
  //  Apply topic metadata to WORLDS and build topicPools
  //
  //  topicPools format (matches prealgebra):
  //    [ [q1, q2, q3, ...], [q4, q5, q6, ...], ... ]
  //  Each inner array = one topic's questions. Index matches T[w] index.
  // --------------------------------------------------------------------------
  for (var w = 0; w < 15; w++) {
    if (!WORLDS[w] || !T[w]) continue;

    // Attach topic definitions
    WORLDS[w].topics = T[w];

    var pool = WORLDS[w].pool;
    if (!pool || !pool.tutorial || pool.tutorial.length === 0) continue;

    // Set shrine count from topic count
    WORLDS[w].shrineCount = T[w].length;

    // Build topicPools: one plain array of questions per topic
    var tutorialLen = pool.tutorial.length;
    var challengeLen = (pool.challenge && pool.challenge.length) || 0;
    var tutorialTopics = Math.floor(tutorialLen / 3);
    var challengeTopics = Math.floor(challengeLen / 3);
    var topicPools = [];

    // Tutorial topics (groups of 3 questions each)
    for (var ti = 0; ti < tutorialTopics; ti++) {
      topicPools.push(pool.tutorial.slice(ti * 3, ti * 3 + 3));
    }

    // Challenge topics (groups of 3 questions each)
    for (var ci = 0; ci < challengeTopics; ci++) {
      topicPools.push(pool.challenge.slice(ci * 3, ci * 3 + 3));
    }

    // Merge extra questions if EXTRA_QUESTIONS global exists
    if (typeof EXTRA_QUESTIONS !== "undefined" && EXTRA_QUESTIONS[w]) {
      var extra = EXTRA_QUESTIONS[w];
      for (var ei = 0; ei < topicPools.length && ei < extra.length; ei++) {
        if (extra[ei] && extra[ei].length > 0) {
          topicPools[ei] = topicPools[ei].concat(extra[ei]);
        }
      }
    }

    pool.topicPools = topicPools;
  }

})();
