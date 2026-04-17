// ===================================================
// GTO Range Data: 8-max MTT, 100bb, UTG vs Button
// Image 1 = Button (AA EV: 14.13)
// Image 2 = UTG    (AA EV: 12.37)
// Status: 'open' | 'fold' | 'mixed'
// ===================================================

const HANDS = [
  // [hand_name, utg_status, utg_ev, bu_status, bu_ev, combos]
  // UTG (AA=12.37) is now perfectly mapped as the foundation (Red),
  // Button (AA=14.13) expands it.

  // Row 1: Aces suited
  ["AA",  "open", 12.37,  "open", 14.13,  6],
  ["AKs", "open",  2.17,  "open",  5.24,  4],
  ["AQs", "open",  1.08,  "open",  3.70,  4],
  ["AJs", "open",  0.66,  "open",  2.74,  4],
  ["ATs", "open",  0.52,  "open",  2.23,  4],
  ["A9s", "open",  0.24,  "open",  1.56,  4],
  ["A8s", "open",  0.18,  "open",  1.32,  4],
  ["A7s", "open",  0.13,  "open",  1.13,  4],
  ["A6s", "open",  0.09,  "open",  1.01,  4],
  ["A5s", "open",  0.21,  "open",  1.20,  4],
  ["A4s", "open",  0.11,  "open",  1.05,  4],
  ["A3s", "open",  0.05,  "open",  0.94,  4],
  ["A2s", "open",  0.00,  "open",  0.80,  4],

  // Row 2: Kings suited
  ["AKo", "open",  1.07,  "open",  4.17, 12],
  ["KK",  "open",  6.53,  "open", 10.53,  6],
  ["KQs", "open",  0.53,  "open",  2.49,  4],
  ["KJs", "open",  0.37,  "open",  1.96,  4],
  ["KTs", "open",  0.31,  "open",  1.74,  4],
  ["K9s", "open",  0.09,  "open",  1.08,  4],
  ["K8s", "mixed", 0.01,  "open",  0.75,  4],
  ["K7s", "fold",  0.00,  "open",  0.64,  4],
  ["K6s", "fold",  0.00,  "open",  0.54,  4],
  ["K5s", "fold",  0.00,  "open",  0.47,  4],
  ["K4s", "fold",  0.00,  "open",  0.39,  4],
  ["K3s", "fold",  0.00,  "open",  0.33,  4],
  ["K2s", "fold",  0.00,  "open",  0.28,  4],

  // Row 3: Queens suited
  ["AQo", "open",  0.16,  "open",  2.43, 12],
  ["KQo", "mixed", 0.04,  "open",  1.42, 12],
  ["QQ",  "open",  3.17,  "open",  7.72,  6],
  ["QJs", "open",  0.29,  "open",  1.75,  4],
  ["QTs", "open",  0.25,  "open",  1.60,  4],
  ["Q9s", "mixed", 0.01,  "open",  0.97,  4],
  ["Q8s", "fold",  0.00,  "open",  0.56,  4],
  ["Q7s", "fold",  0.00,  "open",  0.37,  4],
  ["Q6s", "fold",  0.00,  "open",  0.34,  4],
  ["Q5s", "fold",  0.00,  "open",  0.32,  4],
  ["Q4s", "fold",  0.00,  "open",  0.25,  4],
  ["Q3s", "fold",  0.00,  "open",  0.19,  4],
  ["Q2s", "fold",  0.00,  "open",  0.14,  4],

  // Row 4: Jacks suited
  ["AJo", "mixed", 0.02,  "open",  1.50, 12],
  ["KJo", "fold",  0.00,  "open",  0.85, 12],
  ["QJo", "fold",  0.00,  "open",  0.72, 12],
  ["JJ",  "open",  1.72,  "open",  5.48,  6],
  ["JTs", "open",  0.33,  "open",  1.57,  4],
  ["J9s", "open",  0.05,  "open",  0.93,  4],
  ["J8s", "fold",  0.00,  "open",  0.54,  4],
  ["J7s", "fold",  0.00,  "open",  0.33,  4],
  ["J6s", "fold",  0.00,  "open",  0.23,  4],
  ["J5s", "fold",  0.00,  "open",  0.20,  4],
  ["J4s", "fold",  0.00,  "open",  0.14,  4],
  ["J3s", "fold",  0.00,  "open",  0.08,  4],
  ["J2s", "fold",  0.00,  "open",  0.04,  4],

  // Row 5: Tens suited
  ["ATo", "mixed", 0.00,  "open",  1.00, 12],
  ["KTo", "fold",  0.00,  "open",  0.62, 12],
  ["QTo", "fold",  0.00,  "open",  0.56, 12],
  ["JTo", "fold",  0.00,  "open",  0.54, 12],
  ["TT",  "open",  1.08,  "open",  3.92,  6],
  ["T9s", "open",  0.11,  "open",  1.09,  4],
  ["T8s", "fold",  0.00,  "open",  0.69,  4],
  ["T7s", "fold",  0.00,  "open",  0.35,  4],
  ["T6s", "fold",  0.00,  "open",  0.21,  4],
  ["T5s", "fold",  0.00,  "open",  0.12,  4],
  ["T4s", "fold",  0.00,  "open",  0.07,  4],
  ["T3s", "fold",  0.00,  "open",  0.01,  4],
  ["T2s", "fold",  0.00,  "open",  0.00,  4],

  // Row 6: Nines suited
  ["A9o", "fold",  0.00,  "open",  0.53, 12],
  ["K9o", "fold",  0.00,  "open",  0.32, 12],
  ["Q9o", "fold",  0.00,  "open",  0.28, 12],
  ["J9o", "fold",  0.00,  "open",  0.27, 12],
  ["T9o", "fold",  0.00,  "open",  0.28, 12],
  ["99",  "open",  0.66,  "open",  2.74,  6],
  ["98s", "mixed", 0.00,  "open",  0.68,  4],
  ["97s", "fold",  0.00,  "open",  0.44,  4],
  ["96s", "fold",  0.00,  "open",  0.20,  4],
  ["95s", "fold",  0.00,  "open",  0.08,  4],
  ["94s", "fold",  0.00,  "fold",  0.00,  4],
  ["93s", "fold",  0.00,  "fold",  0.00,  4],
  ["92s", "fold",  0.00,  "fold",  0.00,  4],

  // Row 7: Eights suited
  ["A8o", "fold",  0.00,  "open",  0.41, 12],
  ["K8o", "fold",  0.00,  "open",  0.16, 12],
  ["Q8o", "fold",  0.00,  "open",  0.10, 12],
  ["J8o", "fold",  0.00,  "open",  0.08, 12],
  ["T8o", "fold",  0.00,  "open",  0.11, 12],
  ["98o", "fold",  0.00,  "open",  0.10, 12],
  ["88",  "open",  0.47,  "open",  2.05,  6],
  ["87s", "fold",  0.00,  "open",  0.48,  4],
  ["86s", "fold",  0.00,  "open",  0.28,  4],
  ["85s", "fold",  0.00,  "open",  0.12,  4],
  ["84s", "fold",  0.00,  "fold",  0.00,  4],
  ["83s", "fold",  0.00,  "fold",  0.00,  4],
  ["82s", "fold",  0.00,  "fold",  0.00,  4],

  // Row 8: Sevens suited
  ["A7o", "fold",  0.00,  "open",  0.31, 12],
  ["K7o", "fold",  0.00,  "open",  0.10, 12],
  ["Q7o", "fold",  0.00,  "mixed", 0.00, 12],
  ["J7o", "fold",  0.00,  "fold",  0.00, 12],
  ["T7o", "fold",  0.00,  "mixed", 0.00, 12],
  ["97o", "fold",  0.00,  "fold",  0.00, 12],
  ["87o", "fold",  0.00,  "fold",  0.00, 12],
  ["77",  "open",  0.37,  "open",  1.69,  6],
  ["76s", "fold",  0.00,  "open",  0.46,  4],
  ["75s", "fold",  0.00,  "open",  0.22,  4],
  ["74s", "fold",  0.00,  "open",  0.06,  4],
  ["73s", "fold",  0.00,  "fold",  0.00,  4],
  ["72s", "fold",  0.00,  "fold",  0.00,  4],

  // Row 9: Sixes suited
  ["A6o", "fold",  0.00,  "open",  0.24, 12],
  ["K6o", "fold",  0.00,  "open",  0.05, 12],
  ["Q6o", "fold",  0.00,  "fold",  0.00, 12],
  ["J6o", "fold",  0.00,  "fold",  0.00, 12],
  ["T6o", "fold",  0.00,  "fold",  0.00, 12],
  ["96o", "fold",  0.00,  "fold",  0.00, 12],
  ["86o", "fold",  0.00,  "fold",  0.00, 12],
  ["76o", "fold",  0.00,  "fold",  0.00, 12],
  ["66",  "open",  0.26,  "open",  1.38,  6],
  ["65s", "mixed", 0.00,  "open",  0.39,  4],
  ["64s", "fold",  0.00,  "open",  0.13,  4],
  ["63s", "fold",  0.00,  "fold",  0.00,  4],
  ["62s", "fold",  0.00,  "fold",  0.00,  4],

  // Row 10: Fives suited
  ["A5o", "fold",  0.00,  "open",  0.29, 12],
  ["K5o", "fold",  0.00,  "open",  0.02, 12],
  ["Q5o", "fold",  0.00,  "fold",  0.00, 12],
  ["J5o", "fold",  0.00,  "fold",  0.00, 12],
  ["T5o", "fold",  0.00,  "fold",  0.00, 12],
  ["95o", "fold",  0.00,  "fold",  0.00, 12],
  ["85o", "fold",  0.00,  "fold",  0.00, 12],
  ["75o", "fold",  0.00,  "fold",  0.00, 12],
  ["65o", "fold",  0.00,  "fold",  0.00, 12],
  ["55",  "open",  0.15,  "open",  1.09,  6],
  ["54s", "fold",  0.00,  "open",  0.34,  4],
  ["53s", "fold",  0.00,  "open",  0.09,  4],
  ["52s", "fold",  0.00,  "fold",  0.00,  4],

  // Row 11: Fours suited
  ["A4o", "fold",  0.00,  "open",  0.19, 12],
  ["K4o", "fold",  0.00,  "fold",  0.00, 12],
  ["Q4o", "fold",  0.00,  "fold",  0.00, 12],
  ["J4o", "fold",  0.00,  "fold",  0.00, 12],
  ["T4o", "fold",  0.00,  "fold",  0.00, 12],
  ["94o", "fold",  0.00,  "fold",  0.00, 12],
  ["84o", "fold",  0.00,  "fold",  0.00, 12],
  ["74o", "fold",  0.00,  "fold",  0.00, 12],
  ["64o", "fold",  0.00,  "fold",  0.00, 12],
  ["54o", "fold",  0.00,  "fold",  0.00, 12],
  ["44",  "open",  0.04,  "open",  0.77,  6],
  ["43s", "fold",  0.00,  "mixed", 0.02,  4],
  ["42s", "fold",  0.00,  "fold",  0.00,  4],

  // Row 12: Threes suited
  ["A3o", "fold",  0.00,  "open",  0.12, 12],
  ["K3o", "fold",  0.00,  "fold",  0.00, 12],
  ["Q3o", "fold",  0.00,  "fold",  0.00, 12],
  ["J3o", "fold",  0.00,  "fold",  0.00, 12],
  ["T3o", "fold",  0.00,  "fold",  0.00, 12],
  ["93o", "fold",  0.00,  "fold",  0.00, 12],
  ["83o", "fold",  0.00,  "fold",  0.00, 12],
  ["73o", "fold",  0.00,  "fold",  0.00, 12],
  ["63o", "fold",  0.00,  "fold",  0.00, 12],
  ["53o", "fold",  0.00,  "fold",  0.00, 12],
  ["43o", "fold",  0.00,  "fold",  0.00, 12],
  ["33",  "mixed", 0.00,  "open",  0.53,  6],
  ["32s", "fold",  0.00,  "fold",  0.00,  4],

  // Row 13: Twos suited
  ["A2o", "fold",  0.00,  "open",  0.04, 12],
  ["K2o", "fold",  0.00,  "fold",  0.00, 12],
  ["Q2o", "fold",  0.00,  "fold",  0.00, 12],
  ["J2o", "fold",  0.00,  "fold",  0.00, 12],
  ["T2o", "fold",  0.00,  "fold",  0.00, 12],
  ["92o", "fold",  0.00,  "fold",  0.00, 12],
  ["82o", "fold",  0.00,  "fold",  0.00, 12],
  ["72o", "fold",  0.00,  "fold",  0.00, 12],
  ["62o", "fold",  0.00,  "fold",  0.00, 12],
  ["52o", "fold",  0.00,  "fold",  0.00, 12],
  ["42o", "fold",  0.00,  "fold",  0.00, 12],
  ["32o", "fold",  0.00,  "fold",  0.00, 12],
  ["22",  "mixed", 0.00,  "open",  0.34,  6],
];

