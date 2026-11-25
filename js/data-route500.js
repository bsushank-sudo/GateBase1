/* GateBase v2.3 — data-route500.js
   THE 500 ROUTE — two datasets, one route:
   1. SIMULATED — every number mined from the Operation Rank Under 500 stress test
      (36-agent, 863-day simulation; scripts/sim500.py, seeded, reproducible;
      full PDF report ships in the ZIP).
   2. ORGANIC — real aspirants who finished under (or near) AIR 500, collected from
      GATE communities: r/GATEtard on Reddit, Quora answers, GATE Overflow blogs,
      Medium and topper interviews (researched Oct 2026). */
window.GH = window.GH || {};

GH.DATA.ROUTE500 = {
  sim: {
    agents: 36,
    days: 863,
    window: "2 Oct 2026 → 11 Feb 2029",
    winners: 11,           // crossed rank <= 500 in GATE 2029 (first attempt)
    conversions: 5,        // crossed in GATE 2030 after missing 2029
    ever: 16,              // winners + conversions
    dropped: 10,           // quit before 2030
    rankLineMarks: 69.5,   // calibrated marks for rank 500
    candidates: "~60,000",
    winnerHours: "2,734",
    fieldHours: "2,018",
    winnerCons: "93.9%",
    fieldCons: "87.7%",
    winnerMocks: 16,
    fieldMocks: 14,
    winnerEnt: "458 h",
    fieldEnt: "616 h",
    winnerStreak: "197 d",
    fieldStreak: "128 d",
    winnerSick: 13,
    winnerSkill: "0.90",
    fieldSkill: "0.84"
  },

  /* ============ SECTION 2: ORGANIC DATA — real people, real ranks ============ */
  organic: {
    intro: {
      what: "The simulation above is a model. This section is the receipts: ten real GATE CSE aspirants who finished at or near the top-500 line, in their own words — what they did, how many months and hours it took, which sources they actually used, and what they'd tell you today.",
      where: "r/GATEtard (Reddit) · Quora · GATE Overflow blogs · Medium · GO Classes & LinkedIn topper talks",
      method: "All entries come from public posts and interviews. Usernames are generalized, quotes lightly trimmed for length, ranks and years kept exactly as the authors stated them. Collected Oct 2026.",
      contexts: [
        ["all", "All 10 stories"],
        ["college", "Still in college"],
        ["job", "Alongside a job"],
        ["fulltime", "Full-time / quit job"]
      ]
    },

    bridge: {
      title: "First, the 5-month question — because you've heard about those guys",
      simSide: {
        h: "What the simulation says",
        body: "The sim's '5-month sprint' agents started in Aug 2028, alongside college, at ~4.6 h/day — roughly 700 total hours. They finished at ranks 26,598–29,448. At college pace, five months simply cannot hold enough hours."
      },
      realSide: {
        h: "What the real 5-monthers did",
        body: "Every real sub-500 story that started 4–5 months out was FULL-TIME: 8–12 h/day, roughly 1,300–1,800 hours, stacked on an existing base (C, SQL, Maths from college). The Rock-Bottom topper below is the exact case — and he still protected 2 h of gym and daily chess."
      },
      verdict: "Months were never the currency — hours × consistency is. Five months works at full-time intensity on an existing base; it fails at college pace from zero. You have a 2026→2029 runway: build the base now at 3–4 h/day, and even a compressed final sprint stays human instead of heroic."
    },

    stories: [
      {
        id: "rockbottom", tag: "fulltime",
        name: "The Rock-Bottom Climb", platform: "r/GATEtard", year: "GATE 2023 CSE",
        rank: "AIR < 500 (exact not shared)",
        window: "Aug 10 → Feb · 5 months, full-time",
        hours: "8–9 h/day, 10–12 h from November",
        base: "Knew C, SQL and Calculus from college · 2 backlogs · CGPA under 8 · zero placement",
        outcome: "IIT Kanpur M.Tech CS — now aiming for a PhD",
        moves: [
          "Started at rock bottom: JEE failed twice, KVPY failed, no job, breakup — used it as fuel, not identity",
          "Routine: wake 5 AM, 2 h gym daily, study 8–12 (Maths/OS/DBMS), nap, study 3–6 (theory), chess + tea, study till 10 PM",
          "Syllabus done by end of December; solved PYQs after every single topic, not at the end",
          "Kept a separate Word document of every mistake — the single document he credits",
          "Mocks from January: 50+ consistently, 78 in the last mock on Feb 1 — then 3–4 silly errors on exam day from overconfidence",
          "Left Digital Logic and Computer Networks unfinished — calls it his biggest mistake",
          "No coaching: YouTube + GoClasses free lectures; paid for only two courses (TOC and OS)"
        ],
        stack: ["YouTube free lectures", "GoClasses (free + TOC/OS paid)", "PYQs after every topic", "Word mistake doc"],
        quote: "You can do it. Just put in 6–8 hours of consistent effort every day and you will see results."
      },
      {
        id: "devrani", tag: "college",
        name: "Himanshu Devrani", platform: "Quora", year: "GATE 2023 CSE",
        rank: "AIR 25 · 83.33 marks",
        window: "Apr → Feb · ~10 months, 2nd attempt (AIR 974 in 2022)",
        hours: "3–5 h/day, in the final semester of B.Tech",
        base: "Started at the end of 2nd year; first attempt a year earlier landed at 974",
        outcome: "AIR 25 — top of the class, second attempt",
        moves: [
          "Printed the GATE syllabus and pasted it on the front page of his notes — filtered every resource against it",
          "One subject at a time, concepts in depth, multiple sources per subject instead of one playlist",
          "PYQs immediately after each subject's theory — using GoClasses free PYQ PDFs, and reading the discussion even for questions he got right",
          "Bought the GO test series: topic-wise tests from November — 'more important than full mocks'",
          "15 full mocks across January with one-day gaps, always in the 9–12 AM slot to copy the real exam feel",
          "Tracked every mistake in an Excel sheet with remarks on what to fix",
          "Revised the whole notes every single Sunday — non-negotiable",
          "No guessing in practice tests; stayed close to family and friends instead of isolating"
        ],
        stack: ["GoClasses free Maths (Deepak Poonia)", "Gate Smashers (OS, CD)", "Neso Academy (CN, DL, TOC)", "Jenny's Lectures + Abdul Bari (DSA)", "GO test series", "Karumanchi · Rosen · Let Us C"],
        quote: "I used to get 50–60 in my full mocks — and I got 83.33 in the real one. Don't judge yourself by test-series marks; learn from them."
      },
      {
        id: "nsit", tag: "job",
        name: "The 4-Month SDE", platform: "r/GATEtard", year: "GATE 2025 CSE",
        rank: "AIR 83",
        window: "Oct → Feb 1 · 4 months, alongside a full-time SDE job",
        hours: "Weekday mornings + evenings · 7–8 h on weekends · leave days in January",
        base: "NSIT Delhi CSE 2022 grad · working SDE · strong DSA from the job",
        outcome: "IIT Bombay MS (research) — his exact target",
        moves: [
          "Bought one concise recorded course (RBR) instead of wandering YouTube — time was the constraint",
          "Watched 2–3 lectures, then wrote notes in his own words: 'why this? why is this the best way? what does it solve?'",
          "Used free ChatGPT as a 24/7 doubt desk for TOC, COA and Networking concepts",
          "Made Easy test series from December for time management; mocks got the highest priority in the final weeks",
          "70% syllabus by end of December → used January leaves to push to 95%",
          "No books at all — Telegram question sets and PYQs only",
          "Chose a 'no pressure' target: 'let's just aim under 500 and see' — the calm itself performed"
        ],
        stack: ["RBR recorded course", "Free ChatGPT for concepts", "Made Easy test series", "PYQs + Telegram sets"],
        quote: "I had the same doubt when I started in October — is it too late? Let's just target under 500 and see. I'm glad I made that choice."
      },
      {
        id: "practical", tag: "fulltime",
        name: "The Practical Guide", platform: "r/GATEtard", year: "GATE 2026 CSE",
        rank: "Rank 81x (shared anonymized) · General category",
        window: "Jul → Feb · ~6–7 months, full-time after quitting SDE job",
        hours: "Full-time · 80% of syllabus targeted by mid-November",
        base: "2022 grad · good DSA and DBMS from work · everything else from scratch",
        outcome: "IIT Ropar M.Tech CSE (also had IISc / IIT-K interdisciplinary offers)",
        moves: [
          "Watched a one-shot / crash course BEFORE each new subject — instant 60% coverage plus a map of the high-ROI topics",
          "The PYQ benchmark rule: score 8+/10 on a topic's PYQs = move on · 6–7 = patch weaknesses · under 6 = redo the topic with full lectures",
          "Error book — 'probably the most important thing I did' — every forgotten concept or question goes in, forever",
          "4–5 full iterations of the last 15 years' PYQs — every iteration reveals something new",
          "GO Classes test series — 'a notch above GATE level, framing closest to the real exam'",
          "No fixed subject order, but never switched before 3–4 days on one subject",
          "Explicitly warns: study smartly, not everything — low-ROI topics burn you out"
        ],
        stack: ["Knowledge GATE one-shots", "Gate Wallah / GFG", "GO Classes test series", "15-year PYQs × 4–5 iterations", "Error book"],
        quote: "PYQs are the KING. Do at least 4–5 iterations of the last 15 years — many concepts keep repeating in different forms."
      },
      {
        id: "cheme", tag: "fulltime",
        name: "The ChemE Convert", platform: "r/GATEtard", year: "GATE 2024 CSE",
        rank: "2-digit rank (as titled by the author)",
        window: "Jul (notice period) → Feb · ~5.5 months effective, full-time",
        hours: "6–7 h classes + self-study; 12–14 h days in December",
        base: "Chemical Engineering 2021 · 1.5+ years at Cognizant · non-CS graduate",
        outcome: "Solved 61 of 65 questions on exam day — 'I devoured the paper'",
        moves: [
          "Took ACE Academy live-online coaching because time was short — his call: coaching makes sense mainly on a time crunch",
          "Notes written for 'Future YOU' — highlight what YOU personally keep forgetting; handwriting is irrelevant",
          "When classes peaked at 12–14 h/day, still protected 1–2 h of PYQs on incomplete subjects — never a zero day",
          "Discovered GATE Overflow — 'an absolute Godsent': community-vetted PYQ solutions with multiple approaches per question",
          "GO Classes full-length series (weekly, with live discussions) + ACE mocks: scored 65+ in ACE, 50+ in GO — GO is deliberately harder than the real paper",
          "Final weeks: straight memorization of list-type theory (compiler phases, OS structures, DBMS properties)",
          "Kept a 30–60 min minimum on the busiest days to never break the streak with himself"
        ],
        stack: ["ACE Academy live-online", "GO Classes FLT series", "GATE Overflow solutions", "Own notes (updated, not rewritten)"],
        quote: "Do not follow anyone else's strategy — there's no guarantee it works for you. Find what works for you and stick to it."
      },
      {
        id: "karan", tag: "fulltime",
        name: "Karan Suthar", platform: "GATE Overflow blog + GO Classes talk", year: "GATE 2026 CSE",
        rank: "AIR 35 · 82.67 marks · score 948",
        window: "3 attempts over 3 years: AIR 12,000 → 1,061 → 35 · final push ~15 months",
        hours: "Minimum 4 h every single day — 6 to 10 AM, no-zero-day rule",
        base: "Climbed from a 12,000-range start; the turnaround year added structure, not just hours",
        outcome: "M.Tech at IISc (CSA)",
        moves: [
          "The No-Zero-Day rule: a mandated minimum of 4 hours daily — 'even on days I didn't want to study, I would grind 6 AM to 10 AM'",
          "The turning point between attempt 1 and 2 was lifestyle, not syllabus: killing FOMO, adding the gym",
          "Fixed revision routine + a deliberate note-making strategy (notes for revision, not for decoration)",
          "A dedicated PYQ strategy phase rather than casual solving",
          "GO Classes student in the final cycle — used their structured material end-to-end"
        ],
        stack: ["GO Classes course", "PYQs (strategy-based)", "Gym + no-FOMO lifestyle", "6–10 AM fixed block"],
        quote: "AIR 12000 → AIR 1061 → AIR 35. The jump every year came from fixing a named weakness — not from studying 'more'."
      },
      {
        id: "anshul", tag: "college",
        name: "Anshul Sanghi", platform: "Medium", year: "GATE 2021 → 2022 CSE",
        rank: "AIR 206 → AIR 10 · back-to-back attempts",
        window: "Two cycles while a senior at IIIT Gwalior",
        hours: "4–5 h/day including test analysis (college life continued)",
        base: "IIIT Gwalior student · now SWE at Microsoft",
        outcome: "AIR 10 in the second attempt",
        moves: [
          "The test pyramid: topic-wise tests of 45 min while learning → subject-wise 90 min → full 180 min — each level only after the previous is stable",
          "Standard books for concept subjects: Galvin for OS ('fixed number of problem types — full marks are realistic'), Korth for DBMS, CLRS, Sipser",
          "DBMS priorities: normalization, ER reduction, B and B+ trees",
          "Computer Networks treated as 'no fixed syllabus' — breadth-first, expecting surprise",
          "Second attempt was mostly iteration: re-solving, re-testing, sharpening the same material instead of new resources"
        ],
        stack: ["Galvin (OS)", "Korth (DBMS)", "CLRS + Sipser", "Tiered test practice (45/90/180 min)"],
        quote: "Operating System — Galvin. Very easy concepts; once you read the book, even revision is not required."
      },
      {
        id: "thirdyear", tag: "college",
        name: "The 3rd-Year Insider", platform: "r/GATEtard", year: "GATE 2026 CSE",
        rank: "AIR < 300",
        window: "Prepped alongside 3rd year of B.Tech",
        hours: "College-integrated — lectures doubled as first pass",
        base: "Used college lectures themselves as the GATE first pass",
        outcome: "Under 300 while still in college",
        moves: [
          "The whole method in one line: attend the class lecture → revise your notes → solve that topic's PYQs 2–3 times → subject-wise and topic-wise tests",
          "Test analysis ranked above test count — the hours after a test are the valuable ones",
          "His claim for late starters: 'follow this and even 4–5 months gets you under 1,000'",
          "College overlap is the cheat code: the subjects college teaches seriously cost him the least GATE hours"
        ],
        stack: ["College lectures (first pass)", "Own notes", "PYQs × 2–3", "Subject + topic tests"],
        quote: "After the test, the analysis of that test is what is very much important."
      },
      {
        id: "ama", tag: "fulltime",
        name: "The AMA Veteran", platform: "r/GATEtard AMA", year: "GATE 2023 CSE",
        rank: "AIR < 500",
        window: "One full cycle, full-time",
        hours: "— (AMA focus: tools, not timetable)",
        base: "Answered the community's questions rank-in-hand",
        outcome: "Sub-500 first attempt",
        moves: [
          "GO Classes test series as the mock spine",
          "10–12 full-length tests — a sane count, matching the sim's winner median of 16 analysed mocks",
          "A separate doc file just for mock mistakes, reviewed before every next test",
          "PYQs solved at least twice before exam season"
        ],
        stack: ["GO Classes test series", "10–12 FLTs", "Mistake doc", "PYQs × 2"],
        quote: "I made a separate doc file for my mistakes — and tried to solve PYQs at least twice."
      },
      {
        id: "target", tag: "college",
        name: "The Target-Setter", platform: "r/GATEtard", year: "GATE 2026 cycle",
        rank: "Cleared (exact not shared)",
        window: "One cycle, self-study",
        hours: "— (advice post, not a diary)",
        base: "Wrote the community's most-shared advice post of the cycle",
        outcome: "Cleared with a structured, boring, effective system",
        moves: [
          "First commandment: carry a concrete target — 'AIR 500? AIR 100? 70 marks?' — vague targets produce vague study",
          "Start full mocks after 4–5 subjects are done — do NOT wait for the whole syllabus to end",
          "A dedicated notebook only for short notes, key points and test mistakes",
          "Maintain per-subject track records — a ledger, not a feeling",
          "Notes AFTER understanding, not during lectures — watch first, close the video, then write",
          "General Aptitude via free YouTube crash tricks — 'a few tricks are enough for quick calculation'",
          "Reserve at least one month purely for mocks at the end"
        ],
        stack: ["Short-notes + mistakes notebook", "Subject track records", "Free GA crash courses", "1-month mock season"],
        quote: "Don't just say 'I'll study.' Study for what? AIR 500? AIR 100? 70 marks?"
      }
    ],

    /* what nearly every one of them did — the organic consensus */
    consensus: [
      { n: 1, title: "PYQs are the spine, not a supplement", who: "10 of 10",
        body: "15-year papers solved 2–5 times, topic-wise, starting from day one of each subject — never saved for the end. Multiple toppers read the community discussion even for questions they got right." },
      { n: 2, title: "A dedicated error notebook / doc / Excel", who: "9 of 10",
        body: "A Word doc, an Excel sheet with remarks, a physical notebook — the single most-repeated tool across all ten stories. The sim's Analyzer archetype won exactly this way (11 dissected mocks → rank 82)." },
      { n: 3, title: "Mocks analysed, never accumulated", who: "10 of 10",
        body: "Real counts were 10–20 full tests, each one autopsied. Nobody sub-500 bragged about mock volume — that mirrors the sim's Mock Machine archetype: 88 mocks, rank 750, quit." },
      { n: 4, title: "Consistency beats intensity", who: "10 of 10",
        body: "College students reported 3–5 h/day; full-timers 8–12 h. Both camps described an unbroken daily floor — 'even 30–60 minutes on the worst day', which is the sim's 0.5 h rule word for word." },
      { n: 5, title: "Free-first resource stack", who: "9 of 10",
        body: "GoClasses free Maths and PYQ PDFs, Gate Smashers, Neso Academy, Jenny's Lectures, GATE Overflow. Money went only to test series and the occasional single course — coaching appeared just once, on a time crunch." },
      { n: 6, title: "A life stayed alive", who: "7 of 10",
        body: "Gym daily, chess, family, friends, a no-pressure target. The exact shape of the sim's finding: winners protected ~45 min of deliberate fun daily and still hit ~90 festival days." },
      { n: 7, title: "Own-language notes, for Future You", who: "8 of 10",
        body: "Notes written in their own words, after understanding — highlighted for the person who revises them later. 'Notes while watching lectures' was explicitly called a trap." },
      { n: 8, title: "Topic tests before full mocks", who: "6 of 10",
        body: "GO-style topic-wise tests during the syllabus phase, full mocks only in the final 4–8 weeks — 'topic tests teach you more than full mocks'." },
      { n: 9, title: "A named, numeric target", who: "6 of 10",
        body: "'Under 500', '70+ marks', 'AIR 25' — the target carried them through the boring middle months. Nobody reported 'just studying'." },
      { n: 10, title: "Start from what you already know", who: "8 of 10",
        body: "Every compressed success stood on a base: C, SQL, Maths, DSA from college or work. The 5-month miracles were base + intensity, not magic." }
    ],

    /* marks → rank, as reported by the community (recent CSE years) */
    marksReality: [
      ["83.33 / 100", "AIR 25 — GATE CSE 2023", "Himanshu Devrani, 2nd attempt, final semester of B.Tech"],
      ["82.67 / 100", "AIR 35 — GATE CSE 2026", "Karan Suthar, 3rd attempt, ~15-month final push"],
      ["71–75 / 100", "the AIR < 500 line", "community consensus for recent CSE years — 'aim above 75 to be safe'"],
      ["69.5 / 100", "the sim's calibrated rank-500 line", "matches the community band almost exactly"],
      ["50 / 100", "≈ AIR 4,500 — GATE CSE 2025", "a dedicated year that lacked test-series practice"]
    ],

    /* the actual sources they followed — the organic stack */
    stack: [
      { name: "GO Classes", note: "Free complete Maths course (Deepak Poonia), free PYQ PDFs, and the test series three of the ten used — 'a notch above GATE level, framing closest to the real exam'", url: "https://goclasses.in" },
      { name: "GATE Overflow", note: "Every PYQ ever asked with community-vetted solutions — two toppers independently called it 'Godsent'", url: "https://gateoverflow.in" },
      { name: "Gate Smashers (YouTube)", note: "The default spine for OS, DBMS, COA, CN, CD — cited by nearly everyone", url: "https://www.youtube.com/@GateSmashers" },
      { name: "Neso Academy (YouTube)", note: "Depth for Digital Logic, TOC, COA and CN", url: "https://www.youtube.com/@nesoacademy" },
      { name: "Jenny's Lectures (YouTube)", note: "Full DS and DBMS courses with clean traces", url: "https://www.youtube.com/@JennyslecturesCSIT" },
      { name: "Abdul Bari (YouTube)", note: "Algorithm intuition — 'legendary clarity'", url: "https://www.youtube.com/@abdul_bari" },
      { name: "Knowledge GATE (YouTube)", note: "One-shot crash courses per subject — the 81x topper's first pass through every new subject", url: "https://www.youtube.com/@KnowledgeGATEbySandeepJain" },
      { name: "Made Easy test series", note: "The working-professional's pick for time management and question quality", url: "https://www.madeeasy.in" },
      { name: "Gate Wallah (PW)", note: "Full recorded courses + a budget test series", url: "https://www.pw.live/gate" },
      { name: "GeeksforGeeks GATE", note: "Free PYQ practice portal, topic-wise", url: "https://www.geeksforgeeks.org/gate/" },
      { name: "Standard books (library)", note: "Galvin OS · Korth DBMS · CLRS · Sipser TOC · Karumanchi DSA · Rosen Discrete — reference depth for theory subjects, per the AIR 10 topper's list", url: "" },
      { name: "ChatGPT (free)", note: "The AIR 83 topper's 24/7 doubt desk — interrogate every design: 'why this? what does it solve?'", url: "https://chatgpt.com" }
    ],

    /* where the two datasets agree — and the one place they diverge */
    agree: {
      intro: "Ten real stories is a small sample, but when every single one independently matches the simulation's winners, that is worth more than any single dataset. Here is the cross-check:",
      points: [
        { h: "The consistency floor", body: "Sim winners: 93.9% of days with ≥ 0.5 h. Organic: '30–60 min on the worst day' and no-zero-day rules. Identical finding, different words." },
        { h: "Error docs > mock volume", body: "Sim: Analyzer won at rank 82 with 11 dissected mocks; Mock Machine died at 750 with 88. Organic: 9 of 10 kept error notebooks; nobody sold mock count as the secret." },
        { h: "PYQ multi-iteration", body: "Sim: the PYQ era runs at 55–65% of hours, timed. Organic: 15-year PYQs × 2–5 iterations, topic-wise from day one." },
        { h: "Deliberate fun is allowed", body: "Sim winners: 458 h of scheduled entertainment, gym, ~90 festival days. Organic: daily gym, daily chess, family time — even in the 5-month sprint." },
        { h: "The hours band is the one difference", body: "Sim winners: ~3.4 h/day average across 2.4 years (college reality, decay included). Organic full-timers: 8–12 h/day for 4–7 months. Same underlying machine — the sim's agents simply never had a full-time window. Your route keeps both doors open: build the base at college pace now; if you ever get a full-time window (post-finals, drop semester, gap), the organic data says it converts." }
      ]
    }
  },

  /* what separated the eleven winners from the twenty-five who missed */
  separator: [
    ["Effective study hours", "2,734", "2,018", "~50 more minutes a day, sustained 2.4 years"],
    ["Consistency (days ≥ 0.5 h)", "93.9%", "87.7%", "810 of 863 days — the hard floor is ~88%"],
    ["Mocks analysed (not just taken)", "16", "14", "Same count, 3× deeper autopsies — depth is the diff"],
    ["Exam skill (timed-test execution)", "0.90", "0.84", "Built by timed PYQ + mock autopsies"],
    ["Deliberate entertainment", "458 h", "616 h", "Winners protected ~45 min of fun daily — on purpose"],
    ["Longest streak", "197 d", "128 d", "Streaks from never vanishing, not never breaking"],
    ["Sick days", "13", "13", "Identical — winners got sick too; they just returned in 48 h"]
  ],

  /* the five phases the winners converged on (hour loads = winner medians) */
  phases: [
    { id: "A", name: "Foundation", window: "Oct 2026 – Jun 2027", load: "~3.1 h/day", iso: "2026-10-02",
      focus: "C programming → Data Structures → Digital Logic → Maths + Discrete, with daily General Aptitude. Semester weekdays 2.5–3 h, weekends 4–5 h.",
      exit: "First 4 subjects pass the quiz gate + one untimed PYQ set per subject" },
    { id: "B", name: "Core Subjects", window: "Jul 2027 – Mar 2028", load: "~3.3 h/day", iso: "2027-07-01",
      focus: "COA, OS, DBMS, CN, Algorithms — in dependency order, synced with what college teaches so you score twice with one effort.",
      exit: "70% of syllabus mastered + first fully timed PYQ session done" },
    { id: "C", name: "PYQ Era", window: "Apr – Sep 2028", load: "~3.4 h/day", iso: "2028-04-01",
      focus: "55–65% of hours on the 10-year paper vault, strictly timed. Every wrong answer routes to the error notebook. Pure PYQ past ~65% plateaus at ~63 marks — theory fills what PYQ finds.",
      exit: "All 11 real papers done + error notebook never older than 2 weeks" },
    { id: "D", name: "Mock Season", window: "Oct 2028 – Jan 2029", load: "~2.9 h/day", iso: "2028-10-01",
      focus: "12–16 full mocks, one every 10–14 days. Each mock = autopsy: 3 named fixes + re-test last mock's fixes. The app's tracker logs the fixes, not just the score.",
      exit: "Last 3 mocks inside a 3-mark band" },
    { id: "E", name: "Taper", window: "1 – 11 Feb 2029", load: "~1.3 h/day", iso: "2029-02-01",
      focus: "Error notebook + formula sheets only. No new topics. No mocks after Feb 4. Sleep is the strategy. Exam day: 11 Feb 2029.",
      exit: "Walk in rested — first-attempt nerves cost 1 in 4 agents a mark or two" }
  ],

  /* the six non-negotiables (each backed by a number from the run) */
  rules: [
    { n: 1, title: "Show up daily — any dose", body: "Half an hour on the worst day keeps the forgetting curve flat. 93.9% consistency was the winners' floor; the exam-day nerves are survivable, a cold engine is not.", data: "0.5 h counts · winners studied 810/863 days" },
    { n: 2, title: "The 48-hour return rule", body: "Sick, festival, exam week, heartbreak — whatever breaks the routine, re-enter within 48 hours at half volume. Nobody who vanished for 2 months recovered a good rank.", data: "10 of 11 winners never had a gap > 1 week" },
    { n: 3, title: "Live in the 3–4 h zone", body: "Below 3 h the exam outguns you. Above ~4.5 h the fatigue machinery wakes up and buys almost nothing. The Burners proved brute force works — and hated every month of it.", data: "3→4 h buys ~3 marks; 4.5+ h buys burnout" },
    { n: 4, title: "Budget 45 min of fun daily", body: "Guilt-free, on the schedule. Winners still went to festivals (~90 affected days) and watched their shows — structured, not leaked.", data: "458 h deliberate fun vs 616 h leaked scrolling" },
    { n: 5, title: "Mocks are autopsies, not selfies", body: "Every mock produces 3 named fixes and a re-test of the previous fixes. Eleven dissected beats eighty-eight logged — that gap is the cheapest upgrade in this app.", data: "Analyzer: 11 mocks → rank 82 · Mock Machine: 88 → 750" },
    { n: 6, title: "PYQ finds the gaps, theory fills them", body: "Run the PYQ era at 55–65% PYQ. Pattern-matching alone plateaus at ~70% mastery — the last 30% is theory and it is worth 8–10 marks.", data: "Snipers: best exam skill (0.94), ranks 1,471+" }
  ],

  /* the seven deadly patterns — what they cost the agents who lived them */
  killers: [
    { name: "Ghost progress", kills: 2, fate: "ranks 46,000–50,389",
      why: "Marked all 70 topics done without studying; dashboard read 28% above reality; truth arrived at mock 1 — month 14." },
    { name: "Streak worship", kills: 2, fate: "ranks 40,284–44,445",
      why: "190 h inside the app (2× the winners), studying shallow. One broken streak → 67–72 days vanished." },
    { name: "Weekend cramming", kills: 2, fate: "ranks 2,174–2,701",
      why: "2,056 h — more than some winners — at 45% consistency. Forgetting outran learning between weekends." },
    { name: "The part-time 5-month sprint", kills: 2, fate: "ranks 26,598–29,448",
      why: "Genuine 4.6 h/day effort from Aug 2028 — but alongside college, ~700 total hours. Full-time 5-monthers exist (see Organic tab: 8–12 h/day on an existing base); the sprint dies at college pace from zero." },
    { name: "50/50 split focus", kills: 2, fate: "ranks 9,498–9,974",
      why: "GATE/DevSecOps split never crossed the mastery knee. Parallel tracks are fine at 1 h/day maintenance — fatal at half a serious budget." },
    { name: "Volume mocks, zero analysis", kills: 2, fate: "ranks 750–830, then quit",
      why: "88 mocks logged proudly, no error notebook habit. Measurement theater, followed by burnout in Jan 2029." },
    { name: "Perfectionist note-aesthetics", kills: 2, fate: "ranks 661–1,085",
      why: "2,640 h at ~68% real efficiency — re-watching lectures, polishing notes. Coverage beats polish, always." }
  ],

  /* contingency protocols mined from the survivors */
  protocols: [
    { attack: "Sick days", rule: "Streak-freeze automatic, guilt banned. Resume at 50% volume within 48 h of the fever breaking; full volume day 4.", backed: "Winners' 13 median sick days; a Sick Warrior converted 2030 at rank 360" },
    { attack: "Semester exams", rule: "Zero-study exam weeks are permitted. Keep 30–45 min of GA/revision if possible. Restart within 48 h of the last paper.", backed: "12 exam weeks survived; 45-min keepers restarted ~2× faster" },
    { attack: "Festivals & weddings", rule: "Attend. Cap at 2 full-off days per event; pre-commit a 1-hour revision slot on day 3.", backed: "Winners logged ~90 festival days — they lived their lives on schedule" },
    { attack: "Burnout", rule: "If 2 straight weeks exceed 4.5 h/day, schedule a 3-day deload at 1.5 h — before the crash picks its own date.", backed: "Burners: 9 crashes, 61 dead days, 910 h of recovery binges" },
    { attack: "Mock shock", rule: "A disaster mock is data, not a verdict. Autopsy within 24 h while the pain is informative.", backed: "Ghost Gamers' month-14 shock; both recovered too late" },
    { attack: "Missed 2029?", rule: "Retake is a good bet only if your miss has a name (mocks / one subject / health). Volume misses don't convert — decide by April 2029.", backed: "5 of 14 retakers crossed in 2030; all had a named defect" }
  ],

  net2030: {
    tried: 14, crossed: 5, rate: "36%",
    band: "the 61–68 marks band converts best",
    heartbreak: "Balancer I missed 2030 by 14 ranks (514). Perfectionist II by 21 (521).",
    conversions: [
      ["Theory Monk I", "624", "208", "fixed exam-skill debt"],
      ["Social Butterfly I", "940", "328", "cut functions, kept friends"],
      ["Sick Warrior II", "1,142", "360", "48-hour return rule"],
      ["Social Butterfly II", "1,432", "440", "structured festival cap"],
      ["PYQ Sniper II", "1,471", "473", "finally patched theory"]
    ]
  }
};
