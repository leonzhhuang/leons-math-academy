// ===== LEON'S MATH ACADEMY REALM — Game Engine =====
// Ported from the working prealgebra engine, adapted for Leon's Math Academy theme.
// Uses getElementById for DOM access, string-based answer comparison,
// plain-array topicPools, and pool.boss for boss questions.

(function () {
  "use strict";

  // ── Constants ──
  var SAVE_KEY_PREFIX = "beastacademy_save";
  var SAVE_SLOTS = 3;
  function getSaveKey(slot) { return SAVE_KEY_PREFIX + "_" + slot; }
  var PLAYABLE_WORLDS = 15;
  var SHRINE_HEARTS = 5;
  var BOSS_HEARTS = 5;
  var DEFAULT_SHRINES = 10;
  var BOSS_PROBLEMS = 5;
  var SHRINE_REQ_RATIO = 0.7;
  var XP_CORRECT_FIRST = 50;
  var XP_CORRECT_RETRY = 25;
  var XP_BOSS_CORRECT = 100;
  var XP_BOSS_DEFEAT = 200;
  var XP_PERFECT_BONUS = 30;
  var COINS_CORRECT = 10;
  var COINS_BOSS = 50;
  var HINT_COSTS = [5, 10, 20];
  var RETRY_COST = 15;
  var DEN_PROBLEMS = 10;
  var BOSS_TIMER_SECONDS = 30;

  // ── Lightweight LaTeX-to-HTML math renderer ──
  function renderMath(html) {
    if (typeof html !== "string") return String(html || "");
    return html
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g,
        '<span class="mfrac"><span class="mfrac-num">$1</span><span class="mfrac-bar"></span><span class="mfrac-den">$2</span></span>')
      .replace(/\\div/g, "\u00F7")
      .replace(/\\times/g, "\u00D7")
      .replace(/\\gcd/g, "gcd")
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\cdot/g, "\u00B7")
      .replace(/\\left\(/g, "(").replace(/\\right\)/g, ")")
      .replace(/\^(\{[^}]*\}|\w)/g, function (_, e) {
        var inner = e.charAt(0) === "{" ? e.slice(1, -1) : e;
        return "<sup>" + inner + "</sup>";
      })
      .replace(/_(\{[^}]*\}|\w)/g, function (_, e) {
        var inner = e.charAt(0) === "{" ? e.slice(1, -1) : e;
        return "<sub>" + inner + "</sub>";
      });
  }

  // ── Character Options ──
  var CHARACTERS = [
    { id: "dragon",  icon: "\uD83D\uDC32", name: "Dragon",  desc: "Fierce fire-breathing scholar" },
    { id: "griffin",  icon: "\uD83E\uDD85", name: "Griffin",  desc: "Sharp-eyed sky hunter" },
    { id: "kraken",  icon: "\uD83D\uDC19", name: "Kraken",  desc: "Deep-sea thinker" },
    { id: "phoenix", icon: "\uD83D\uDD25", name: "Phoenix", desc: "Rising from every mistake" }
  ];

  // ── Shop Items ──
  // Icons: Vector/Flat style (game-art skill: Approachable/Casual → Clean shapes)
  // Design rules applied:
  //   - Bold filled shapes for clear silhouettes at 24px (Staging principle)
  //   - Color hierarchy: main fill 0.7-0.9 opacity, highlight at full white (Readability)
  //   - Same silhouette per category, tier escalation via detail (Consistency)
  //   - Minimum stroke-width 1.5px for visibility (Resolution/Scale)
  //   - Max 5-6 SVG elements per icon to avoid over-detailing (Anti-patterns)
  var SHOP_ITEMS = [
    // ── Claws (Weapons): 3 filled talon shapes on a base bar ──
    { id: "claw_stone", cat: "weapon", name: "Stone Claws", cost: 50, tier: 1,
      desc: "Rough-hewn claws carved from granite", color: "#8b7355",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="4" y="18" width="16" height="4" rx="2" fill="#6b5340"/>' +
        '<path d="M6 18L8 4c.3-1 1.7-1 2 0l-2 14z" fill="#8b7355"/>' +
        '<path d="M10 18L12 2c.3-1 1.7-1 2 0l-2 16z" fill="#8b7355"/>' +
        '<path d="M14 18L16 5c.3-1 1.7-1 2 0l-2 13z" fill="#8b7355"/>' +
        '</svg>' },
    { id: "claw_iron", cat: "weapon", name: "Iron Claws", cost: 150, tier: 2,
      desc: "Forged in the volcanic dens", color: "#b0b8c0",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="4" y="18" width="16" height="4" rx="2" fill="#8a929a"/>' +
        '<path d="M6 18L8 4c.3-1 1.7-1 2 0l-2 14z" fill="#b0b8c0"/>' +
        '<path d="M10 18L12 2c.3-1 1.7-1 2 0l-2 16z" fill="#b0b8c0"/>' +
        '<path d="M14 18L16 5c.3-1 1.7-1 2 0l-2 13z" fill="#b0b8c0"/>' +
        '<path d="M8.5 6l.8 4" stroke="#dce4ea" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>' +
        '<path d="M12.5 4l.8 5" stroke="#dce4ea" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>' +
        '</svg>' },
    { id: "claw_crystal", cat: "weapon", name: "Crystal Claws", cost: 300, tier: 3,
      desc: "Gleaming claws of pure quartz", color: "#00d4aa",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="4" y="18" width="16" height="4" rx="2" fill="#009a7a"/>' +
        '<path d="M6 18L8 4c.3-1 1.7-1 2 0l-2 14z" fill="#00d4aa"/>' +
        '<path d="M10 18L12 2c.3-1 1.7-1 2 0l-2 16z" fill="#00d4aa"/>' +
        '<path d="M14 18L16 5c.3-1 1.7-1 2 0l-2 13z" fill="#00d4aa"/>' +
        '<path d="M9 7l.5 3M13 5l.5 4" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity="0.6"/>' +
        '<circle cx="7" cy="3" r="1.2" fill="#fff" opacity="0.8"/>' +
        '</svg>' },
    { id: "claw_dragon", cat: "weapon", name: "Dragon Claws", cost: 500, tier: 4,
      desc: "Forged from a dragon's shed talons", color: "#ff6030",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="4" y="18" width="16" height="4" rx="2" fill="#c04020"/>' +
        '<path d="M6 18L8 4c.3-1 1.7-1 2 0l-2 14z" fill="#ff6030"/>' +
        '<path d="M10 18L12 2c.3-1 1.7-1 2 0l-2 16z" fill="#ff6030"/>' +
        '<path d="M14 18L16 5c.3-1 1.7-1 2 0l-2 13z" fill="#ff6030"/>' +
        '<path d="M5 17c0-3 1-5 2-7" stroke="#ffb040" stroke-width="2" stroke-linecap="round" opacity="0.6"/>' +
        '<path d="M17 17c0-3-1-5-2-7" stroke="#ffb040" stroke-width="2" stroke-linecap="round" opacity="0.6"/>' +
        '</svg>' },
    { id: "claw_void", cat: "weapon", name: "Void Claws", cost: 800, tier: 5,
      desc: "Claws that slice through dimensions", color: "#b040ff",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="12" cy="13" r="7" fill="#b040ff" opacity="0.15"/>' +
        '<circle cx="12" cy="13" r="4.5" fill="#d080ff" opacity="0.2"/>' +
        '<rect x="4" y="18" width="16" height="4" rx="2" fill="#8030c0"/>' +
        '<path d="M6 18L8 4c.3-1 1.7-1 2 0l-2 14z" fill="#b040ff"/>' +
        '<path d="M10 18L12 2c.3-1 1.7-1 2 0l-2 16z" fill="#b040ff"/>' +
        '<path d="M14 18L16 5c.3-1 1.7-1 2 0l-2 13z" fill="#b040ff"/>' +
        '<circle cx="7" cy="8" r="1" fill="#e0b0ff" opacity="0.7"/><circle cx="17" cy="10" r="0.8" fill="#fff" opacity="0.6"/>' +
        '</svg>' },

    // ── Scales (Armor): Filled shield silhouette, tier adds inner detail ──
    { id: "scale_leather", cat: "armor", name: "Leather Scales", cost: 75, tier: 1,
      desc: "Basic hide protection", color: "#8b6914",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="#8b6914" opacity="0.8"/>' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="none" stroke="#6b4e10" stroke-width="1.5"/>' +
        '<path d="M8 9h8M8 13h8" stroke="#6b4e10" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>' +
        '</svg>' },
    { id: "scale_iron", cat: "armor", name: "Iron Scales", cost: 200, tier: 2,
      desc: "Riveted iron scale mail", color: "#8a9aaa",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="#8a9aaa" opacity="0.8"/>' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="none" stroke="#6a7a8a" stroke-width="1.5"/>' +
        '<path d="M7 8h10M7 11h10M7 14h10" stroke="#6a7a8a" stroke-width="1.2" stroke-linecap="round" opacity="0.4"/>' +
        '<circle cx="9" cy="8" r="1" fill="#6a7a8a" opacity="0.6"/><circle cx="15" cy="8" r="1" fill="#6a7a8a" opacity="0.6"/>' +
        '<circle cx="12" cy="11" r="1" fill="#6a7a8a" opacity="0.6"/>' +
        '</svg>' },
    { id: "scale_crystal", cat: "armor", name: "Crystal Scales", cost: 400, tier: 3,
      desc: "Translucent and tough as diamond", color: "#00d4aa",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="#00d4aa" opacity="0.7"/>' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="none" stroke="#009a7a" stroke-width="1.5"/>' +
        '<polygon points="12,5 8,11 12,17 16,11" fill="#fff" opacity="0.25"/>' +
        '<polygon points="12,5 8,11 12,17 16,11" fill="none" stroke="#009a7a" stroke-width="1" opacity="0.5"/>' +
        '<circle cx="10" cy="6" r="1" fill="#fff" opacity="0.7"/>' +
        '</svg>' },
    { id: "scale_diamond", cat: "armor", name: "Diamond Scales", cost: 600, tier: 4,
      desc: "Nearly indestructible armor", color: "#60c0ff",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="#60c0ff" opacity="0.7"/>' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="none" stroke="#3090d0" stroke-width="1.5"/>' +
        '<polygon points="12,6 9,10.5 12,15 15,10.5" fill="#a0e0ff" opacity="0.6"/>' +
        '<polygon points="12,6 9,10.5 12,15 15,10.5" fill="none" stroke="#3090d0" stroke-width="1"/>' +
        '<circle cx="12" cy="10.5" r="1.5" fill="#fff" opacity="0.5"/>' +
        '</svg>' },
    { id: "scale_phoenix", cat: "armor", name: "Phoenix Scales", cost: 900, tier: 5,
      desc: "Reforged in rebirth flame", color: "#ffd700",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="#ffd700" opacity="0.8"/>' +
        '<path d="M12 2C7 2 4 6 4 10c0 5 3.5 9 8 12 4.5-3 8-7 8-12 0-4-3-8-8-8z" fill="none" stroke="#c8a000" stroke-width="1.5"/>' +
        '<path d="M3.5 11c0-4 1-7 3-8" stroke="#ff6030" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.7"/>' +
        '<path d="M20.5 11c0-4-1-7-3-8" stroke="#ff6030" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.7"/>' +
        '<circle cx="12" cy="10" r="2.5" fill="#fff" opacity="0.35"/>' +
        '<circle cx="12" cy="10" r="1" fill="#ffd700"/>' +
        '</svg>' },

    // ── Magic: Each element = unique bold shape ──
    { id: "magic_ember", cat: "magic", name: "Ember Rune", cost: 100, tier: 1,
      desc: "A warm ember of knowledge", color: "#ff6030",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="12" cy="12" r="9.5" fill="#ff6030" opacity="0.15"/>' +
        '<circle cx="12" cy="12" r="9.5" fill="none" stroke="#ff6030" stroke-width="1.5" opacity="0.5"/>' +
        '<path d="M12 5c0 4-4 5.5-4 9a4 4 0 008 0c0-3.5-4-5-4-9z" fill="#ff6030" opacity="0.85"/>' +
        '<path d="M12 9c0 2-2 3-2 5a2 2 0 004 0c0-2-2-3-2-5z" fill="#ffb060"/>' +
        '<circle cx="12" cy="13" r="1" fill="#fff" opacity="0.7"/>' +
        '</svg>' },
    { id: "magic_frost", cat: "magic", name: "Frost Crystal", cost: 250, tier: 2,
      desc: "Frozen clarity of thought", color: "#80d0ff",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="12,1 14.5,9 12,7 9.5,9" fill="#80d0ff" opacity="0.7"/>' +
        '<polygon points="12,23 14.5,15 12,17 9.5,15" fill="#80d0ff" opacity="0.7"/>' +
        '<polygon points="1,12 9,9.5 7,12 9,14.5" fill="#80d0ff" opacity="0.7"/>' +
        '<polygon points="23,12 15,9.5 17,12 15,14.5" fill="#80d0ff" opacity="0.7"/>' +
        '<circle cx="12" cy="12" r="3.5" fill="#80d0ff" opacity="0.8"/>' +
        '<circle cx="12" cy="12" r="1.5" fill="#fff" opacity="0.5"/>' +
        '</svg>' },
    { id: "magic_storm", cat: "magic", name: "Storm Bolt", cost: 350, tier: 3,
      desc: "Channel the storm's fury", color: "#ffe040",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="14,1 6,13 11,13 8,23 18,10 13,10" fill="#ffe040"/>' +
        '<polygon points="14,1 6,13 11,13 8,23 18,10 13,10" fill="none" stroke="#c8a000" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<polygon points="13.5,5 9,13 11.5,13 9.5,19 16,11 13,11" fill="#fff" opacity="0.35"/>' +
        '</svg>' },
    { id: "magic_wind", cat: "magic", name: "Wind Gale", cost: 500, tier: 4,
      desc: "Speed of the cyclone", color: "#40e0a0",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M3 7h10c2.5 0 4-1.5 4-3.5S15.5 0 13 0" stroke="#40e0a0" stroke-width="2.8" stroke-linecap="round" fill="none"/>' +
        '<path d="M3 12h14c2.5 0 4 1.5 4 3.5S19.5 19 17 19" stroke="#40e0a0" stroke-width="2.8" stroke-linecap="round" fill="none"/>' +
        '<path d="M6 17h7c2 0 3 1.2 3 2.5S15 22 13 22" stroke="#40e0a0" stroke-width="2.8" stroke-linecap="round" fill="none"/>' +
        '<path d="M3 7h10c2.5 0 4-1.5 4-3.5" stroke="#a0ffd8" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.5"/>' +
        '</svg>' },
    { id: "magic_cosmic", cat: "magic", name: "Cosmic Star", cost: 750, tier: 5,
      desc: "Star-forged arcane power", color: "#c060ff",
      icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
        '<ellipse cx="12" cy="12" rx="10" ry="3.5" fill="#c060ff" opacity="0.15" transform="rotate(-30 12 12)"/>' +
        '<ellipse cx="12" cy="12" rx="10" ry="3.5" fill="#c060ff" opacity="0.15" transform="rotate(30 12 12)"/>' +
        '<polygon points="12,2 14,9 21,9 15.5,13.5 17.5,21 12,16.5 6.5,21 8.5,13.5 3,9 10,9" fill="#c060ff" opacity="0.7"/>' +
        '<polygon points="12,2 14,9 21,9 15.5,13.5 17.5,21 12,16.5 6.5,21 8.5,13.5 3,9 10,9" fill="none" stroke="#9040d0" stroke-width="1"/>' +
        '<circle cx="12" cy="12" r="2.5" fill="#e0b0ff" opacity="0.7"/>' +
        '<circle cx="12" cy="12" r="1" fill="#fff" opacity="0.8"/>' +
        '</svg>' }
  ];

  // ── Encouraging Quotes ──
  var ENCOURAGE_QUOTES = [
    { quote: "Anyone who has never made a mistake has never tried anything new.", author: "Albert Einstein", bio: "Physicist who discovered the theory of relativity" },
    { quote: "It is not that I'm so smart. But I stay with the questions much longer.", author: "Albert Einstein", bio: "Physicist who discovered the theory of relativity" },
    { quote: "The only way to learn mathematics is to do mathematics.", author: "Paul Halmos", bio: "Hungarian-American mathematician and author" },
    { quote: "Do not worry about your difficulties in mathematics. I can assure you mine are still greater.", author: "Albert Einstein", bio: "Physicist who discovered the theory of relativity" },
    { quote: "Mistakes are the portals of discovery.", author: "James Joyce", bio: "Irish novelist and one of the greatest writers" },
    { quote: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison", bio: "Inventor of the light bulb and phonograph" },
    { quote: "Our greatest glory is not in never falling, but in rising every time we fall.", author: "Confucius", bio: "Ancient Chinese philosopher and teacher" },
    { quote: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", bio: "Ancient Chinese philosopher and teacher" },
    { quote: "The expert in anything was once a beginner.", author: "Helen Hayes", bio: "American actress known as the First Lady of Theater" },
    { quote: "Nothing in life is to be feared, it is only to be understood.", author: "Marie Curie", bio: "Physicist and chemist, first woman to win a Nobel Prize" },
    { quote: "I've missed more than 9000 shots in my career. And that is why I succeed.", author: "Michael Jordan", bio: "Basketball legend, 6-time NBA champion" },
    { quote: "Ever tried. Ever failed. No matter. Try again. Fail better.", author: "Samuel Beckett", bio: "Irish novelist and Nobel Prize winner" },
    { quote: "The secret of getting ahead is getting started.", author: "Mark Twain", bio: "American author of Tom Sawyer and Huckleberry Finn" },
    { quote: "What we know is a drop, what we don't know is an ocean.", author: "Isaac Newton", bio: "Mathematician who discovered gravity and calculus" },
    { quote: "Without mathematics, there's nothing you can do. Everything around you is mathematics.", author: "Shakuntala Devi", bio: "Indian math prodigy known as the Human Computer" },
    { quote: "Fall seven times, stand up eight.", author: "Japanese Proverb", bio: "Traditional wisdom from Japanese culture" },
    { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", bio: "26th President of the United States" },
    { quote: "Education is not the filling of a pail, but the lighting of a fire.", author: "William Butler Yeats", bio: "Irish poet who won the Nobel Prize in Literature" },
    { quote: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar", bio: "American motivational speaker and author" },
    { quote: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein", bio: "Physicist who discovered the theory of relativity" }
  ];

  // ── Badge Definitions (55 badges) ──
  var BADGES = [
    { id: "first_step",    cat: "Journey",  icon: "\uD83D\uDC63", name: "First Step",     desc: "Solve your first problem" },
    { id: "first_shrine",  cat: "Journey",  icon: "\u26E9\uFE0F", name: "First Den",      desc: "Complete your first den" },
    { id: "first_tear",    cat: "Journey",  icon: "\uD83D\uDC8E", name: "First Crystal",  desc: "Earn your first Power Crystal" },
    { id: "first_rebattle",cat: "Journey",  icon: "\uD83D\uDD01", name: "Rematch",        desc: "Re-battle a boss" },
    { id: "solve_10",      cat: "Solving",  icon: "\uD83E\uDDE9", name: "Solver I",       desc: "Solve 10 problems" },
    { id: "solve_25",      cat: "Solving",  icon: "\uD83E\uDDE9", name: "Solver II",      desc: "Solve 25 problems" },
    { id: "solve_50",      cat: "Solving",  icon: "\uD83E\uDDE9", name: "Solver III",     desc: "Solve 50 problems" },
    { id: "solve_100",     cat: "Solving",  icon: "\uD83E\uDDE9", name: "Centurion",      desc: "Solve 100 problems" },
    { id: "solve_200",     cat: "Solving",  icon: "\uD83E\uDDE9", name: "Math Hero",      desc: "Solve 200 problems" },
    { id: "solve_500",     cat: "Solving",  icon: "\uD83E\uDDE9", name: "Legend",          desc: "Solve 500 problems" },
    { id: "streak_3",      cat: "Streaks",  icon: "\uD83D\uDD25", name: "Warming Up",     desc: "3-problem streak" },
    { id: "streak_5",      cat: "Streaks",  icon: "\uD83D\uDD25", name: "On Fire",        desc: "5-problem streak" },
    { id: "streak_10",     cat: "Streaks",  icon: "\uD83D\uDD25", name: "Blazing",        desc: "10-problem streak" },
    { id: "streak_25",     cat: "Streaks",  icon: "\uD83D\uDD25", name: "Inferno",        desc: "25-problem streak" },
    { id: "streak_50",     cat: "Streaks",  icon: "\uD83D\uDD25", name: "Supernova",      desc: "50-problem streak" },
    { id: "tears_3",       cat: "Crystals", icon: "\uD83D\uDC8E", name: "Crystal Seeker", desc: "Collect 3 Power Crystals" },
    { id: "tears_5",       cat: "Crystals", icon: "\uD83D\uDC8E", name: "Crystal Hoarder",desc: "Collect 5 Power Crystals" },
    { id: "tears_10",      cat: "Crystals", icon: "\uD83D\uDC8E", name: "Crystal Master", desc: "Collect 10 Power Crystals" },
    { id: "tears_15",      cat: "Crystals", icon: "\uD83D\uDC8E", name: "Crystal Lord",   desc: "Collect all 15 Power Crystals" },
    { id: "perfect_1",     cat: "Stars",    icon: "\u2B50",       name: "Shining Star",   desc: "1 perfect den" },
    { id: "perfect_5",     cat: "Stars",    icon: "\u2B50",       name: "Constellation",  desc: "5 perfect dens" },
    { id: "perfect_10",    cat: "Stars",    icon: "\u2B50",       name: "Galaxy",          desc: "10 perfect dens" },
    { id: "perfect_25",    cat: "Stars",    icon: "\u2B50",       name: "Nebula",          desc: "25 perfect dens" },
    { id: "perfect_50",    cat: "Stars",    icon: "\u2B50",       name: "Cosmos",          desc: "50 perfect dens" },
    { id: "perfect_100",   cat: "Stars",    icon: "\u2B50",       name: "Universe",        desc: "100 perfect dens" },
    { id: "boss_1",        cat: "Boss",     icon: "\uD83D\uDC79", name: "Guardian Slayer I",  desc: "Defeat 1 boss" },
    { id: "boss_3",        cat: "Boss",     icon: "\uD83D\uDC79", name: "Guardian Slayer II", desc: "Defeat 3 bosses" },
    { id: "boss_5",        cat: "Boss",     icon: "\uD83D\uDC79", name: "Guardian Slayer III",desc: "Defeat 5 bosses" },
    { id: "boss_10",       cat: "Boss",     icon: "\uD83D\uDC79", name: "Guardian Hunter",    desc: "Defeat 10 bosses" },
    { id: "boss_15",       cat: "Boss",     icon: "\uD83D\uDC79", name: "Guardian Champion",  desc: "Defeat all 15 bosses" },
    { id: "speed_120",     cat: "Speed",    icon: "\u23F1\uFE0F", name: "Quick Thinker",   desc: "Beat a boss in under 2 min" },
    { id: "speed_60",      cat: "Speed",    icon: "\u23F1\uFE0F", name: "Lightning Mind",  desc: "Beat a boss in under 1 min" },
    { id: "speed_30",      cat: "Speed",    icon: "\u23F1\uFE0F", name: "Time Lord",       desc: "Beat a boss in under 30 s" },
    { id: "coins_100",     cat: "Wealth",   icon: "\uD83E\uDE99", name: "Coin Purse",      desc: "Accumulate 100 coins" },
    { id: "coins_250",     cat: "Wealth",   icon: "\uD83E\uDE99", name: "Treasure Chest",  desc: "Accumulate 250 coins" },
    { id: "coins_500",     cat: "Wealth",   icon: "\uD83E\uDE99", name: "Gold Vault",      desc: "Accumulate 500 coins" },
    { id: "coins_1000",    cat: "Wealth",   icon: "\uD83E\uDE99", name: "Royal Bank",      desc: "Accumulate 1000 coins" },
    { id: "level_3",       cat: "Level",    icon: "\uD83D\uDCC8", name: "Rising Star",     desc: "Reach level 3" },
    { id: "level_5",       cat: "Level",    icon: "\uD83D\uDCC8", name: "Adept",           desc: "Reach level 5" },
    { id: "level_7",       cat: "Level",    icon: "\uD83D\uDCC8", name: "Veteran",         desc: "Reach level 7" },
    { id: "level_10",      cat: "Level",    icon: "\uD83D\uDCC8", name: "Grand Master",    desc: "Reach level 10" },
    { id: "accuracy_80",   cat: "Accuracy", icon: "\uD83C\uDFAF", name: "Sharp Eye",       desc: "80% accuracy (20+ attempts)" },
    { id: "accuracy_90",   cat: "Accuracy", icon: "\uD83C\uDFAF", name: "Precision",       desc: "90% accuracy (50+ attempts)" },
    { id: "accuracy_95",   cat: "Accuracy", icon: "\uD83C\uDFAF", name: "Near Perfect",    desc: "95% accuracy (100+ attempts)" },
    { id: "no_hints_10",   cat: "Mastery",  icon: "\uD83E\uDDD0", name: "Independent I",   desc: "Solve 10 without hints" },
    { id: "no_hints_25",   cat: "Mastery",  icon: "\uD83E\uDDD0", name: "Independent II",  desc: "Solve 25 without hints" },
    { id: "no_hints_50",   cat: "Mastery",  icon: "\uD83E\uDDD0", name: "Independent III", desc: "Solve 50 without hints" },
    { id: "shrines_10",    cat: "Dens",     icon: "\u26E9\uFE0F", name: "Explorer I",      desc: "Complete 10 dens" },
    { id: "shrines_25",    cat: "Dens",     icon: "\u26E9\uFE0F", name: "Explorer II",     desc: "Complete 25 dens" },
    { id: "shrines_50",    cat: "Dens",     icon: "\u26E9\uFE0F", name: "Explorer III",    desc: "Complete 50 dens" },
    { id: "shrines_100",   cat: "Dens",     icon: "\u26E9\uFE0F", name: "Trailblazer",     desc: "Complete 100 dens" },
    { id: "shrines_150",   cat: "Dens",     icon: "\u26E9\uFE0F", name: "Pathfinder",      desc: "Complete 150 dens" },
    { id: "world_mastery_1",  cat: "World", icon: "\uD83C\uDF0D", name: "Territory",       desc: "Fully explore 1 world" },
    { id: "world_mastery_5",  cat: "World", icon: "\uD83C\uDF0D", name: "Realm Conqueror", desc: "Fully explore 5 worlds" },
    { id: "world_mastery_15", cat: "World", icon: "\uD83C\uDF0D", name: "World Dominator", desc: "Fully explore all 15 worlds" }
  ];

  // ══════════════ SOUND FX (Web Audio API) ══════════════

  var SFX = (function () {
    var ctx = null;
    var muted = false;

    function getCtx() {
      if (!ctx) {
        try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }

    function tone(freq, dur, type, vol, delay) {
      if (muted) return;
      var c = getCtx(); if (!c) return;
      var t = delay ? c.currentTime + delay : c.currentTime;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol || 0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + dur);
    }

    function noise(dur, vol) {
      if (muted) return;
      var c = getCtx(); if (!c) return;
      var buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      var src = c.createBufferSource();
      var g = c.createGain();
      src.buffer = buf;
      g.gain.setValueAtTime(vol || 0.08, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
      src.connect(g); g.connect(c.destination);
      src.start();
    }

    return {
      setMuted: function (m) { muted = m; },
      isMuted: function () { return muted; },
      click: function ()   { tone(800, 0.06, "square", 0.06); },
      correct: function () { tone(523, 0.12, "sine", 0.15); tone(784, 0.2, "sine", 0.18, 0.1); },
      wrong: function ()   { tone(180, 0.15, "sawtooth", 0.12); tone(140, 0.25, "sawtooth", 0.10, 0.1); },
      perfect: function () { tone(523, 0.15, "sine", 0.14); tone(659, 0.15, "sine", 0.16, 0.12); tone(784, 0.3, "sine", 0.18, 0.24); },
      bossStart: function () { tone(80, 0.5, "sawtooth", 0.12); tone(60, 0.7, "sawtooth", 0.10, 0.2); noise(0.3, 0.06); },
      bossHit: function ()   { noise(0.08, 0.12); tone(400, 0.08, "square", 0.1); tone(600, 0.12, "sine", 0.12, 0.05); },
      bossAttack: function (){ noise(0.15, 0.14); tone(120, 0.3, "sawtooth", 0.12); tone(80, 0.2, "sawtooth", 0.08, 0.15); },
      victory: function ()   { tone(523, 0.15, "sine", 0.15); tone(659, 0.15, "sine", 0.15, 0.13); tone(784, 0.15, "sine", 0.15, 0.26); tone(1047, 0.4, "sine", 0.2, 0.39); },
      gameOver: function ()  { tone(400, 0.25, "sine", 0.12); tone(300, 0.25, "sine", 0.10, 0.2); tone(200, 0.5, "sine", 0.08, 0.4); },
      buy: function ()       { tone(1200, 0.06, "square", 0.08); tone(1600, 0.08, "square", 0.10, 0.06); tone(2000, 0.1, "sine", 0.08, 0.12); },
      equip: function ()     { noise(0.04, 0.08); tone(600, 0.06, "square", 0.08); tone(900, 0.1, "sine", 0.10, 0.04); },
      badge: function ()     { tone(880, 0.1, "sine", 0.12); tone(1108, 0.1, "sine", 0.14, 0.08); tone(1318, 0.2, "sine", 0.16, 0.16); },
      hint: function () {
        if (muted) return;
        var c = getCtx(); if (!c) return;
        var o = c.createOscillator(); var g = c.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(300, c.currentTime);
        o.frequency.exponentialRampToValueAtTime(1200, c.currentTime + 0.2);
        g.gain.setValueAtTime(0.08, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.3);
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.3);
      },
      tick: function ()      { tone(1000, 0.04, "square", 0.06); },
      heartLost: function () { tone(300, 0.12, "sawtooth", 0.10); tone(200, 0.2, "sawtooth", 0.08, 0.08); },
      coin: function ()      { tone(1400, 0.08, "sine", 0.06); },
      navigate: function ()  { tone(600, 0.05, "sine", 0.05); tone(800, 0.06, "sine", 0.05, 0.04); }
    };
  })();

  // ── Game State (persisted) ──
  var state = {};
  function resetState() {
    state = {
      xp: 0, coins: 50, tearsCollected: [], worldProgress: {},
      totalSolved: 0, totalAttempts: 0, currentStreak: 0, bestStreak: 0,
      badges: [], character: null, solvedNoHints: 0, totalPerfectShrines: 0,
      bossTimes: {}, totalBossRebattles: 0,
      inventory: [], equipped: { weapon: null, armor: null, magic: null },
      soundMuted: false, bonusDrill: {}
    };
    SFX.setMuted(false);
  }
  resetState();

  // ── Session State ──
  var session = {
    activeSlot: 1,
    currentScreen: "title",
    currentWorld: null,
    currentShrineIndex: null,
    currentProblemIndex: 0,
    problems: [],
    hearts: SHRINE_HEARTS,
    hintsUsed: 0,
    wrongThisShrine: 0,
    totalHintsThisShrine: 0,
    xpEarnedThisShrine: 0,
    coinsEarnedThisShrine: 0,
    isBoss: false,
    bossHP: 0,
    bossMaxHP: 0,
    bossMaxHearts: BOSS_HEARTS,
    worldSelections: {},
    timerInterval: null,
    timerStart: 0,
    bossCountdownId: null,
    bossCountdownRemaining: 0
  };

  // ── Helpers ──
  function $(id) { return document.getElementById(id); }
  function $$(sel) { return document.querySelectorAll(sel); }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pickRandom(arr, n) {
    return shuffle(arr).slice(0, Math.min(n, arr.length));
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function formatTime(totalSecs) {
    var mins = Math.floor(totalSecs / 60);
    var secs = totalSecs % 60;
    return mins + ":" + (secs < 10 ? "0" : "") + secs;
  }

  // ══════════════ TIMER ══════════════

  function startTimer() {
    stopTimer();
    session.timerStart = Date.now();
    updateTimerDisplay();
    session.timerInterval = setInterval(updateTimerDisplay, 1000);
  }

  function stopTimer() {
    if (session.timerInterval) { clearInterval(session.timerInterval); session.timerInterval = null; }
  }

  function updateTimerDisplay() {
    var elapsed = Math.floor((Date.now() - session.timerStart) / 1000);
    var formatted = formatTime(elapsed);
    var el = $("timer-text");
    if (el) el.textContent = formatted;
    var bossEl = $("boss-elapsed-text");
    if (bossEl && session.isBoss) bossEl.textContent = formatted;
  }

  // ══════════════ BOSS COUNTDOWN ══════════════

  function startBossCountdown() {
    stopBossCountdown();
    session.bossCountdownRemaining = BOSS_TIMER_SECONDS;
    updateBossCountdownDisplay();
    session.bossCountdownId = setInterval(tickBossCountdown, 1000);
  }

  function stopBossCountdown() {
    if (session.bossCountdownId) { clearInterval(session.bossCountdownId); session.bossCountdownId = null; }
  }

  function tickBossCountdown() {
    session.bossCountdownRemaining--;
    if (session.bossCountdownRemaining <= 0) {
      session.bossCountdownRemaining = 0;
      stopBossCountdown();
      bossTimerExpired();
    } else if (session.bossCountdownRemaining <= 5) {
      SFX.tick();
    }
    updateBossCountdownDisplay();
  }

  function updateBossCountdownDisplay() {
    var remaining = session.bossCountdownRemaining;
    var pct = (remaining / BOSS_TIMER_SECONDS) * 100;
    var fill = $("boss-countdown-fill");
    var text = $("boss-countdown-text");
    if (!fill || !text) return;
    text.textContent = remaining;
    fill.style.width = pct + "%";
    fill.classList.remove("warning", "danger");
    if (remaining <= 5) { fill.classList.add("danger"); }
    else if (remaining <= 10) { fill.classList.add("warning"); }
  }

  function bossTimerExpired() {
    // Time ran out — boss attacks the player
    SFX.bossAttack();
    SFX.heartLost();
    session.hearts--;
    state.currentStreak = 0;
    state.totalAttempts++;
    renderHearts($("boss-player-hearts"), session.hearts, session.bossMaxHearts);
    saveGame();
    if (session.hearts <= 0) {
      SFX.gameOver();
      stopTimer();
      showGameOver();
    } else {
      // Swap to a different question
      replaceBossQuestion();
    }
  }

  // ══════════════ VFX ══════════════

  function spawnFireflies(containerId, count) {
    var container = $(containerId);
    if (!container) return;
    for (var i = 0; i < (count || 15); i++) {
      var p = document.createElement("div");
      p.className = "particle particle-firefly";
      p.style.left = rand(5, 95) + "%";
      p.style.top = rand(10, 90) + "%";
      p.style.setProperty("--dur", rand(5, 10) + "s");
      p.style.setProperty("--delay", rand(0, 6) + "s");
      container.appendChild(p);
    }
  }

  function spawnSparkles(x, y, count) {
    var layer = $("vfx-layer");
    if (!layer) return;
    for (var i = 0; i < (count || 12); i++) {
      var p = document.createElement("div");
      p.className = "particle particle-sparkle";
      p.style.left = x + "px"; p.style.top = y + "px";
      p.style.setProperty("--dx", rand(-60, 60) + "px");
      p.style.setProperty("--dy", rand(-120, -40) + "px");
      layer.appendChild(p);
      setTimeout(function (el) { return function () { if (el.parentNode) el.remove(); }; }(p), 1600);
    }
  }

  function vfxGoldenBurst(x, y) {
    var el = document.createElement("div");
    el.className = "vfx-golden-burst";
    el.style.left = (x - 60) + "px"; el.style.top = (y - 60) + "px";
    el.style.width = "120px"; el.style.height = "120px";
    var layer = $("vfx-layer");
    if (layer) { layer.appendChild(el); spawnSparkles(x, y, 12); }
    setTimeout(function () { if (el.parentNode) el.remove(); }, 800);
  }

  function vfxRedRings(x, y) {
    var layer = $("vfx-layer");
    if (!layer) return;
    for (var i = 0; i < 3; i++) {
      var ring = document.createElement("div");
      ring.className = "vfx-red-ring";
      ring.style.left = (x - 30) + "px"; ring.style.top = (y - 30) + "px";
      ring.style.width = "60px"; ring.style.height = "60px";
      ring.style.setProperty("--delay", (i * 0.15) + "s");
      layer.appendChild(ring);
      setTimeout(function (el) { return function () { if (el.parentNode) el.remove(); }; }(ring), 900);
    }
  }

  // ── Confetti ──
  var confettiPieces = [];
  var confettiAnim = null;

  function launchConfetti(duration) {
    var canvas = $("confetti-canvas");
    if (!canvas) return;
    var ctx2 = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    confettiPieces = [];
    var colors = ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93", "#ff924c"];
    for (var i = 0; i < 80; i++) {
      confettiPieces.push({
        x: rand(0, canvas.width), y: rand(-canvas.height, 0),
        w: rand(6, 12), h: rand(4, 8),
        vx: rand(-2, 2), vy: rand(2, 6),
        rot: rand(0, 360), vr: rand(-5, 5),
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 1
      });
    }
    // Resize canvas if window changes during animation
    function onResize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener("resize", onResize);
    var start = performance.now();
    function draw(now) {
      var elapsed = now - start;
      ctx2.clearRect(0, 0, canvas.width, canvas.height);
      var fade = elapsed > duration - 500 ? Math.max(0, (duration - elapsed) / 500) : 1;
      confettiPieces.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vy += 0.05;
        ctx2.save(); ctx2.translate(p.x, p.y); ctx2.rotate((p.rot * Math.PI) / 180);
        ctx2.globalAlpha = p.opacity * fade; ctx2.fillStyle = p.color;
        ctx2.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx2.restore();
      });
      if (elapsed < duration) { confettiAnim = requestAnimationFrame(draw); }
      else { ctx2.clearRect(0, 0, canvas.width, canvas.height); confettiAnim = null; window.removeEventListener("resize", onResize); }
    }
    if (confettiAnim) cancelAnimationFrame(confettiAnim);
    confettiAnim = requestAnimationFrame(draw);
  }

  // ── Badge Toast ──
  function showBadgeToast(badge) {
    SFX.badge();
    var toast = document.createElement("div");
    toast.className = "badge-toast";
    toast.innerHTML = '<div class="badge-toast-icon">' + badge.icon + '</div><div class="badge-toast-text">Badge Unlocked: ' + badge.name + '</div>';
    document.body.appendChild(toast);
    setTimeout(function () { if (toast.parentNode) toast.remove(); }, 3200);
  }

  // ══════════════ POOL SELECTION ══════════════

  function getShrineCount(worldId) {
    var w = WORLDS[worldId];
    return (w && w.shrineCount) ? w.shrineCount : DEFAULT_SHRINES;
  }

  function getShrineReq(worldId) {
    return Math.ceil(getShrineCount(worldId) * SHRINE_REQ_RATIO);
  }

  function getWorldSelection(worldId) {
    if (session.worldSelections[worldId]) return session.worldSelections[worldId];
    var world = WORLDS[worldId];
    var pool = world.pool;
    if (!pool) return { shrines: [], boss: [] };

    // Pick 1 random question from each topic pool
    var shrines = [];
    if (pool.topicPools) {
      for (var t = 0; t < pool.topicPools.length; t++) {
        var tp = pool.topicPools[t];
        shrines.push(tp[Math.floor(Math.random() * tp.length)]);
      }
    } else {
      // Legacy fallback
      var tutTopics = Math.floor(pool.tutorial.length / 3);
      for (var ti = 0; ti < tutTopics; ti++) {
        var group = pool.tutorial.slice(ti * 3, ti * 3 + 3);
        shrines.push(group[Math.floor(Math.random() * group.length)]);
      }
      var chalTopics = Math.floor(pool.challenge.length / 3);
      for (var ci = 0; ci < chalTopics; ci++) {
        var group2 = pool.challenge.slice(ci * 3, ci * 3 + 3);
        shrines.push(group2[Math.floor(Math.random() * group2.length)]);
      }
    }
    var bossPick = pickRandom(pool.boss, BOSS_PROBLEMS);
    var sel = { shrines: shrines, boss: bossPick };
    session.worldSelections[worldId] = sel;
    return sel;
  }

  // ── Pick N problems from a topic pool (shuffle + cycle to fill) ──
  function pickDenProblems(topicPool, count) {
    var problems = [];
    while (problems.length < count) {
      var batch = shuffle(topicPool);
      for (var i = 0; i < batch.length && problems.length < count; i++) {
        problems.push(batch[i]);
      }
    }
    return problems;
  }

  // ── Player Level (using LEVEL_TITLES from questions.js) ──
  function getPlayerLevel() {
    if (typeof LEVEL_TITLES === "undefined") return { level: 1, xp: 0, title: "Math Cub" };
    for (var i = LEVEL_TITLES.length - 1; i >= 0; i--) {
      if (state.xp >= LEVEL_TITLES[i].xp) return LEVEL_TITLES[i];
    }
    return LEVEL_TITLES[0];
  }

  function getNextLevelXP() {
    var cur = getPlayerLevel();
    if (typeof LEVEL_TITLES === "undefined") return cur.xp + 200;
    var idx = LEVEL_TITLES.indexOf(cur);
    if (idx < LEVEL_TITLES.length - 1) return LEVEL_TITLES[idx + 1].xp;
    return cur.xp;
  }

  // ── World Progress ──
  function getWorldProgress(worldId) {
    var sc = getShrineCount(worldId);
    if (!state.worldProgress[worldId]) {
      state.worldProgress[worldId] = { shrineStars: new Array(sc).fill(0), bossDefeated: false };
    }
    var wp = state.worldProgress[worldId];
    while (wp.shrineStars.length < sc) wp.shrineStars.push(0);
    return wp;
  }

  function countCompletedShrines(worldId) {
    return getWorldProgress(worldId).shrineStars.filter(function (s) { return s > 0; }).length;
  }

  function isWorldUnlocked(worldId) {
    // All worlds are freely accessible — no need to beat prior bosses
    return worldId >= 0 && worldId < PLAYABLE_WORLDS;
  }

  function hasPool(worldId) {
    var w = WORLDS[worldId];
    return w && w.pool && w.pool.tutorial && w.pool.tutorial.length > 0;
  }

  // ── Save / Load ──
  function saveGame() {
    try { localStorage.setItem(getSaveKey(session.activeSlot), JSON.stringify(state)); } catch (e) {}
  }

  function loadGame(slot) {
    var s = slot !== undefined ? slot : session.activeSlot;
    try {
      var data = localStorage.getItem(getSaveKey(s));
      if (data) {
        var parsed = JSON.parse(data);
        resetState();
        for (var k in parsed) { if (parsed.hasOwnProperty(k)) state[k] = parsed[k]; }
        if (!state.badges) state.badges = [];
        if (!state.inventory) state.inventory = [];
        if (!state.equipped) state.equipped = { weapon: null, armor: null, magic: null };
        if (!state.bossTimes) state.bossTimes = {};
        if (!state.bonusDrill) state.bonusDrill = {};
        SFX.setMuted(state.soundMuted);
        return true;
      }
    } catch (e) {}
    return false;
  }

  function peekSlot(slot) {
    try {
      var data = localStorage.getItem(getSaveKey(slot));
      if (data) return JSON.parse(data);
    } catch (e) {}
    return null;
  }

  function deleteSlot(slot) { localStorage.removeItem(getSaveKey(slot)); }

  function migrateLegacySave() {
    try {
      var legacy = localStorage.getItem("beastacademy_save");
      if (legacy && !localStorage.getItem(getSaveKey(1))) {
        localStorage.setItem(getSaveKey(1), legacy);
        localStorage.removeItem("beastacademy_save");
      }
    } catch (e) {}
  }

  // ══════════════ BADGE SYSTEM ══════════════

  function awardBadge(badgeId) {
    if (state.badges.indexOf(badgeId) !== -1) return;
    state.badges.push(badgeId);
    var badge = null;
    for (var i = 0; i < BADGES.length; i++) { if (BADGES[i].id === badgeId) { badge = BADGES[i]; break; } }
    if (badge) showBadgeToast(badge);
    saveGame();
  }

  function countTotalShrinesCompleted() {
    var total = 0;
    for (var wId in state.worldProgress) {
      var wp = state.worldProgress[wId];
      if (wp.shrineStars) { total += wp.shrineStars.filter(function (s) { return s > 0; }).length; }
    }
    return total;
  }

  function countFullyExploredWorlds() {
    var count = 0;
    for (var wId in state.worldProgress) {
      var wp = state.worldProgress[wId];
      var sc = getShrineCount(parseInt(wId));
      if (wp.shrineStars && wp.shrineStars.length >= sc && wp.shrineStars.slice(0, sc).every(function (s) { return s > 0; })) count++;
    }
    return count;
  }

  function countBossesDefeated() {
    var count = 0;
    for (var k in state.worldProgress) { if (state.worldProgress[k].bossDefeated) count++; }
    return count;
  }

  function fastestBossTime() {
    var times = [];
    for (var k in state.bossTimes) { if (state.bossTimes.hasOwnProperty(k)) times.push(state.bossTimes[k]); }
    return times.length > 0 ? Math.min.apply(null, times) : Infinity;
  }

  function checkBadges() {
    if (state.totalSolved >= 1) awardBadge("first_step");
    if (countTotalShrinesCompleted() >= 1) awardBadge("first_shrine");
    if (state.tearsCollected.length >= 1) awardBadge("first_tear");
    if (state.totalBossRebattles >= 1) awardBadge("first_rebattle");
    if (state.totalSolved >= 10) awardBadge("solve_10");
    if (state.totalSolved >= 25) awardBadge("solve_25");
    if (state.totalSolved >= 50) awardBadge("solve_50");
    if (state.totalSolved >= 100) awardBadge("solve_100");
    if (state.totalSolved >= 200) awardBadge("solve_200");
    if (state.totalSolved >= 500) awardBadge("solve_500");
    if (state.bestStreak >= 3) awardBadge("streak_3");
    if (state.bestStreak >= 5) awardBadge("streak_5");
    if (state.bestStreak >= 10) awardBadge("streak_10");
    if (state.bestStreak >= 25) awardBadge("streak_25");
    if (state.bestStreak >= 50) awardBadge("streak_50");
    if (state.tearsCollected.length >= 3) awardBadge("tears_3");
    if (state.tearsCollected.length >= 5) awardBadge("tears_5");
    if (state.tearsCollected.length >= 10) awardBadge("tears_10");
    if (state.tearsCollected.length >= 15) awardBadge("tears_15");
    if (state.totalPerfectShrines >= 1) awardBadge("perfect_1");
    if (state.totalPerfectShrines >= 5) awardBadge("perfect_5");
    if (state.totalPerfectShrines >= 10) awardBadge("perfect_10");
    if (state.totalPerfectShrines >= 25) awardBadge("perfect_25");
    if (state.totalPerfectShrines >= 50) awardBadge("perfect_50");
    if (state.totalPerfectShrines >= 100) awardBadge("perfect_100");
    var bc = countBossesDefeated();
    if (bc >= 1) awardBadge("boss_1"); if (bc >= 3) awardBadge("boss_3"); if (bc >= 5) awardBadge("boss_5");
    if (bc >= 10) awardBadge("boss_10"); if (bc >= 15) awardBadge("boss_15");
    var ft = fastestBossTime();
    if (ft <= 120) awardBadge("speed_120"); if (ft <= 60) awardBadge("speed_60"); if (ft <= 30) awardBadge("speed_30");
    if (state.coins >= 100) awardBadge("coins_100"); if (state.coins >= 250) awardBadge("coins_250");
    if (state.coins >= 500) awardBadge("coins_500"); if (state.coins >= 1000) awardBadge("coins_1000");
    var lvl = getPlayerLevel();
    if (lvl.level >= 3) awardBadge("level_3"); if (lvl.level >= 5) awardBadge("level_5");
    if (lvl.level >= 7) awardBadge("level_7"); if (lvl.level >= 10) awardBadge("level_10");
    if (state.totalAttempts >= 20 && (state.totalSolved / state.totalAttempts) >= 0.80) awardBadge("accuracy_80");
    if (state.totalAttempts >= 50 && (state.totalSolved / state.totalAttempts) >= 0.90) awardBadge("accuracy_90");
    if (state.totalAttempts >= 100 && (state.totalSolved / state.totalAttempts) >= 0.95) awardBadge("accuracy_95");
    if (state.solvedNoHints >= 10) awardBadge("no_hints_10");
    if (state.solvedNoHints >= 25) awardBadge("no_hints_25");
    if (state.solvedNoHints >= 50) awardBadge("no_hints_50");
    var ts = countTotalShrinesCompleted();
    if (ts >= 10) awardBadge("shrines_10"); if (ts >= 25) awardBadge("shrines_25");
    if (ts >= 50) awardBadge("shrines_50"); if (ts >= 100) awardBadge("shrines_100"); if (ts >= 150) awardBadge("shrines_150");
    var fw = countFullyExploredWorlds();
    if (fw >= 1) awardBadge("world_mastery_1"); if (fw >= 5) awardBadge("world_mastery_5"); if (fw >= 15) awardBadge("world_mastery_15");
  }

  // ── Screen Management ──
  function showScreen(screenId) {
    SFX.navigate();
    $$(".overlay").forEach(function (o) { o.style.display = "none"; });
    $$(".screen").forEach(function (s) { s.classList.remove("active"); });
    var target = $(screenId);
    if (target) target.classList.add("active");
    session.currentScreen = screenId;
    window.scrollTo(0, 0);
  }

  // ── HUD ──
  function updateHUD() {
    var lvl = getPlayerLevel();
    var nextXP = getNextLevelXP();
    var prevXP = lvl.xp;
    var pct = nextXP > prevXP ? ((state.xp - prevXP) / (nextXP - prevXP)) * 100 : 100;
    var elLvl = $("hud-level"); if (elLvl) elLvl.textContent = "Lv." + lvl.level;
    var elTitle = $("hud-title"); if (elTitle) elTitle.textContent = lvl.title;
    var elFill = $("hud-xp-fill"); if (elFill) elFill.style.width = Math.min(100, pct) + "%";
    var elXP = $("hud-xp-text"); if (elXP) elXP.textContent = state.xp + " / " + nextXP + " XP";
    var elCoins = $("hud-coins"); if (elCoins) elCoins.innerHTML = "\uD83E\uDE99 " + state.coins;
    var elTears = $("hud-tears"); if (elTears) elTears.innerHTML = "\uD83D\uDC8E " + state.tearsCollected.length + " / 15";
  }

  // ══════════════ CHARACTER SELECT ══════════════

  function renderCharSelect() {
    var grid = $("char-select-grid");
    if (!grid) return;
    grid.innerHTML = "";
    var selected = state.character || null;
    CHARACTERS.forEach(function (ch) {
      var div = document.createElement("div");
      div.className = "char-option" + (selected === ch.id ? " selected" : "");
      div.innerHTML = '<div class="char-icon">' + ch.icon + '</div><div class="char-name">' + ch.name + '</div><div class="char-desc">' + ch.desc + '</div>';
      div.onclick = function () {
        selected = ch.id;
        grid.querySelectorAll(".char-option").forEach(function (o) { o.classList.remove("selected"); });
        div.classList.add("selected");
        $("btn-char-confirm").disabled = false;
      };
      grid.appendChild(div);
    });
    $("btn-char-confirm").disabled = !selected;
    $("btn-char-confirm").onclick = function () {
      state.character = selected;
      saveGame();
      showScreen("screen-world-map");
      renderWorldMap();
      updateHUD();
    };
    $("btn-char-back").onclick = function () {
      showScreen("screen-saveselect");
      renderSaveSelect();
    };
  }

  // ── Title Screen ──
  function initTitleScreen() {
    migrateLegacySave();
    // Show Continue button if any save slot has data
    var hasAnySave = false;
    for (var s = 1; s <= SAVE_SLOTS; s++) { if (peekSlot(s)) { hasAnySave = true; break; } }
    $("btn-continue").style.display = hasAnySave ? "inline-block" : "none";
    spawnFireflies("particles-title", 15);
    var goToSaveSelect = function () {
      showScreen("screen-saveselect");
      renderSaveSelect();
    };
    $("btn-new-game").onclick = goToSaveSelect;
    $("btn-continue").onclick = goToSaveSelect;
    $("btn-save-back").onclick = function () {
      showScreen("screen-title");
    };
  }

  // ══════════════ SAVE SLOT SELECT ══════════════

  function renderSaveSelect() {
    var container = $("save-slot-container");
    if (!container) return;
    container.innerHTML = "";

    for (var i = 1; i <= SAVE_SLOTS; i++) {
      (function (slot) {
        var data = peekSlot(slot);
        var div = document.createElement("div");
        div.className = "save-slot" + (data ? "" : " empty");

        if (data) {
          var ch = null;
          for (var c = 0; c < CHARACTERS.length; c++) { if (CHARACTERS[c].id === data.character) { ch = CHARACTERS[c]; break; } }
          var charIcon = ch ? ch.icon : "\uD83C\uDFAE";
          var charName = ch ? ch.name : "Hero";
          var worldsDone = 0;
          if (data.worldProgress) { for (var w in data.worldProgress) { if (data.worldProgress[w] && data.worldProgress[w].bossDefeated) worldsDone++; } }
          var lvl = 1;
          if (typeof LEVEL_TITLES !== "undefined") {
            for (var li = LEVEL_TITLES.length - 1; li >= 0; li--) {
              if ((data.xp || 0) >= LEVEL_TITLES[li].xp) { lvl = li + 1; break; }
            }
          }
          div.innerHTML =
            '<div class="save-slot-number">' + charIcon + '</div>' +
            '<div class="save-slot-info">' +
              '<div class="save-slot-char">File ' + slot + ': ' + charName + '</div>' +
              '<div class="save-slot-details">' +
                '<span>Lv.' + lvl + '</span>' +
                '<span>XP: ' + (data.xp || 0) + '</span>' +
                '<span>Worlds: ' + worldsDone + '/15</span>' +
                '<span>Solved: ' + (data.totalSolved || 0) + '</span>' +
              '</div>' +
            '</div>';
          var delBtn = document.createElement("button");
          delBtn.className = "save-slot-delete";
          delBtn.textContent = "Delete";
          delBtn.onclick = function (e) {
            e.stopPropagation();
            if (confirm("Delete Save File " + slot + "? This cannot be undone.")) {
              deleteSlot(slot); renderSaveSelect();
            }
          };
          div.appendChild(delBtn);
          div.onclick = function () {
            session.activeSlot = slot;
            loadGame(slot);
            session.worldSelections = {};
            showScreen("screen-world-map");
            renderWorldMap(); updateHUD();
          };
        } else {
          div.innerHTML =
            '<div class="save-slot-number">' + slot + '</div>' +
            '<div class="save-slot-info"><div class="save-slot-empty-label">\u2014 Empty \u2014</div></div>';
          div.onclick = function () {
            session.activeSlot = slot;
            resetState();
            saveGame();
            showScreen("screen-charselect");
            renderCharSelect();
          };
        }
        container.appendChild(div);
      })(i);
    }
  }

  // ══════════════ WORLD MAP ══════════════

  function renderWorldMap() {
    var container = $("world-map-container");
    if (!container) return;
    container.innerHTML = "";
    if (typeof WORLDS === "undefined") { container.innerHTML = '<p>WORLDS data not loaded.</p>'; return; }

    for (var idx = 0; idx < PLAYABLE_WORLDS && idx < WORLDS.length; idx++) {
      (function (i) {
        var world = WORLDS[i];
        var unlocked = isWorldUnlocked(i);
        var wp = getWorldProgress(i);
        var completed = countCompletedShrines(i);
        var available = hasPool(i);
        var bossBeaten = wp.bossDefeated;

        var div = document.createElement("div");
        div.className = "world-island";
        div.setAttribute("data-world", i);
        if (!unlocked || !available) div.classList.add("locked");
        if (bossBeaten) div.classList.add("completed");

        div.innerHTML =
          '<div class="island-icon">' + (world.icon || "\uD83C\uDF0D") + '</div>' +
          '<div class="island-name-label">' + (world.name || "World " + (i + 1)) + '</div>' +
          (available
            ? '<div class="island-shrines-count">' + completed + '/' + getShrineCount(i) + ' dens</div>' +
              '<div class="island-tear ' + (bossBeaten ? "collected" : "") + '">\uD83D\uDC8E</div>'
            : '<div class="island-lock">\uD83D\uDD12</div><div class="island-shrines-count">Coming Soon</div>'
          );

        if (unlocked && available) {
          div.onclick = function () {
            SFX.click();
            session.currentWorld = i;
            showScreen("screen-island");
            renderIslandView(i);
          };
        }
        container.appendChild(div);
      })(idx);
    }
    updateHUD();
  }

  // ══════════════ ISLAND VIEW ══════════════

  function renderIslandView(worldId) {
    var world = WORLDS[worldId];
    var wp = getWorldProgress(worldId);
    getWorldSelection(worldId);

    $("island-name").textContent = world.name || "World " + (worldId + 1);
    var sc = getShrineCount(worldId);
    var shrineReq = getShrineReq(worldId);
    $("island-progress").textContent = countCompletedShrines(worldId) + " / " + sc + " Dens";

    var grid = $("shrine-grid");
    if (!grid) return;
    grid.innerHTML = "";

    var topics = world.topics || [];
    var tutorialCount = Math.floor((world.pool && world.pool.tutorial ? world.pool.tutorial.length : 15) / 3);
    for (var idx = 0; idx < sc; idx++) {
      (function (shrineIdx) {
        var stars = wp.shrineStars[shrineIdx] || 0;
        var done = stars > 0;
        var type = shrineIdx < tutorialCount ? "tutorial" : "challenge";
        var topicName = topics[shrineIdx] ? topics[shrineIdx].name : ("Den " + (shrineIdx + 1));
        var div = document.createElement("div");
        div.className = "shrine-marker" + (done ? " completed" : "");
        div.innerHTML =
          '<div class="shrine-number">' + (done ? "\u2713" : (shrineIdx + 1)) + '</div>' +
          '<div class="shrine-type-label ' + type + '">' + type + '</div>' +
          '<div class="shrine-topic-label">' + topicName + '</div>' +
          (done ? '<div class="shrine-stars-display">' + "\u2B50".repeat(stars) + '</div>' : '');
        div.onclick = function () { SFX.click(); startShrine(worldId, shrineIdx); };
        grid.appendChild(div);
      })(idx);
    }

    // Boss temple
    var shrinesDone = countCompletedShrines(worldId);
    var bossUnlocked = shrinesDone >= shrineReq;
    $("temple-boss-name").textContent = world.bossName || "Guardian";

    var bestTimeEl = $("temple-best-time");
    var bestTime = state.bossTimes[worldId];
    if (wp.bossDefeated && bestTime !== undefined) {
      bestTimeEl.style.display = "flex";
      $("temple-time-value").textContent = formatTime(bestTime);
    } else {
      bestTimeEl.style.display = "none";
    }

    var perfectCount = countPerfectDens(worldId);
    if (wp.bossDefeated) {
      $("temple-req").innerHTML = "\u2713 Guardian Defeated" +
        (perfectCount > 0 ? " &nbsp; | &nbsp; \u2764\uFE0F +" + perfectCount + " bonus heart" + (perfectCount !== 1 ? "s" : "") : "");
    } else if (bossUnlocked) {
      $("temple-req").innerHTML = "The lair doors are open!" +
        (perfectCount > 0 ? "<br>\u2764\uFE0F +" + perfectCount + " bonus heart" + (perfectCount !== 1 ? "s" : "") + " from perfect dens" : "");
    } else {
      $("temple-req").innerHTML = "Complete " + (shrineReq - shrinesDone) + " more den" + (shrineReq - shrinesDone !== 1 ? "s" : "") + " to enter" +
        (perfectCount > 0 ? "<br>\u2764\uFE0F +" + perfectCount + " bonus heart" + (perfectCount !== 1 ? "s" : "") + " earned" : "");
    }

    var bossBtn = $("btn-enter-boss");
    if (wp.bossDefeated) { bossBtn.disabled = false; bossBtn.textContent = "\u2694\uFE0F Re-Battle"; }
    else if (bossUnlocked) { bossBtn.disabled = false; bossBtn.textContent = "Enter Lair"; }
    else { bossBtn.disabled = true; bossBtn.textContent = "Enter Lair"; }
    bossBtn.onclick = function () { SFX.click(); startBoss(worldId); };

    // Bonus game panel — show for worlds with drill configs (1-4)
    var bonusPanel = $("bonus-game-panel");
    if (bonusPanel) {
      var drillCfg = DRILL_CONFIGS[worldId];
      if (drillCfg) {
        bonusPanel.style.display = "";
        $("bonus-panel-title").textContent = "Bonus: " + drillCfg.name + "!";
        $("bonus-panel-desc").textContent = drillCfg.desc;
        if (!state.bonusDrill) state.bonusDrill = {};
        // Migrate old bonusMult for world 3
        if (worldId === 3 && state.bonusMult && !state.bonusDrill[3]) {
          state.bonusDrill[3] = { 81: { score: state.bonusMult.score, time: state.bonusMult.time, bestStreak: 0 } };
        }
        // Migrate old flat format to nested
        var wd = state.bonusDrill[worldId];
        if (wd && wd.score !== undefined) {
          var oldRec = { score: wd.score, time: wd.time, bestStreak: wd.bestStreak || 0 };
          state.bonusDrill[worldId] = { 81: oldRec };
          wd = state.bonusDrill[worldId];
        }
        // Find best streak across all counts for this world
        var bestEl = $("bonus-panel-best");
        var topStreak = 0, topRec = null;
        if (wd) {
          for (var ck in wd) {
            if (wd.hasOwnProperty(ck) && wd[ck] && wd[ck].bestStreak > topStreak) {
              topStreak = wd[ck].bestStreak;
              topRec = wd[ck];
              topRec._count = ck;
            }
          }
        }
        if (topRec && topStreak > 0) {
          bestEl.style.display = "flex";
          $("bonus-best-streak").textContent = topStreak;
          $("bonus-best-score").textContent = topRec.score + "/" + topRec._count;
          $("bonus-best-time").textContent = formatTime(topRec.time);
        } else {
          bestEl.style.display = "none";
        }
        var wId = worldId;
        $("btn-start-bonus").onclick = function () { SFX.click(); startBonusDrill(wId); };
      } else {
        bonusPanel.style.display = "none";
      }
    }
  }

  // ══════════════ SHRINE / DEN ══════════════

  function startShrine(worldId, shrineIdx) {
    var world = WORLDS[worldId];
    var pool = world.pool;
    // Pick DEN_PROBLEMS questions from this topic's pool (shuffle + cycle)
    var topicPool = (pool && pool.topicPools && pool.topicPools[shrineIdx]) || [];
    session.currentWorld = worldId;
    session.currentShrineIndex = shrineIdx;
    session.currentProblemIndex = 0;
    session.problems = topicPool.length > 0 ? pickDenProblems(topicPool, DEN_PROBLEMS) : [];
    session.hearts = SHRINE_HEARTS;
    session.hintsUsed = 0;
    session.wrongThisShrine = 0;
    session.totalHintsThisShrine = 0;
    session.xpEarnedThisShrine = 0;
    session.coinsEarnedThisShrine = 0;
    session.isBoss = false;

    showScreen("screen-shrine");

    // Show knowledge note if topic data exists
    var topic = world.topics && world.topics[shrineIdx];
    var noteEl = $("knowledge-note");
    var tabletEl = $("ancient-tablet");
    var answerEl = $("answer-area");
    var hintSection = document.querySelector(".hint-section");

    if (topic && topic.note) {
      noteEl.style.display = "block";
      tabletEl.style.display = "none";
      answerEl.style.display = "none";
      if (hintSection) hintSection.style.display = "none";
      $("knowledge-note-title").textContent = topic.name;
      $("knowledge-note-body").innerHTML = renderMath(topic.note);
      $("btn-knowledge-continue").onclick = function () {
        SFX.click();
        noteEl.style.display = "none";
        tabletEl.style.display = "";
        answerEl.style.display = "";
        if (hintSection) hintSection.style.display = "";
        startTimer();
        renderShrineProblem();
      };
    } else {
      noteEl.style.display = "none";
      tabletEl.style.display = "";
      answerEl.style.display = "";
      if (hintSection) hintSection.style.display = "";
      startTimer();
      renderShrineProblem();
    }
  }

  function renderShrineProblem() {
    var prob = session.problems[session.currentProblemIndex];
    if (!prob) return;

    renderHearts($("shrine-hearts"), session.hearts, SHRINE_HEARTS);
    $("shrine-progress-text").textContent = "Puzzle " + (session.currentProblemIndex + 1) + " of " + session.problems.length;
    $("shrine-coins").innerHTML = "\uD83E\uDE99 " + state.coins;
    $("tablet-difficulty").textContent = "\u2B50".repeat(prob.difficulty || 1);
    $("tablet-question").innerHTML = renderMath(prob.question || prob.q || "");

    var area = $("answer-area");
    area.innerHTML = "";

    if (prob.type === "mc" && prob.choices) {
      shuffle(prob.choices).forEach(function (choice) {
        var btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.innerHTML = renderMath(choice);
        btn.onclick = function () { handleAnswer(choice, prob, btn, area); };
        area.appendChild(btn);
      });
    } else if (prob.type === "numeric") {
      var wrap = document.createElement("div"); wrap.className = "answer-input-wrap";
      var input = document.createElement("input");
      input.type = "text"; input.inputMode = "decimal"; input.className = "answer-input";
      input.placeholder = "Your answer"; input.autocomplete = "off";
      var submit = document.createElement("button");
      submit.className = "answer-submit"; submit.textContent = "Submit";
      submit.onclick = function () { handleAnswer(input.value.trim(), prob, submit, area); };
      input.onkeydown = function (e) { if (e.key === "Enter") submit.click(); };
      wrap.appendChild(input); wrap.appendChild(submit);
      area.appendChild(wrap);
      setTimeout(function () { input.focus(); }, 100);
    }

    session.hintsUsed = 0;
    $("hint-text").style.display = "none";
    $("hint-text").textContent = "";
    updateHintButton(prob);
  }

  function updateHintButton(prob) {
    var btn = $("btn-hint");
    if (!btn) return;
    if (!prob || !prob.hints || session.hintsUsed >= prob.hints.length) {
      btn.style.display = "none"; return;
    }
    btn.style.display = "inline-block";
    var cost = HINT_COSTS[Math.min(session.hintsUsed, HINT_COSTS.length - 1)];
    $("hint-cost").textContent = "(" + cost + " \uD83E\uDE99)";
    btn.onclick = function () {
      if (state.coins < cost) {
        $("hint-text").style.display = "block";
        $("hint-text").textContent = "Not enough coins!"; return;
      }
      state.coins -= cost;
      SFX.hint();
      $("shrine-coins").innerHTML = "\uD83E\uDE99 " + state.coins;
      $("hint-text").style.display = "block";
      $("hint-text").innerHTML = renderMath(prob.hints[session.hintsUsed]);
      session.hintsUsed++;
      updateHintButton(prob);
      saveGame();
    };
  }

  // ══════════════ ANSWER HANDLING ══════════════

  function handleAnswer(given, prob, clickedEl, area) {
    // String-based comparison (like prealgebra)
    var correct = String(given).trim() === String(prob.answer).trim();
    state.totalAttempts++;

    var rect = clickedEl.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;

    if (correct) {
      clearEncourageMsg();
      SFX.correct(); SFX.coin();
      state.totalSolved++;
      state.currentStreak++;
      if (state.currentStreak > state.bestStreak) state.bestStreak = state.currentStreak;
      if (session.hintsUsed === 0) state.solvedNoHints++;
      clickedEl.classList.add("correct");
      disableAnswers(area);
      vfxGoldenBurst(cx, cy);

      var xpGain = session.isBoss ? XP_BOSS_CORRECT : XP_CORRECT_FIRST;
      var coinGain = session.isBoss ? COINS_BOSS : COINS_CORRECT;
      state.xp += xpGain;
      state.coins += coinGain;

      if (session.isBoss) {
        handleBossCorrect(prob);
      } else {
        // Track cumulative hints for this problem before resetting
        session.totalHintsThisShrine += session.hintsUsed;
        session.xpEarnedThisShrine += xpGain;
        session.coinsEarnedThisShrine += coinGain;

        // More problems remain? Advance to next.
        if (session.currentProblemIndex < session.problems.length - 1) {
          saveGame();
          setTimeout(function () {
            session.currentProblemIndex++;
            session.hintsUsed = 0;
            renderShrineProblem();
          }, 500);
        } else {
          // All DEN_PROBLEMS done — calculate stars and show feedback
          var stars = 3;
          if (session.wrongThisShrine > 0 || session.totalHintsThisShrine > 0) stars = 2;
          if (session.wrongThisShrine >= 3 || session.totalHintsThisShrine >= 3) stars = 1;

          var wp = getWorldProgress(session.currentWorld);
          var prevStars = wp.shrineStars[session.currentShrineIndex] || 0;
          if (stars > prevStars) wp.shrineStars[session.currentShrineIndex] = stars;

          var bonusXP = 0;
          if (stars === 3) {
            bonusXP = XP_PERFECT_BONUS;
            state.xp += bonusXP;
            session.xpEarnedThisShrine += bonusXP;
            if (prevStars < 3) state.totalPerfectShrines++;
            launchConfetti(2000);
            SFX.perfect();
          }

          saveGame();
          checkBadges();
          setTimeout(function () {
            showFeedback(true, session.xpEarnedThisShrine, session.coinsEarnedThisShrine, stars, prob);
          }, 500);
        }
      }
    } else {
      SFX.wrong();
      session.wrongThisShrine++;
      state.currentStreak = 0;
      clickedEl.classList.add("wrong");
      vfxRedRings(cx, cy);
      if (!session.isBoss) showEncourageMsg(area);

      if (session.isBoss) {
        handleBossWrong();
      } else {
        session.hearts--;
        SFX.heartLost();
        renderHearts($("shrine-hearts"), session.hearts, SHRINE_HEARTS);
        if (session.hearts <= 0) {
          disableAnswers(area);
          setTimeout(function () { showGameOver(); }, 600);
        } else {
          if (prob.type === "numeric") {
            setTimeout(function () {
              clickedEl.classList.remove("wrong"); clickedEl.disabled = false;
              var inp = area.querySelector(".answer-input");
              if (inp) { inp.disabled = false; inp.value = ""; inp.focus(); }
            }, 500);
          } else {
            setTimeout(function () { clickedEl.disabled = true; clickedEl.style.opacity = "0.4"; }, 400);
          }
        }
      }
      saveGame();
    }
  }

  function showEncourageMsg(area) {
    var existing = area.parentElement.querySelector(".encourage-msg");
    if (existing) existing.remove();
    var entry = ENCOURAGE_QUOTES[Math.floor(Math.random() * ENCOURAGE_QUOTES.length)];
    var msg = document.createElement("div");
    msg.className = "encourage-msg";
    msg.innerHTML = '<div class="encourage-quote">\u201C' + entry.quote + '\u201D</div>' +
      '<div class="encourage-author">\u2014 ' + entry.author + '</div>' +
      '<div class="encourage-bio">' + entry.bio + '</div>';
    area.parentElement.appendChild(msg);
  }

  function clearEncourageMsg() {
    $$(".encourage-msg").forEach(function (el) { el.remove(); });
  }

  function disableAnswers(area) {
    area.querySelectorAll(".answer-btn").forEach(function (b) { b.disabled = true; });
    area.querySelectorAll(".answer-submit").forEach(function (b) { b.disabled = true; });
    area.querySelectorAll(".answer-input").forEach(function (b) { b.disabled = true; });
  }

  function renderHearts(container, current, max) {
    if (!container) return;
    container.innerHTML = "";
    for (var i = 0; i < max; i++) {
      var span = document.createElement("span");
      span.className = "heart" + (i >= current ? " heart-lost" : "");
      span.textContent = i < current ? "\u2764\uFE0F" : "\uD83D\uDDA4";
      container.appendChild(span);
    }
  }

  // ── Feedback ──
  function showFeedback(correct, xp, coins, stars, prob) {
    stopTimer();
    var overlay = $("overlay-feedback");
    overlay.style.display = "flex";
    $("feedback-icon").textContent = correct ? "\u2728" : "\uD83D\uDC94";
    var titleText;
    if (correct && stars === 3) {
      titleText = "Perfect! Den Complete! +1 Boss Heart!";
    } else if (correct) {
      titleText = "Den Complete!";
    } else {
      titleText = "Not Quite...";
    }
    $("feedback-title").textContent = titleText;
    $("feedback-title").className = "feedback-title " + (correct ? "correct" : "wrong");
    $("feedback-rewards").textContent = correct ? "+" + xp + " XP  +" + coins + " \uD83E\uDE99" : "";
    $("feedback-rewards").style.display = correct ? "block" : "none";
    $("feedback-stars").textContent = correct ? "\u2B50".repeat(stars) : "";

    // Streak
    var streakHTML = "";
    if (correct && state.currentStreak >= 2) {
      streakHTML = '<div class="streak-display streak-fire">\uD83D\uDD25 ' + state.currentStreak + ' streak!</div>';
    }
    $("feedback-stars").insertAdjacentHTML("afterend", streakHTML);

    // Explanation not shown for den summary (last problem's explanation is not representative)
    var stepsEl = $("explanation-steps");
    stepsEl.innerHTML = "";
    if (correct) {
      var summaryDiv = document.createElement("div");
      summaryDiv.className = "explanation-step";
      summaryDiv.innerHTML = "Solved " + DEN_PROBLEMS + " puzzles" +
        (session.wrongThisShrine === 0 ? " with no mistakes!" : " with " + session.wrongThisShrine + " mistake" + (session.wrongThisShrine !== 1 ? "s" : "") + ".");
      stepsEl.appendChild(summaryDiv);
    } else if (prob.explanation) {
      var expl = Array.isArray(prob.explanation) ? prob.explanation : [prob.explanation];
      expl.forEach(function (step, i) {
        var div = document.createElement("div");
        div.className = "explanation-step";
        div.style.setProperty("--step-delay", (i * 0.2) + "s");
        div.innerHTML = renderMath(step);
        stepsEl.appendChild(div);
      });
    }

    $("btn-feedback-continue").onclick = function () {
      SFX.click();
      var sd = overlay.querySelector(".streak-display");
      if (sd) sd.remove();
      overlay.style.display = "none";
      showScreen("screen-island");
      renderIslandView(session.currentWorld);
      updateHUD();
    };
  }

  function showGameOver() {
    stopTimer();
    SFX.gameOver();
    $("overlay-gameover").style.display = "flex";
    $("btn-retry").onclick = function () {
      if (state.coins >= RETRY_COST) {
        state.coins -= RETRY_COST; saveGame();
        $("overlay-gameover").style.display = "none";
        if (session.isBoss) { startBoss(session.currentWorld); }
        else { startShrine(session.currentWorld, session.currentShrineIndex); }
      } else {
        $("btn-retry").textContent = "Not enough coins!";
        setTimeout(function () { $("btn-retry").textContent = "Retry (15 \uD83E\uDE99)"; }, 1500);
      }
    };
    $("btn-leave-shrine").onclick = function () {
      $("overlay-gameover").style.display = "none";
      showScreen("screen-island");
      renderIslandView(session.currentWorld);
      updateHUD();
    };
  }

  // ══════════════ BOSS BATTLE ══════════════

  function countPerfectDens(worldId) {
    var wp = getWorldProgress(worldId);
    return wp.shrineStars.filter(function (s) { return s === 3; }).length;
  }

  function startBoss(worldId) {
    var world = WORLDS[worldId];
    var sel = getWorldSelection(worldId);
    session.currentWorld = worldId;
    session.isBoss = true;
    session.problems = sel.boss.slice();
    session.currentProblemIndex = 0;
    // Bonus hearts: +1 for each perfect (3-star) den in this world
    var bonusHearts = countPerfectDens(worldId);
    session.hearts = BOSS_HEARTS + bonusHearts;
    session.bossMaxHearts = BOSS_HEARTS + bonusHearts;
    session.wrongThisShrine = 0;
    session.bossHP = session.problems.length;
    session.bossMaxHP = session.problems.length;

    // Defensively hide any lingering den tutorial
    var kn = $("knowledge-note"); if (kn) kn.style.display = "none";
    showScreen("screen-boss");
    SFX.bossStart();
    startTimer();
    var bossElText = $("boss-elapsed-text");
    if (bossElText) bossElText.textContent = "0:00";
    renderBoss(world, worldId, bonusHearts);
    renderBossProblem();
  }

  function renderBoss(world, worldId, bonusHearts) {
    $("boss-name-display").textContent = world.bossName || "Guardian";
    $("boss-hp-fill").style.width = "100%";
    renderHearts($("boss-player-hearts"), session.hearts, session.bossMaxHearts);
    var bossVisual = $("boss-visual");
    if (bossVisual) bossVisual.setAttribute("data-boss", worldId);
  }

  function renderBossProblem() {
    if (session.currentProblemIndex >= session.problems.length) { bossDefeated(); return; }
    var prob = session.problems[session.currentProblemIndex];
    $("boss-question").innerHTML = renderMath(prob.question || prob.q || "");
    var area = $("boss-answer-area");
    area.innerHTML = "";

    if (prob.type === "mc" && prob.choices) {
      shuffle(prob.choices).forEach(function (choice) {
        var btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.innerHTML = renderMath(choice);
        btn.onclick = function () { handleAnswer(choice, prob, btn, area); };
        area.appendChild(btn);
      });
    } else if (prob.type === "numeric") {
      var wrap = document.createElement("div"); wrap.className = "answer-input-wrap";
      var input = document.createElement("input");
      input.type = "text"; input.inputMode = "decimal"; input.className = "answer-input";
      input.placeholder = "Your answer"; input.autocomplete = "off";
      var submit = document.createElement("button");
      submit.className = "answer-submit"; submit.textContent = "Submit";
      submit.onclick = function () { handleAnswer(input.value.trim(), prob, submit, area); };
      input.onkeydown = function (e) { if (e.key === "Enter") submit.click(); };
      wrap.appendChild(input); wrap.appendChild(submit);
      area.appendChild(wrap);
      setTimeout(function () { input.focus(); }, 100);
    }

    startBossCountdown();
  }

  function replaceBossQuestion() {
    // Pick a different random question from the full boss pool
    var world = WORLDS[session.currentWorld];
    var pool = world.pool;
    var current = session.problems[session.currentProblemIndex];
    var candidates = pool.boss.filter(function (q) { return q !== current; });
    if (candidates.length === 0) candidates = pool.boss; // fallback if pool has only 1 question
    var replacement = candidates[Math.floor(Math.random() * candidates.length)];
    session.problems[session.currentProblemIndex] = replacement;
    session.wrongThisShrine = 0;
    renderBossProblem();
  }

  function handleBossCorrect(prob) {
    stopBossCountdown();
    SFX.bossHit();
    session.bossHP--;
    saveGame(); checkBadges();
    var bossVisual = $("boss-visual");
    if (bossVisual) { bossVisual.classList.add("boss-hit"); setTimeout(function () { bossVisual.classList.remove("boss-hit"); }, 500); }
    $("boss-hp-fill").style.width = ((session.bossHP / session.bossMaxHP) * 100) + "%";
    setTimeout(function () {
      session.currentProblemIndex++;
      session.wrongThisShrine = 0;
      session.hintsUsed = 0;
      renderBossProblem();
    }, 800);
  }

  function handleBossWrong() {
    SFX.bossAttack(); SFX.heartLost();
    session.hearts--;
    renderHearts($("boss-player-hearts"), session.hearts, session.bossMaxHearts);
    stopBossCountdown();
    var bossVisual = $("boss-visual");
    if (bossVisual) { bossVisual.classList.add("boss-attack-anim"); setTimeout(function () { bossVisual.classList.remove("boss-attack-anim"); }, 600); }
    var screen = $("screen-boss");
    if (screen) { screen.classList.add("screen-flash-red"); setTimeout(function () { screen.classList.remove("screen-flash-red"); }, 600); }
    if (session.hearts <= 0) {
      setTimeout(function () { showGameOver(); }, 800);
    } else {
      // Swap to a different question so player can't trial-and-error
      setTimeout(function () { replaceBossQuestion(); }, 700);
    }
  }

  function bossDefeated() {
    stopTimer(); stopBossCountdown();
    SFX.victory();
    var worldId = session.currentWorld;
    var world = WORLDS[worldId];
    var wp = getWorldProgress(worldId);
    var isFirstDefeat = !wp.bossDefeated;
    wp.bossDefeated = true;
    if (state.tearsCollected.indexOf(worldId) === -1) state.tearsCollected.push(worldId);

    if (isFirstDefeat) { state.xp += XP_BOSS_DEFEAT; state.coins += COINS_BOSS; }
    else { state.totalBossRebattles++; }

    var elapsedSecs = Math.floor((Date.now() - session.timerStart) / 1000);
    var prevBest = state.bossTimes[worldId];
    var isNewRecord = prevBest === undefined || elapsedSecs < prevBest;
    if (isNewRecord) state.bossTimes[worldId] = elapsedSecs;

    saveGame(); checkBadges();
    launchConfetti(3500);

    $("overlay-boss-victory").style.display = "flex";
    $("victory-title").textContent = isFirstDefeat ? "POWER CRYSTAL OBTAINED" : "GUARDIAN DEFEATED";
    $("victory-world-name").textContent = world.name;
    $("victory-time-value").textContent = formatTime(elapsedSecs);
    $("victory-time").style.display = "block";
    $("victory-record").style.display = isNewRecord ? "block" : "none";

    var prevBestEl = $("victory-prev-best");
    if (!isFirstDefeat && prevBest !== undefined) {
      prevBestEl.style.display = "block";
      $("victory-prev-best-value").textContent = formatTime(prevBest);
    } else { prevBestEl.style.display = "none"; }

    var challengeEl = $("victory-challenge");
    if (isFirstDefeat) {
      challengeEl.style.display = "block";
      challengeEl.textContent = "Come back and challenge yourself to beat " + formatTime(elapsedSecs) + "!";
    } else if (!isNewRecord && prevBest !== undefined) {
      challengeEl.style.display = "block";
      challengeEl.textContent = "You were " + (elapsedSecs - prevBest) + "s slower. Try again!";
    } else { challengeEl.style.display = "none"; }

    $("victory-rewards").textContent = isFirstDefeat ? "+" + XP_BOSS_DEFEAT + " XP  +" + COINS_BOSS + " \uD83E\uDE99" : "";

    $("btn-victory-continue").onclick = function () {
      $("overlay-boss-victory").style.display = "none";
      showScreen("screen-world-map"); renderWorldMap(); updateHUD();
    };
  }

  // ══════════════ PROGRESS SCREEN ══════════════

  function initProgressTabs() {
    $$(".progress-tab").forEach(function (tab) {
      tab.onclick = function () {
        $$(".progress-tab").forEach(function (t) { t.classList.remove("active"); });
        $$(".tab-panel").forEach(function (p) { p.classList.remove("active"); });
        tab.classList.add("active");
        var panel = $("tab-" + tab.getAttribute("data-tab"));
        if (panel) panel.classList.add("active");
      };
    });
  }

  // ══════════════ HERO & SHOP ══════════════

  var activeShopCat = "weapon";

  function renderHeroFigure() {
    var scene = $("hero-scene");
    if (!scene) return;
    var ch = null;
    for (var i = 0; i < CHARACTERS.length; i++) { if (CHARACTERS[i].id === state.character) { ch = CHARACTERS[i]; break; } }
    if (!ch) ch = CHARACTERS[0];
    scene.innerHTML = '<div class="hero-icon" style="font-size:4rem;">' + ch.icon + '</div>';
  }

  function renderEquipSlots() {
    ["weapon", "armor", "magic"].forEach(function (slotType) {
      var slotEl = $("equip-slot-" + slotType);
      if (!slotEl) return;
      var itemId = state.equipped[slotType];
      var iconEl = slotEl.querySelector(".equip-slot-icon");
      var nameEl = slotEl.querySelector(".equip-slot-name");
      var oldBtn = slotEl.querySelector(".equip-unequip-btn");
      if (oldBtn) oldBtn.remove();

      if (itemId) {
        var item = null;
        for (var i = 0; i < SHOP_ITEMS.length; i++) { if (SHOP_ITEMS[i].id === itemId) { item = SHOP_ITEMS[i]; break; } }
        if (item) {
          slotEl.classList.add("filled");
          if (iconEl) iconEl.innerHTML = item.icon || '<span style="display:inline-block;width:18px;height:18px;border-radius:4px;background:' + item.color + ';"></span>';
          if (nameEl) nameEl.textContent = item.name;
          var btn = document.createElement("button");
          btn.className = "equip-unequip-btn"; btn.textContent = "\u2715"; btn.title = "Unequip";
          btn.onclick = function (e) { e.stopPropagation(); unequipItem(slotType); };
          slotEl.appendChild(btn);
        }
      } else {
        slotEl.classList.remove("filled");
        if (iconEl) iconEl.textContent = "-";
        if (nameEl) nameEl.textContent = "";
      }
    });
  }

  function renderInventory() {
    var grid = $("inventory-grid");
    if (!grid) return;
    grid.innerHTML = "";
    var countEl = $("inventory-count");
    if (countEl) countEl.textContent = state.inventory.length + (state.inventory.length === 1 ? " item" : " items");

    if (state.inventory.length === 0) {
      grid.innerHTML = '<div class="inventory-empty">No items yet \u2014 visit the shop below!</div>';
      return;
    }

    state.inventory.forEach(function (itemId) {
      var item = null;
      for (var i = 0; i < SHOP_ITEMS.length; i++) { if (SHOP_ITEMS[i].id === itemId) { item = SHOP_ITEMS[i]; break; } }
      if (!item) return;
      var isEquipped = state.equipped[item.cat] === item.id;
      var tile = document.createElement("div");
      tile.className = "inv-tile" + (isEquipped ? " inv-equipped" : "");
      tile.title = item.name + " \u2014 " + item.desc;
      tile.innerHTML = '<div class="inv-tile-icon">' + (item.icon || '') + '</div><div class="inv-tile-name">' + item.name + '</div><div class="inv-tile-cat">' + item.cat + '</div>';
      tile.onclick = function () {
        if (isEquipped) { unequipItem(item.cat); } else { equipItem(item.id); }
      };
      grid.appendChild(tile);
    });
  }

  function renderShop() {
    var container = $("shop-items");
    if (!container) return;
    container.innerHTML = "";
    $("shop-coins").innerHTML = "\uD83E\uDE99 " + state.coins;

    var items = SHOP_ITEMS.filter(function (i) { return i.cat === activeShopCat; });
    items.forEach(function (item) {
      var owned = state.inventory.indexOf(item.id) !== -1;
      var equipped = state.equipped[item.cat] === item.id;
      var canAfford = state.coins >= item.cost;

      var row = document.createElement("div");
      row.className = "shop-item" + (equipped ? " equipped-item" : owned ? " owned" : "");
      row.innerHTML =
        '<div class="shop-item-icon">' + (item.icon || '') + '</div>' +
        '<div class="shop-item-info"><div class="shop-item-name">' + item.name + '</div><div class="shop-item-desc">' + item.desc + '</div></div>';

      var action = document.createElement("div");
      action.className = "shop-item-action";
      if (equipped) {
        action.innerHTML = '<button class="shop-btn shop-btn-equipped">Equipped</button>';
      } else if (owned) {
        var eBtn = document.createElement("button");
        eBtn.className = "shop-btn shop-btn-equip"; eBtn.textContent = "Equip";
        eBtn.onclick = function () { equipItem(item.id); };
        action.appendChild(eBtn);
      } else {
        var bBtn = document.createElement("button");
        bBtn.className = "shop-btn shop-btn-buy"; bBtn.disabled = !canAfford;
        bBtn.innerHTML = '\uD83E\uDE99 ' + item.cost;
        bBtn.onclick = function () { buyItem(item.id); };
        action.appendChild(bBtn);
      }
      row.appendChild(action);
      container.appendChild(row);
    });
  }

  function buyItem(itemId) {
    var item = null;
    for (var i = 0; i < SHOP_ITEMS.length; i++) { if (SHOP_ITEMS[i].id === itemId) { item = SHOP_ITEMS[i]; break; } }
    if (!item || state.inventory.indexOf(itemId) !== -1 || state.coins < item.cost) return;
    state.coins -= item.cost;
    state.inventory.push(itemId);
    SFX.buy();
    if (!state.equipped[item.cat]) state.equipped[item.cat] = itemId;
    saveGame(); updateHUD(); renderHeroTab();
  }

  function equipItem(itemId) {
    var item = null;
    for (var i = 0; i < SHOP_ITEMS.length; i++) { if (SHOP_ITEMS[i].id === itemId) { item = SHOP_ITEMS[i]; break; } }
    if (!item || state.inventory.indexOf(itemId) === -1) return;
    SFX.equip();
    state.equipped[item.cat] = itemId;
    saveGame(); renderHeroTab();
  }

  function unequipItem(slotType) {
    state.equipped[slotType] = null;
    saveGame(); renderHeroTab();
  }

  function initShopTabs() {
    $$(".shop-tab").forEach(function (tab) {
      tab.onclick = function () {
        $$(".shop-tab").forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
        activeShopCat = tab.getAttribute("data-shop-cat");
        renderShop();
      };
    });
  }

  function renderHeroTab() {
    var ch = null;
    for (var i = 0; i < CHARACTERS.length; i++) { if (CHARACTERS[i].id === state.character) { ch = CHARACTERS[i]; break; } }
    if (!ch) ch = CHARACTERS[0];
    var lvl = getPlayerLevel();
    var el;
    el = $("hero-profile-name"); if (el) el.textContent = ch.name;
    el = $("hero-profile-title"); if (el) el.textContent = lvl.title;
    el = $("stat-hero-level"); if (el) el.textContent = lvl.level;
    el = $("stat-hero-xp"); if (el) el.textContent = state.xp;
    el = $("stat-hero-streak"); if (el) el.textContent = state.bestStreak;
    el = $("stat-hero-tears"); if (el) el.textContent = state.tearsCollected.length + " / 15";
    renderHeroFigure(); renderEquipSlots(); renderInventory(); renderShop();
  }

  function renderProgressScreen() {
    // Tears/Crystals tab
    var tearsEl = $("tears-display");
    if (tearsEl) {
      tearsEl.innerHTML = "";
      for (var i = 0; i < 15; i++) {
        var slot = document.createElement("div");
        slot.className = "tear-slot" + (state.tearsCollected.indexOf(i) !== -1 ? " collected" : "");
        slot.textContent = "\uD83D\uDC8E";
        slot.title = (typeof WORLDS !== "undefined" && WORLDS[i]) ? WORLDS[i].name : "World " + (i + 1);
        tearsEl.appendChild(slot);
      }
    }

    // Badges tab
    var badgesEl = $("badges-grid");
    if (badgesEl) {
      badgesEl.innerHTML = "";
      var summary = document.createElement("div");
      summary.className = "badge-summary";
      summary.textContent = state.badges.length + " / " + BADGES.length + " badges unlocked";
      badgesEl.appendChild(summary);

      var categories = []; var catMap = {};
      BADGES.forEach(function (b) {
        if (!catMap[b.cat]) { catMap[b.cat] = []; categories.push(b.cat); }
        catMap[b.cat].push(b);
      });
      categories.forEach(function (cat) {
        var header = document.createElement("div");
        header.className = "badge-cat-header";
        var catUnlocked = catMap[cat].filter(function (b) { return state.badges.indexOf(b.id) !== -1; }).length;
        header.textContent = cat + " (" + catUnlocked + "/" + catMap[cat].length + ")";
        badgesEl.appendChild(header);
        var grid = document.createElement("div"); grid.className = "badge-cat-grid";
        catMap[cat].forEach(function (b) {
          var unlocked = state.badges.indexOf(b.id) !== -1;
          var slot = document.createElement("div");
          slot.className = "badge-slot " + (unlocked ? "unlocked" : "locked");
          slot.innerHTML = '<div class="badge-icon">' + b.icon + '</div><div class="badge-name">' + b.name + '</div><div class="badge-desc">' + (unlocked ? b.desc : "???") + '</div>';
          grid.appendChild(slot);
        });
        badgesEl.appendChild(grid);
      });
    }

    // Hero tab
    renderHeroTab();

    // Stats tab
    var lvl = getPlayerLevel();
    var el;
    el = $("stat-level"); if (el) el.textContent = lvl.level;
    el = $("stat-title"); if (el) el.textContent = lvl.title;
    el = $("stat-solved"); if (el) el.textContent = state.totalSolved;
    el = $("stat-accuracy"); if (el) el.textContent = state.totalAttempts > 0 ? Math.round((state.totalSolved / state.totalAttempts) * 100) + "%" : "\u2014";
    el = $("stat-xp"); if (el) el.textContent = state.xp;
    el = $("stat-coins"); if (el) el.textContent = state.coins;
    el = $("stat-streak"); if (el) el.textContent = state.currentStreak;
    el = $("stat-best-streak"); if (el) el.textContent = state.bestStreak;
  }

  // ══════════════ BONUS: SPEED DRILL SYSTEM ══════════════
  // Supports addition (world 1), subtraction (world 2), multiplication (world 3), division (world 4)

  var DRILL_CONFIGS = {
    1: {
      name: "Addition Speed Drill",
      icon: "\u2795",
      desc: "Race through all 81 single-digit additions!",
      op: "+",
      themeClass: "bonus-theme-add",
      buildPairs: function () {
        var pairs = [];
        for (var a = 1; a <= 9; a++) {
          for (var b = 1; b <= 9; b++) {
            pairs.push({ a: a, b: b, answer: a + b });
          }
        }
        return pairs;
      },
      formatQ: function (p) { return p.a + " + " + p.b + " = ?"; },
      formatA: function (p) { return p.a + " + " + p.b + " = " + p.answer; },
      buildHint: function (p) {
        if (p.b <= 3) return "Count up " + p.b + " from " + p.a + "!";
        if (p.a + p.b <= 10) return "You can use your fingers! Start at " + p.a + " and count " + p.b + " more.";
        var to10 = 10 - p.a;
        return "Make 10 first! " + p.a + " + " + to10 + " = 10, then add " + (p.b - to10) + " more.";
      },
      gridCorner: "+",
      gridCell: function (r, c) { return r + c; }
    },
    2: {
      name: "Subtraction Speed Drill",
      icon: "\u2796",
      desc: "Race through all 81 subtraction facts!",
      op: "\u2212",
      themeClass: "bonus-theme-sub",
      buildPairs: function () {
        var pairs = [];
        for (var a = 1; a <= 9; a++) {
          for (var b = 1; b <= 9; b++) {
            // (a+b) - b = a  — presents sums 2-18 minus 1-9
            pairs.push({ a: a + b, b: b, answer: a });
          }
        }
        return pairs;
      },
      formatQ: function (p) { return p.a + " \u2212 " + p.b + " = ?"; },
      formatA: function (p) { return p.a + " \u2212 " + p.b + " = " + p.answer; },
      buildHint: function (p) {
        if (p.b <= 3) return "Count back " + p.b + " from " + p.a + "!";
        if (p.a <= 10) return "Think: " + p.b + " + ? = " + p.a + ". What fills the gap?";
        return "Break it up! " + p.a + " \u2212 " + (p.a - 10) + " = 10, then 10 \u2212 " + (p.b - (p.a - 10)) + " = " + p.answer + ".";
      },
      gridCorner: "\u2212",
      // Grid: row = sum (2-10), col = subtrahend (1-9), cell = difference
      gridCell: function (r, c) { return r - c; },
      // Custom grid labels: rows are 2..10 (the sums), cols are 1..9
      gridRowStart: 2,
      gridRowEnd: 10
    },
    3: {
      name: "Times Table Challenge",
      icon: "\u2B50",
      desc: "Race through all 81 single-digit multiplications!",
      op: "\u00D7",
      themeClass: "bonus-theme-mult",
      buildPairs: function () {
        var pairs = [];
        for (var a = 1; a <= 9; a++) {
          for (var b = 1; b <= 9; b++) {
            pairs.push({ a: a, b: b, answer: a * b });
          }
        }
        return pairs;
      },
      formatQ: function (p) { return p.a + " \u00D7 " + p.b + " = ?"; },
      formatA: function (p) { return p.a + " \u00D7 " + p.b + " = " + p.answer; },
      buildHint: function (p) {
        var a = p.a, b = p.b;
        if (b === 1) return "Anything times 1 is itself! So it's " + a + ".";
        if (b === 2) return "Double it! " + a + " + " + a + " = ?";
        if (b === 5) return "Count by 5s! 5, 10, 15... go " + a + " times.";
        if (b === 9) return "9-trick! " + a + " \u00D7 9 = " + a + " \u00D7 10 \u2212 " + a + " = " + (a * 10) + " \u2212 " + a + ".";
        if (b === 10) return "Just add a zero! " + a + "0.";
        if (a > b) return "Think of " + b + " groups of " + a + ". " + b + " + " + b + " + ... (" + a + " times).";
        return "Think of " + a + " groups of " + b + ". Add " + b + " together " + a + " times!";
      },
      gridCorner: "\u00D7",
      gridCell: function (r, c) { return r * c; }
    },
    4: {
      name: "Division Speed Drill",
      icon: "\u2797",
      desc: "Race through all 81 division facts!",
      op: "\u00F7",
      themeClass: "bonus-theme-div",
      buildPairs: function () {
        var pairs = [];
        for (var a = 1; a <= 9; a++) {
          for (var b = 1; b <= 9; b++) {
            // (a*b) / b = a  — all clean division facts
            pairs.push({ a: a * b, b: b, answer: a });
          }
        }
        return pairs;
      },
      formatQ: function (p) { return p.a + " \u00F7 " + p.b + " = ?"; },
      formatA: function (p) { return p.a + " \u00F7 " + p.b + " = " + p.answer; },
      buildHint: function (p) {
        if (p.b === 1) return "Anything divided by 1 is itself!";
        if (p.a === p.b) return "A number divided by itself is always 1!";
        return "Think backwards! ? \u00D7 " + p.b + " = " + p.a + ". What number times " + p.b + " gives you " + p.a + "?";
      },
      gridCorner: "\u00F7",
      // Grid: row = product (1-81 subset), col = divisor (1-9), cell = quotient
      // We use row=quotient(1-9), col=divisor(1-9), display product in header context
      gridCell: function (r, c) { return r * c; },
      // For division grid: row headers = quotient (1-9), col headers = divisor (1-9)
      // Each cell shows "product / divisor = quotient"
      gridCellDisplay: function (r, c) { return (r * c) + "\u00F7" + c; }
    }
  };

  var bonusDrill = {
    config: null,     // current DRILL_CONFIGS entry
    worldId: 0,
    pairs: [],        // array of {a, b, answer}
    index: 0,
    correct: 0,
    wrong: 0,
    streak: 0,
    bestStreak: 0,
    results: {},      // "a,b" -> true/false
    startTime: 0,
    timerHandle: null,
    hintsUsed: 0,
    hintShown: false   // true if hint was used on current problem
  };

  function shuffleArray(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  var BONUS_COUNTS = [20, 50, 81];

  function startBonusDrill(worldId) {
    var config = DRILL_CONFIGS[worldId];
    if (!config) return;

    bonusDrill.config = config;
    bonusDrill.worldId = worldId;

    // Apply theme class to screen
    var screen = $("screen-bonus-drill");
    screen.className = "screen " + config.themeClass;

    // Defensively hide any lingering den tutorial
    var kn = $("knowledge-note"); if (kn) kn.style.display = "none";
    showScreen("screen-bonus-drill");
    $("bonus-drill-title").textContent = config.icon + " " + config.name;
    $("bonus-result").style.display = "none";
    $("bonus-card").style.display = "none";
    $("bonus-hud-bar").style.display = "none";

    // Show count picker with per-count best records
    var pickDiv = $("bonus-pick");
    pickDiv.style.display = "";
    var bestHtml = "";
    if (!state.bonusDrill) state.bonusDrill = {};
    // Migrate old flat format to nested
    var wd = state.bonusDrill[worldId];
    if (wd && wd.score !== undefined) {
      var oldRec = { score: wd.score, time: wd.time, bestStreak: wd.bestStreak || 0 };
      state.bonusDrill[worldId] = { 81: oldRec };
      wd = state.bonusDrill[worldId];
    }
    if (wd) {
      for (var i = 0; i < BONUS_COUNTS.length; i++) {
        var c = BONUS_COUNTS[i];
        var rec = wd[c];
        if (rec && rec.bestStreak) {
          bestHtml += "<div>\uD83D\uDD25 " + c + "Q best streak: <strong>" + rec.bestStreak + "</strong> &mdash; " + rec.score + "/" + c + " in " + formatTime(rec.time) + "</div>";
        }
      }
    }
    $("bonus-pick-best").innerHTML = bestHtml;

    // Wire up count buttons
    var btns = $$(".btn-bonus-pick");
    for (var b = 0; b < btns.length; b++) {
      btns[b].onclick = (function (cnt) {
        return function () { SFX.click(); launchBonusDrill(cnt); };
      })(parseInt(btns[b].getAttribute("data-count"), 10));
    }
  }

  function launchBonusDrill(count) {
    var config = bonusDrill.config;
    var allPairs = shuffleArray(config.buildPairs());
    bonusDrill.pairs = allPairs.slice(0, count);
    bonusDrill.count = count;
    bonusDrill.index = 0;
    bonusDrill.correct = 0;
    bonusDrill.wrong = 0;
    bonusDrill.streak = 0;
    bonusDrill.bestStreak = 0;
    bonusDrill.results = {};
    bonusDrill.hintsUsed = 0;
    bonusDrill.hintShown = false;
    bonusDrill.startTime = Date.now();

    $("bonus-pick").style.display = "none";
    $("bonus-hud-bar").style.display = "";
    $("bonus-card").style.display = "";
    $("bonus-feedback").textContent = "";
    $("bonus-feedback").className = "bonus-feedback";

    // Cheat sheet: only for multiplication (world 3)
    var cheatWrap = $("bonus-cheat-wrap");
    if (bonusDrill.worldId === 3) {
      cheatWrap.style.display = "";
      $("bonus-cheat-sheet").style.display = "none";
    } else {
      cheatWrap.style.display = "none";
    }

    updateBonusHUD();
    showBonusProblem();

    // Start timer
    if (bonusDrill.timerHandle) clearInterval(bonusDrill.timerHandle);
    bonusDrill.timerHandle = setInterval(function () {
      var elapsed = Math.floor((Date.now() - bonusDrill.startTime) / 1000);
      $("bonus-timer-text").textContent = formatTime(elapsed);
    }, 250);
  }

  function updateBonusHUD() {
    var total = bonusDrill.pairs.length;
    $("bonus-progress").textContent = bonusDrill.index + " / " + total;
    var streakEl = $("bonus-streak");
    if (bonusDrill.streak >= 3) {
      streakEl.textContent = "\uD83D\uDD25 " + bonusDrill.streak + " streak!";
    } else {
      streakEl.textContent = "";
    }
  }

  function updateBonusDisplay() {
    var val = $("bonus-answer-input").value;
    $("bonus-answer-display").textContent = val === "" ? "?" : val;
    $("bonus-answer-display").className = "bonus-answer-display" + (val === "" ? " empty" : "");
  }

  function showBonusProblem() {
    if (bonusDrill.index >= bonusDrill.pairs.length) {
      finishBonusDrill();
      return;
    }
    var pair = bonusDrill.pairs[bonusDrill.index];
    $("bonus-problem").textContent = bonusDrill.config.formatQ(pair);
    $("bonus-answer-input").value = "";
    updateBonusDisplay();
    $("bonus-feedback").textContent = "";
    $("bonus-feedback").className = "bonus-feedback";
    $("bonus-hint").style.display = "none";
    $("bonus-hint").textContent = "";
    bonusDrill.hintShown = false;
  }

  function bonusDrillHint() {
    if (bonusDrill.index >= bonusDrill.pairs.length) return;
    if (bonusDrill.hintShown) return;  // only one hint per problem
    var pair = bonusDrill.pairs[bonusDrill.index];
    var cfg = bonusDrill.config;
    if (!cfg.buildHint) return;
    var hintText = cfg.buildHint(pair);
    $("bonus-hint").textContent = "\uD83D\uDCA1 " + hintText;
    $("bonus-hint").style.display = "block";
    bonusDrill.hintShown = true;
    bonusDrill.hintsUsed++;
    // Using a hint breaks the streak
    bonusDrill.streak = 0;
  }

  function submitBonusAnswer() {
    var inp = $("bonus-answer-input");
    var val = inp.value.trim();
    if (val === "") return;
    var num = parseInt(val, 10);
    var pair = bonusDrill.pairs[bonusDrill.index];
    var key = pair.a + "," + pair.b;
    var fb = $("bonus-feedback");
    var cfg = bonusDrill.config;

    if (num === pair.answer) {
      bonusDrill.correct++;
      bonusDrill.streak++;
      if (bonusDrill.streak > bonusDrill.bestStreak) bonusDrill.bestStreak = bonusDrill.streak;
      bonusDrill.results[key] = true;
      fb.textContent = "\u2705 " + cfg.formatA(pair);
      fb.className = "bonus-feedback bonus-fb-correct";
      SFX.correct();
    } else {
      bonusDrill.wrong++;
      bonusDrill.streak = 0;
      bonusDrill.results[key] = false;
      fb.textContent = "\u274C " + cfg.formatA(pair) + "  (you said " + num + ")";
      fb.className = "bonus-feedback bonus-fb-wrong";
      SFX.wrong();
    }
    bonusDrill.index++;
    updateBonusHUD();

    // Brief pause then show next
    setTimeout(function () {
      showBonusProblem();
    }, 400);
  }

  function finishBonusDrill() {
    if (bonusDrill.timerHandle) { clearInterval(bonusDrill.timerHandle); bonusDrill.timerHandle = null; }
    var elapsed = Math.floor((Date.now() - bonusDrill.startTime) / 1000);
    $("bonus-timer-text").textContent = formatTime(elapsed);
    var total = bonusDrill.pairs.length;
    var wId = bonusDrill.worldId;

    // Save best per (world, count) — best streak is the primary record
    if (!state.bonusDrill) state.bonusDrill = {};
    if (!state.bonusDrill[wId]) state.bonusDrill[wId] = {};
    // Migrate old flat format { score, time, bestStreak } to nested { 81: { ... } }
    if (state.bonusDrill[wId].score !== undefined) {
      var oldRec = { score: state.bonusDrill[wId].score, time: state.bonusDrill[wId].time, bestStreak: state.bonusDrill[wId].bestStreak || 0 };
      state.bonusDrill[wId] = { 81: oldRec };
    }
    // Migrate old bonusMult data for world 3
    if (wId === 3 && state.bonusMult && !state.bonusDrill[3][81]) {
      state.bonusDrill[3][81] = { score: state.bonusMult.score, time: state.bonusMult.time, bestStreak: 0 };
    }
    var cnt = bonusDrill.count;
    var prev = state.bonusDrill[wId][cnt];
    var isNewBest = false;
    var newStreak = bonusDrill.bestStreak;
    var prevStreak = (prev && prev.bestStreak) || 0;
    if (!prev || newStreak > prevStreak ||
        (newStreak === prevStreak && bonusDrill.correct > prev.score) ||
        (newStreak === prevStreak && bonusDrill.correct === prev.score && elapsed < prev.time)) {
      isNewBest = true;
      state.bonusDrill[wId][cnt] = { score: bonusDrill.correct, time: elapsed, bestStreak: newStreak };
      saveGame();
    }

    // XP/coin reward
    var xpReward = bonusDrill.correct * 5;
    var coinReward = Math.floor(bonusDrill.correct / 3) * 5;
    state.xp += xpReward;
    state.coins += coinReward;
    saveGame();

    // Hide card, show results
    $("bonus-card").style.display = "none";
    var resultDiv = $("bonus-result");
    resultDiv.style.display = "";

    // Title
    var pct = Math.round((bonusDrill.correct / total) * 100);
    var title;
    if (pct === 100) { title = "\uD83C\uDFC6 PERFECT! All " + total + " correct!"; SFX.victory(); }
    else if (pct >= 90) { title = "\u2B50 Amazing! " + bonusDrill.correct + "/" + total + "!"; SFX.perfect(); }
    else if (pct >= 70) { title = "\uD83D\uDCAA Great job! " + bonusDrill.correct + "/" + total + "!"; SFX.correct(); }
    else { title = "\uD83D\uDC4D Keep practicing! " + bonusDrill.correct + "/" + total; }
    $("bonus-result-title").textContent = title;

    // Stats — show current run + personal best (best streak is the record)
    var statsHtml =
      "\u23F1\uFE0F Time: <strong>" + formatTime(elapsed) + "</strong> &nbsp; " +
      "\u2705 Correct: <strong>" + bonusDrill.correct + "</strong> &nbsp; " +
      "\u274C Wrong: <strong>" + bonusDrill.wrong + "</strong><br>" +
      "\uD83D\uDD25 Best streak this run: <strong>" + bonusDrill.bestStreak + "</strong>" +
      (bonusDrill.hintsUsed > 0 ? " &nbsp; \uD83D\uDCA1 Hints: <strong>" + bonusDrill.hintsUsed + "</strong>" : "");
    if (isNewBest) {
      statsHtml += "<br><span class=\"bonus-new-best\">\uD83C\uDFC6 New Best Streak Record!</span>";
    } else if (prev && prev.bestStreak) {
      statsHtml += "<br>\uD83C\uDFC6 Your record streak: <strong>" + prev.bestStreak + "</strong>";
    }
    statsHtml += (xpReward > 0 ? "<br>+<strong>" + xpReward + " XP</strong>" : "") +
      (coinReward > 0 ? " &nbsp; +<strong>" + coinReward + " coins</strong>" : "");
    $("bonus-result-stats").innerHTML = statsHtml;

    // Build 9x9 grid
    var cfg = bonusDrill.config;
    var table = $("bonus-grid");
    table.innerHTML = "";
    var rowStart = cfg.gridRowStart || 1;
    var rowEnd = cfg.gridRowEnd || 9;

    // Header row
    var hrow = document.createElement("tr");
    var corner = document.createElement("th");
    corner.textContent = cfg.gridCorner;
    corner.className = "bonus-grid-corner";
    hrow.appendChild(corner);
    for (var c = 1; c <= 9; c++) {
      var th = document.createElement("th");
      th.textContent = c;
      hrow.appendChild(th);
    }
    table.appendChild(hrow);

    // Data rows
    for (var r = rowStart; r <= rowEnd; r++) {
      var tr = document.createElement("tr");
      var rh = document.createElement("th");
      rh.textContent = r;
      tr.appendChild(rh);
      for (var cc = 1; cc <= 9; cc++) {
        var td = document.createElement("td");
        var key = (cfg.gridRowStart ? (r - cc) + cc : r) + "," + cc;
        // For subtraction: key is "(sum),(subtrahend)" = "r,cc" but pair.a=r, pair.b=cc
        // For division: key is "(product),(divisor)" — pair.a = quotient*divisor, pair.b=divisor
        // Recalculate key based on drill type to match results
        if (wId === 2) {
          // Subtraction: pair.a = r (the sum), pair.b = cc (subtrahend)
          key = r + "," + cc;
        } else if (wId === 4) {
          // Division: pair.a = quotient*divisor = r*cc, pair.b = cc
          key = (r * cc) + "," + cc;
        } else {
          // Addition & Multiplication: pair.a = r, pair.b = cc
          key = r + "," + cc;
        }
        td.textContent = cfg.gridCell(r, cc);
        if (bonusDrill.results[key] === true) {
          td.className = "bonus-cell-correct";
        } else if (bonusDrill.results[key] === false) {
          td.className = "bonus-cell-wrong";
        } else {
          td.className = "bonus-cell-skipped";
        }
        tr.appendChild(td);
      }
      table.appendChild(tr);
    }

    // Button handlers — retry goes back to count picker
    $("btn-bonus-retry").onclick = function () { SFX.click(); startBonusDrill(wId); };
    $("btn-bonus-back").onclick = function () {
      SFX.click();
      showScreen("screen-island");
      renderIslandView(session.currentWorld);
      updateHUD();
    };
  }

  function initBonusDrill() {
    // Dial pad buttons
    var dialBtns = $$(".btn-dial");
    for (var i = 0; i < dialBtns.length; i++) {
      dialBtns[i].onclick = (function (btn) {
        return function () {
          var action = btn.getAttribute("data-dial");
          var inp = $("bonus-answer-input");
          if (action === "go") {
            submitBonusAnswer();
          } else if (action === "back") {
            inp.value = inp.value.slice(0, -1);
            updateBonusDisplay();
            SFX.click();
          } else {
            // Limit to 3 digits (max answer is 81 for mult, 18 for add/sub)
            if (inp.value.length < 3) {
              inp.value += action;
              updateBonusDisplay();
              SFX.click();
            }
          }
        };
      })(dialBtns[i]);
    }
    $("btn-bonus-hint").onclick = function () { SFX.click(); bonusDrillHint(); };

    // Build lower-triangle 9x9 times table cheat sheet
    var cheatTable = $("cheat-grid");
    cheatTable.innerHTML = "";
    // Header row: x | 1 2 3 ... 9
    var hRow = document.createElement("tr");
    var corner = document.createElement("th");
    corner.textContent = "\u00D7";
    corner.className = "cheat-corner";
    hRow.appendChild(corner);
    for (var c = 1; c <= 9; c++) {
      var th = document.createElement("th");
      th.textContent = c;
      hRow.appendChild(th);
    }
    cheatTable.appendChild(hRow);
    // Data rows: lower triangle (row >= col)
    for (var r = 1; r <= 9; r++) {
      var tr = document.createElement("tr");
      var rh = document.createElement("th");
      rh.textContent = r;
      tr.appendChild(rh);
      for (var cc = 1; cc <= 9; cc++) {
        var td = document.createElement("td");
        if (cc <= r) {
          td.textContent = r * cc;
        } else {
          td.className = "cheat-empty";
        }
        tr.appendChild(td);
      }
      cheatTable.appendChild(tr);
    }

    // Toggle cheat sheet
    $("btn-cheat-toggle").onclick = function () {
      SFX.click();
      var sheet = $("bonus-cheat-sheet");
      if (sheet.style.display === "none") {
        sheet.style.display = "";
      } else {
        sheet.style.display = "none";
      }
    };

    // Keep keyboard support as fallback
    document.addEventListener("keydown", function (e) {
      if (session.currentScreen !== "screen-bonus-drill") return;
      if ($("bonus-pick").style.display !== "none") return;
      if ($("bonus-card").style.display === "none") return;
      var inp = $("bonus-answer-input");
      if (e.key === "Enter") { e.preventDefault(); submitBonusAnswer(); }
      else if (e.key === "Backspace") { inp.value = inp.value.slice(0, -1); updateBonusDisplay(); }
      else if (e.key >= "0" && e.key <= "9" && inp.value.length < 3) { inp.value += e.key; updateBonusDisplay(); }
    });
    $("btn-exit-bonus").onclick = function () {
      if (bonusDrill.timerHandle) { clearInterval(bonusDrill.timerHandle); bonusDrill.timerHandle = null; }
      SFX.click();
      showScreen("screen-island");
      renderIslandView(session.currentWorld);
      updateHUD();
    };
  }

  // ══════════════ NAVIGATION ══════════════

  function initNavigation() {
    $("btn-back-to-map").onclick = function () {
      showScreen("screen-world-map"); renderWorldMap(); updateHUD();
    };
    $("btn-inventory").onclick = function () {
      showScreen("screen-progress"); renderProgressScreen();
    };
    $("btn-back-from-progress").onclick = function () {
      showScreen("screen-world-map"); renderWorldMap(); updateHUD();
    };
    $("btn-exit-shrine").onclick = function () {
      stopTimer(); clearEncourageMsg();
      showScreen("screen-island"); renderIslandView(session.currentWorld); updateHUD();
    };
    var muteBtn = $("btn-mute");
    function updateMuteBtn() {
      if (!muteBtn) return;
      muteBtn.textContent = state.soundMuted ? "\uD83D\uDD07" : "\uD83D\uDD0A";
    }
    updateMuteBtn();
    if (muteBtn) {
      muteBtn.onclick = function () {
        state.soundMuted = !state.soundMuted;
        SFX.setMuted(state.soundMuted);
        updateMuteBtn();
        saveGame();
      };
    }
  }

  // ══════════════ INIT ══════════════

  function init() {
    initTitleScreen();
    initNavigation();
    initProgressTabs();
    initShopTabs();
    initBonusDrill();
    showScreen("screen-title");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