// Grid layout: 13x13 matrix
const GRID_ROWS = [
  ["AA","AKs","AQs","AJs","ATs","A9s","A8s","A7s","A6s","A5s","A4s","A3s","A2s"],
  ["AKo","KK","KQs","KJs","KTs","K9s","K8s","K7s","K6s","K5s","K4s","K3s","K2s"],
  ["AQo","KQo","QQ","QJs","QTs","Q9s","Q8s","Q7s","Q6s","Q5s","Q4s","Q3s","Q2s"],
  ["AJo","KJo","QJo","JJ","JTs","J9s","J8s","J7s","J6s","J5s","J4s","J3s","J2s"],
  ["ATo","KTo","QTo","JTo","TT","T9s","T8s","T7s","T6s","T5s","T4s","T3s","T2s"],
  ["A9o","K9o","Q9o","J9o","T9o","99","98s","97s","96s","95s","94s","93s","92s"],
  ["A8o","K8o","Q8o","J8o","T8o","98o","88","87s","86s","85s","84s","83s","82s"],
  ["A7o","K7o","Q7o","J7o","T7o","97o","87o","77","76s","75s","74s","73s","72s"],
  ["A6o","K6o","Q6o","J6o","T6o","96o","86o","76o","66","65s","64s","63s","62s"],
  ["A5o","K5o","Q5o","J5o","T5o","95o","85o","75o","65o","55","54s","53s","52s"],
  ["A4o","K4o","Q4o","J4o","T4o","94o","84o","74o","64o","54o","44","43s","42s"],
  ["A3o","K3o","Q3o","J3o","T3o","93o","83o","73o","63o","53o","43o","33","32s"],
  ["A2o","K2o","Q2o","J2o","T2o","92o","82o","72o","62o","52o","42o","32o","22"],
];

// Build lookup map
const HAND_MAP = {};
HANDS.forEach(h => {
  HAND_MAP[h[0]] = {
    name:       h[0],
    utg_status: h[1],
    utg_ev:     h[2],
    bu_status:  h[3],
    bu_ev:      h[4],
    combos:     h[5]
  };
});
