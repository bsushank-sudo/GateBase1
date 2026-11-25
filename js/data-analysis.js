/* GateBase v2 — data-analysis.js: 10-year intelligence + AI knowledge base */
window.GH = window.GH || {}; GH.DATA = GH.DATA || {};

GH.DATA.ANALYSIS = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  // Source: ACE Engineering Academy set-averaged analysis of actual GATE CS papers 2016-2025
  weightage: [
    { subject: "Engineering Maths (incl. Discrete)", short: "Maths", marks: [16, 16, 18, 14, 15, 19, 19, 17, 11, 14], avg: 15.9 },
    { subject: "General Aptitude", short: "GA", marks: [15, 15, 15, 15, 15, 15, 15, 15, 15, 15], avg: 15.0 },
    { subject: "Computer Organization", short: "COA", marks: [9, 8, 11, 4, 13, 10, 9, 12, 13, 12], avg: 10.1 },
    { subject: "Computer Networks", short: "CN", marks: [9, 8, 8, 10, 8, 7, 11, 7, 8, 9], avg: 8.5 },
    { subject: "Operating Systems", short: "OS", marks: [9, 6, 8, 10, 10, 7, 9, 7, 6, 7], avg: 7.9 },
    { subject: "Algorithms (DAA)", short: "Algo", marks: [11, 6, 10, 8, 3, 11, 7, 6, 8, 6], avg: 7.6 },
    { subject: "Theory of Computation", short: "TOC", marks: [9, 10, 8, 9, 7, 6, 8, 5, 8, 5], avg: 7.5 },
    { subject: "DBMS", short: "DBMS", marks: [4, 8, 6, 8, 8, 8, 5, 8, 5, 6], avg: 6.6 },
    { subject: "Programming (C)", short: "C", marks: [6, 10, 8, 10, 5, 4, 5, 6, 5, 6], avg: 6.5 },
    { subject: "Compiler Design", short: "CD", marks: [4, 4, 5, 6, 4, 8, 4, 5, 7, 8], avg: 5.5 },
    { subject: "Digital Logic", short: "DL", marks: [4, 5, 6, 6, 4, 5, 5, 4, 5, 4], avg: 4.8 },
    { subject: "Data Structures", short: "DS", marks: [4, 2, 2, 2, 10, 2, 4, 5, 4, 8], avg: 4.3 }
  ],
  tiers: [
    { name: "Tier 1 — The Backbone", subjects: "Aptitude (15) + Maths/Discrete (15.9) + COA (10.1) + CN (8.5) + OS (7.9)", marks: "~57", character: "High certainty and high volume; daily-practice subjects plus the biggest core trio; never allowed to slip", ids: ["ga", "disc", "math", "coa", "cn", "os"] },
    { name: "Tier 2 — Steady Core", subjects: "Programming + DS (10.8) + DAA (7.6) + TOC (7.5) + DBMS (6.6)", marks: "~33", character: "Concept depth plus heavy PYQ volume; where most rank separation actually happens", ids: ["c", "ds", "algo", "toc", "dbms"] },
    { name: "Tier 3 — Cheap Marks", subjects: "Compiler Design (5.5) + Digital Logic (4.8)", marks: "~10", character: "Small syllabi, narrow question pools, studied late and fast; never skipped, never over-invested", ids: ["cd", "dl"] }
  ],
  recurring: [
    { concept: "Recurrences + Master theorem", subject: "Algorithms", frequency: "9-10/10", form: "Solve T(n)=aT(n/b)+f(n); compare growth rates" },
    { concept: "Cache mapping + hit rate", subject: "COA", frequency: "9-10/10", form: "Compute avg access time for given hierarchy and hit ratio" },
    { concept: "Page replacement (FIFO/LRU)", subject: "OS", frequency: "9-10/10", form: "Trace reference string; count faults; spot Belady anomaly" },
    { concept: "CPU scheduling + Gantt", subject: "OS", frequency: "9-10/10", form: "SJF/SRTF/RR table; avg turnaround and waiting time" },
    { concept: "SQL + relational algebra", subject: "DBMS", frequency: "9-10/10", form: "Write/evaluate nested queries, joins, aggregation" },
    { concept: "FDs, keys, BCNF decomposition", subject: "DBMS", frequency: "9-10/10", form: "Find candidate keys; test 2NF/BCNF; lossless checks" },
    { concept: "DFA/NFA + regular expressions", subject: "TOC", frequency: "9-10/10", form: "Design or minimize automata; RE to language equivalence" },
    { concept: "Subnetting + IP addressing", subject: "CN", frequency: "9-10/10", form: "CIDR block math; host counts; longest prefix match" },
    { concept: "TCP congestion control", subject: "CN", frequency: "8-9/10", form: "Slow-start/AIMD window tracing over RTTs" },
    { concept: "Bayes + distributions", subject: "Maths", frequency: "8-9/10", form: "Conditional probability; Poisson/normal/binomial applied" },
    { concept: "Pointer + recursion tracing", subject: "Programming", frequency: "8-9/10", form: "Predict output of tricky C snippets" },
    { concept: "Tree traversals + AVL", subject: "DS", frequency: "8-9/10", form: "Traversal outputs; rotations; BST/heap invariants" },
    { concept: "BFS/DFS, MST, Dijkstra", subject: "Algorithms", frequency: "8-9/10", form: "Trace algorithms on small graphs; order of visits" },
    { concept: "Pipelining speedup + hazards", subject: "COA", frequency: "8-9/10", form: "Cycles saved; hazard identification; forwarding" },
    { concept: "K-map minimization", subject: "Digital Logic", frequency: "8-9/10", form: "Minimize 4-var expressions; detect hazards/glitches" },
    { concept: "Semaphore + classic sync", subject: "OS", frequency: "8-9/10", form: "Producer-consumer/readers-writers signal sequences" },
    { concept: "B+ trees + indexing", subject: "DBMS", frequency: "7-8/10", form: "Insertion splits; order vs height; disk access counts" },
    { concept: "Serializability of schedules", subject: "DBMS", frequency: "7-8/10", form: "Conflict/view-serializable? recoverable? 2PL legality" },
    { concept: "Parsing tables + conflicts", subject: "Compiler", frequency: "7-8/10", form: "LL(1) FIRST/FOLLOW; LR item sets; S-R/R-R conflicts" },
    { concept: "Undecidability classification", subject: "TOC", frequency: "7-8/10", form: "Recursive vs r.e.; halting-problem reductions" },
    { concept: "NP-completeness reasoning", subject: "Algorithms", frequency: "7-8/10", form: "P vs NP; certificate checking; reduction direction" },
    { concept: "Number representation", subject: "Digital Logic", frequency: "7-8/10", form: "2's complement ranges; IEEE-754 value decode" },
    { concept: "Eigenvalues, rank, linear systems", subject: "Maths", frequency: "7-8/10", form: "Solve systems; rank tests; eigenpair verification" },
    { concept: "Graph theory (coloring, planarity)", subject: "Discrete", frequency: "7-8/10", form: "Chromatic number; Euler circuits; isomorphism checks" },
    { concept: "Logic: satisfiability/validity", subject: "Discrete", frequency: "7-8/10", form: "Propositional truth tables; FO quantifier reasoning" },
    { concept: "Sliding window + BDP", subject: "CN", frequency: "7-8/10", form: "Go-Back-N/SR window sizing; utilization math" }
  ],
  cutoffs: [
    { year: "2021", general: "26.1", obc: "23.4", sc: "~17.4 (approx.)" },
    { year: "2022", general: "25.0", obc: "22.5", sc: "~16.7 (approx.)" },
    { year: "2023", general: "32.5", obc: "29.2", sc: "~21.7 (approx.)" },
    { year: "2024", general: "27.6", obc: "24.8", sc: "~18.4 (approx.)" },
    { year: "2025", general: "29.2", obc: "26.2", sc: "19.4 (official)" },
    { year: "2026", general: "30.0", obc: "27.0", sc: "20.0 (official)" }
  ],
  bands: [
    { marks: "85+", air: "Top 10", score: "990+", unlocks: "IISc / any IIT, any specialization" },
    { marks: "80-85", air: "Top 50", score: "950-985", unlocks: "Any IIT CSE M.Tech call" },
    { marks: "75-80", air: "Top 200", score: "900-950", unlocks: "Old-IIT calls comfortable; IIIT-H very strong" },
    { marks: "70-75", air: "200-600", score: "800-900", unlocks: "Old-IIT M.Tech calls; IIIT-H zone; strong PSU shortlist odds" },
    { marks: "60-65", air: "800-2,000", score: "650-750", unlocks: "Newer IITs, NITs, IIITs - funded M.Tech with stipend" },
    { marks: "50-55", air: "2,000-5,000", score: "550-650", unlocks: "Good NITs / IIITs; category lists stretch this further" },
    { marks: "45-50", air: "5,000+", score: "500-600", unlocks: "NIT/IIIT viable, especially via SC category cutoffs" },
    { marks: "~30 / ~20", air: "Qualifying line", score: "300 (score floor)", unlocks: "General ~30, SC/ST/PwD ~20 in 2025-26 - a valid 3-year scorecard" }
  ],
  movers: [
    { id: "maths", name: "Engineering Maths", trend: "rising", verdict: "11 to 19 marks, averaging 15.9 with discrete - the single most under-prepared high-weight area" },
    { id: "coa", name: "Computer Organization", trend: "rising", verdict: "From single digits in 2016-2019 to 12-13 marks in four of the last five years - give it full depth" },
    { id: "toc", name: "Theory of Computation", trend: "easing", verdict: "Drifted down from 9-10 to around 5-8 - but still 7.5 avg; incubate early, revise twice" },
    { id: "daa", name: "Algorithms (DAA)", trend: "volatile", verdict: "3 to 11 marks, the most volatile major subject - extra PYQ volume, never avoidance" },
    { id: "ds", name: "Data Structures", trend: "volatile", verdict: "2 marks some years, 10 in 2020 and 8 in 2025 - the wild card that punishes skipping" },
    { id: "cd", name: "Compiler Design", trend: "rising", verdict: "Quietly risen: 7, 8, 8 in 2023-2025 after years at 4-6 - no longer a 'small' subject" }
  ],
  conclusions: [
    { title: "The 28-mark floor is free money most candidates leave on the table", body: "Aptitude (15) and Maths (13-16) are the most predictable, most practice-responsive sections - and the average candidate scores under 20 total. A daily 20-minute aptitude habit plus a proper Maths cycle is worth 20+ marks by itself." },
    { title: "The COA-OS-CN-DBMS quartet is where ranks are made", body: "Four subjects, ~33 combined marks, heavily concept-based, drawn from a stable question pool - and all four arrive in your college semesters 3-5, so studying them once at GATE depth pays twice (GATE + university exams)." },
    { title: "The abstract trio (TOC, Compiler, Discrete) punishes late cramming, rewards early incubation", body: "Their concepts need months to settle; the schedule starts Discrete in Semester 2 and TOC in Semester 4 precisely so they get two revision cycles before the exam." },
    { title: "Question style has shifted from recall to application", body: "MSQs (since 2021) and growing NAT share mean the exam tests whether you can USE a concept in an unseen mini-scenario - exactly what topic-wise PYQ practice trains, and what passive video-watching fails to train." },
    { title: "Never skip a subject for weightage reasons", body: "The lowest-weight subject of the decade (Data Structures, 2 marks in 2017) delivered 8 in 2025. Weightage sets the order and depth of revision, but the foolproof condition requires 100% syllabus coverage." }
  ],
  competition: { appeared: 170825, qualified: 27518, rate: "16.1%", avgScore: "under 20/100", source: "GATE 2025 Statistical and Performance Report (official)" },
  targets: {
    floor: { label: "Floor Target", marks: "45-50", meaning: "Comfortably qualifying (SC line ~20), with real NIT/IIIT options through the SC list" },
    working: { label: "Working Target", marks: "60-65", meaning: "Newer IITs and strong NITs in range; competitive for IIIT-H style programs that interview on fundamentals" },
    stretch: { label: "Stretch Target", marks: "70+", meaning: "Old-IIT calls and maximum optionality vs the scholarship track (MEXT, GKS, DAAD)" }
  },
  questionTypes: [
    { type: "MCQ", full: "Multiple Choice", marks: "1 or 2", negative: "Yes: -1/3 (1-mark), -2/3 (2-mark)", since: "Always", share: "~39-45 Qs" },
    { type: "MSQ", full: "Multiple Select", marks: "1 or 2", negative: "None (all-or-nothing)", since: "2021", share: "~5-8 Qs" },
    { type: "NAT", full: "Numerical Answer Type", marks: "1 or 2", negative: "None", since: "2016", share: "~12-18 Qs" }
  ],
  paper: { questions: 65, totalMarks: 100, duration: "3 hours", sections: "GA 15 + Engineering Maths ~13-16 + Core CS ~70", pattern: "25 one-mark + 40 two-mark questions; GA is 5x1 + 5x2" }
};

/* ---------- exam dates & attempts ---------- */
GH.DATA.EXAMS = {
  primary: { label: "GATE 2029 · primary attempt", date: "2029-02-04", expected: "Expected early Feb 2029 (likely Feb 3-4 & 10-11 weekends). Official dates arrive with the Aug 2028 brochure." },
  backup: { label: "GATE 2030 · backup attempt", date: "2030-02-03", expected: "Expected early Feb 2030, your 8th semester. Only used if the 2029 score is below your target band." }
};

/* ---------- AI knowledge base (offline) ---------- */
GH.DATA.KB = [
  { id: "kb-attempts", keywords: ["eligible", "eligibility", "attempt", "appear", "when can i", "which gate", "2029", "2030"],
    question: "Which GATEs will I attempt?",
    answer: "Two, by design:\n• **GATE Feb 2029** (6th sem) - your primary attempt. GATE requires you to be in 3rd year or higher at exam time, and Feb 2029 is exactly when you reach it.\n• **GATE Feb 2030** (8th sem) - the structural backup, used only if 2029 lands below your target band.\nNo earlier attempts needed, no later ones required. The plan anchors syllabus completion to 15 Dec 2028 and the mock ladder to January 2029." },
  { id: "kb-validity", keywords: ["validity", "valid", "score card", "scorecard", "3 years"],
    question: "How long is the GATE score valid?",
    answer: "Three years from the year of the exam. A GATE 2029 score remains valid until 2032 - it covers M.Tech admissions (COAP/CCMT rounds), PSU shortlists, and some scholarship pathways. That is why even an under-target 2029 score still has value while you run the 2030 backup." },
  { id: "kb-fee", keywords: ["fee", "cost", "money", "rupees", "expensive", "coaching", "pay", "afford"],
    question: "What does GATE preparation cost?",
    answer: "The entire campaign costs Rs 1,000-2,500:\n• Coaching: Rs 0 (NPTEL + Gate Smashers/Neso + GATE Overflow replace it)\n• Study material: Rs 0 (papers bundled in this app + GATE Overflow + GfG)\n• GATE 2029 exam fee: ~Rs 1,000 (SC category pays half)\n• GATE 2030 backup (optional): ~Rs 1,000\n• Optional NPTEL certificates: Rs 500 each (SC half-price), purely for resume\nThe only mandatory spend is the exam fee. The family-pays-zero rule survives intact." },
  { id: "kb-pattern", keywords: ["pattern", "marks", "questions", "65", "100", "structure", "sections", "paper format"],
    question: "What is the GATE CSE paper pattern?",
    answer: "65 questions, 100 marks, 3 hours, computer-based:\n• General Aptitude: 15 marks (5x1 + 5x2) - fixed every year\n• Engineering Maths: ~13-16 marks (includes discrete math)\n• Core CS: ~70 marks\nQuestion types: MCQ (negative marking -1/3 for 1-mark, -2/3 for 2-mark), MSQ since 2021 (multiple select, no negative), NAT (numerical, no negative). Roughly 25 one-mark + 40 two-mark questions." },
  { id: "kb-neg", keywords: ["negative", "negative marking", "guess", "penalty"],
    question: "How does negative marking work?",
    answer: "MCQs only: -1/3 for a wrong 1-mark, -2/3 for a wrong 2-mark. MSQ and NAT have NO negative marking. Rules: mark an MCQ only after eliminating at least two options; always attempt every NAT (a blank is the only guaranteed zero); attempt MSQs if even one option is clearly wrong, treating each option as its own true/false." },
  { id: "kb-mock", keywords: ["mock", "mocks", "test series", "practice paper", "ladder"],
    question: "What is the mock plan?",
    answer: "The mock ladder (Jan-early Feb 2029): 12-15 full 3-hour mocks. Late Dec 2028: GATE 2025 paper (target 40-50). Jan weeks 1-4: the 2020-2024 official papers from your PYQ Vault, climbing from 45-55 to 55-65. Feb week 1: official portal mock + one light final mock + error-notebook sweep. Every mock gets a 90-minute autopsy the same day. Scores are a trajectory, never a verdict." },
  { id: "kb-papers", keywords: ["pyq", "previous year", "papers", "question papers", "vault", "download"],
    question: "Where are the previous-year papers?",
    answer: "The PYQ Vault module has all 11 real papers (2016-2026) bundled offline in this app - click any year to open the PDF, then log your score after solving. Official answer keys: GATE Overflow has a community-verified solution for every question ever asked. Solving order: topic-wise PYQs after each topic during semesters, full timed papers only in the mock phase." },
  { id: "kb-nptel", keywords: ["nptel", "swayam", "certificate", "iit course"],
    question: "Is NPTEL free? Should I pay for certificates?",
    answer: "NPTEL/SWAYAM enrollment and learning are 100% free - all lectures, assignments, and participation. The optional proctored certification exam costs Rs 1,000 (Rs 500 for SC/ST/PwD). For GATE prep you never need the certificate - the learning is what matters. Take certificates only if a specific resume line helps (maximum 2-3 across three years)." },
  { id: "kb-gap", keywords: ["gap", "drop", "backlog", "behind", "slipped", "missed"],
    question: "What if I fall behind schedule?",
    answer: "Triage protocol (cut in this order):\n1. One subject behind -> shift it into the summer block (summer absorbs one subject by design)\n2. Two behind -> compress the next subject to fast-build mode (video 1.5x + PYQs only) and taper the DevSecOps hours first\n3. Syllabus incomplete Dec 2028 -> triage by tier: Tier 1 full, Tier 2 partial, Tier 3 PYQ-patterns-only\nNever cut: the aptitude habit, checkpoint tests (shortened, never skipped), and the autopsy discipline." },
  { id: "kb-mext", keywords: ["mext", "scholarship", "japan", "gks", "korea", "daad", "abroad"],
    question: "How do scholarships fit with GATE?",
    answer: "The scholarship portfolio (MEXT Japan, GKS Korea, DAAD Germany) begins AFTER the GATE attempt:\n• MEXT embassy-track for 2030 intake: file April-June 2029, exactly when the GATE result is in hand\n• March 2029 = assemble the MEXT file (SOP, recommendations, transcripts, research plan) - not new technical study\n• DAAD filings + placement season run Oct-Dec 2029 evenings\n• GKS application shares the Feb-Mar 2030 window with GATE 2030\nThe final call - Indian M.Tech vs Japan/Korea/Germany vs work - is an April 2030 decision with all offers side by side." },
  { id: "kb-devsecops", keywords: ["devsecops", "skills", "linux", "python", "cloud", "career", "fresher"],
    question: "How do fresher skills (DevSecOps) fit the schedule?",
    answer: "The skill track is scheduled AROUND GATE, exploiting overlaps:\n• Sem 1: Linux CLI + Git (6-8 h/wk)\n• Sem 2: Python scripting (6-8 h/wk)\n• Sem 3: Bash + networking home lab (5-6 h/wk) - pre-loads OS and CN theory\n• Sem 4: Docker + cloud basics (3-4 h/wk)\n• Sem 5: maintenance only (2-3 h/wk)\n• Sem 6 (Jan-Feb 2029): full pause\n• Mar 2029 onward: full resume for summer internship + placement season\nRule: the moment a GATE checkpoint is missed, skills drop to maintenance first. Full path in the Parallel Tracks module." },
  { id: "kb-cgpa", keywords: ["cgpa", "gpa", "marks college", "university", "semester exams"],
    question: "How do I protect my CGPA alongside GATE?",
    answer: "Target CGPA 8.0+ - the line that keeps MEXT shortlisting comfortable, satisfies IIIT-H style admissions, and passes PSU filters. The college-sync design makes this mostly automatic: every GATE subject is studied the same semester college teaches it, from deeper material. Three rules handle the remaining 10%: internal exams get 3-4 dedicated days each; assignments are batched into fixed weekly slots; semester-end university exams double as GATE revision checkpoints." },
  { id: "kb-aptitude", keywords: ["aptitude", "ga", "general aptitude", "verbal", "daily"],
    question: "How do I handle General Aptitude?",
    answer: "GA is 15 fixed marks every year - the most predictable section of the paper. The plan: 20 minutes DAILY from Semester 1, using only past-paper GA questions. That compounds to ~250 hours by exam day - more than most coaching batches provide. Never a 'subject', never crammed: it rides alongside as a daily habit. Practice GA questions live in the PYQ Vault's practice tab." },
  { id: "kb-overflow", keywords: ["gate overflow", "solutions", "answer key"],
    question: "Where do I check answers / solve topic-wise PYQs?",
    answer: "GATE Overflow (gateoverflow.in) - every previous GATE CSE question ever, with community-vetted solutions, filterable topic-wise. It is the single most important free asset in GATE CSE prep. Workflow: learn one topic -> same day solve that topic's PYQs on GATE Overflow -> read discussions even for correct answers. Links are in the Resources module." },
  { id: "kb-calculator", keywords: ["calculator", "virtual calculator", "numeric"],
    question: "What about the calculator?",
    answer: "GATE allows no physical calculator - only the clunky on-screen virtual one. It can eat 5 minutes of an unprepared candidate's exam. Install the official virtual calculator app (free, GATE portal/app stores) and use it for EVERY numerical practice session from Semester 3 onward so its quirks become muscle memory. Estimate magnitude mentally before computing." },
  { id: "kb-stipend", keywords: ["stipend", "m.tech stipend", "12400", "fellowship"],
    question: "What is the M.Tech stipend?",
    answer: "Rs 12,400/month for 2 years (MHRD/AICTE, GATE-qualified full-time M.Tech), plus contingency grant and hostel subsidy per institute norms. Ph.D. stipends run Rs 28,000-35,000/month. This is what makes the zero-cost education goal real: a funded M.Tech pays YOU to study." },
  { id: "kb-iiith", keywords: ["iiit", "iiit-h", "hyderabad", "m.tech", "college", "iit", "unlock"],
    question: "What can a good score unlock?",
    answer: "Recent-cycle indicative bands (raw marks -> outcome):\n• 85+ -> IISc/top-10 IIT\n• 75-80 -> old-IIT calls comfortable, IIIT-H very strong\n• 70-75 -> old-IIT calls, IIIT-H zone, strong PSU odds\n• 60-65 -> newer IITs, NITs, IIITs (funded, Rs 12,400/mo stipend)\n• 45-50 -> NIT/IIIT viable via SC category lists\n• ~20 -> SC qualifying line (2025-26)\nYour SC category gives three structural advantages: qualifying line ~20 not ~30, separate category admission lists that close far below general ranks, and PSU category relaxation. IIIT-H M.Tech CSE averages Rs 26.91 LPA (2025)." },
  { id: "kb-order", keywords: ["order", "sequence", "which subject first", "start with", "roadmap", "dependency"],
    question: "What order should I study subjects?",
    answer: "Dependency-ordered sequence (the Roadmap module walks this step by step):\n1. C Programming (Sem 1) - the exam's language\n2. Data Structures (Sem 2) + Digital Logic (Sem 2)\n3. Discrete Math (Sem 2-Summer 2027)\n4. Algorithms (Summer-Sem 3)\n5. Maths trio LA/Calc/Prob (Sem 3, parallel) + COA (Sem 3)\n6. TOC (Sem 4) + DBMS (Sem 4)\n7. OS (Summer 2028) -> CN (Summer-Sem 5) -> Compiler (Sem 5)\nAptitude runs daily throughout. Refuse: Algorithms-first, TOC/Compiler in sem 1, all-parallel." },
  { id: "kb-competition", keywords: ["competition", "candidates", "how many", "qualified", "rank", "percent"],
    question: "How tough is the competition?",
    answer: "GATE 2025 official statistics: 170,825 candidates appeared for CS, 27,518 qualified = 16.1%. The average raw score hovers under 20/100 - the median candidate is dramatically under-prepared, mostly final-year students cramming from 3 months. A first-year student studying the whole syllabus across six semesters is not competing against 1.7 lakh equals - the serious field is a small fraction." },
  { id: "kb-register", keywords: ["register", "registration", "goaps", "form", "apply", "admit card"],
    question: "When do I register for GATE 2029?",
    answer: "Timeline: August 2028 - the GATE 2029 information brochure releases (organizing IIT). September 2028, week 1 - GOAPS registration opens: file IMMEDIATELY (fee ~Rs 1,000 SC). October 2028 - regular registration closes (hard deadline). January 2029 - admit card + official mock link. Early-mid February 2029 - the exam. Set calendar alarms for August 2028; the Updates module keeps the official portal links." },
  { id: "kb-progress", keywords: ["progress", "track", "tracking", "check in", "checkin", "update progress"],
    question: "How does progress tracking work?",
    answer: "Simple: tell me what you finished, in plain English. Open the AI Coach and say things like 'finished pointers in C', 'completed the Linux module', 'solved the GATE 2020 paper, got 52'. I update your roadmap, tracks, topic statuses and PYQ scores instantly - and your streak, rings and analytics reflect it everywhere. The app also asks you about progress when you return after a gap." },
  { id: "kb-hackathon", keywords: ["hackathon", "internship", "opportunity", "opportunities", "near me", "microsoft", "radar"],
    question: "How do I find hackathons and internships near me?",
    answer: "The Opportunity Radar (Parallel Tracks module) does this job:\n• Your location rule: pincode 500085 (Kukatpally, Hyderabad). Online = always reachable; Hyderabad onsite = reachable; other cities get flagged.\n• The watchlist tracks recurring programs (Microsoft Engage, MLH, Smart India Hackathon, GSoC, Amazon ML School...) with their application windows.\n• 'Research now' sweeps live news when you're online, and the launchpad opens one-click deep searches on Unstop, Devfolio, Microsoft careers, Internshala and more.\nAsk me 'find hackathons near me' anytime." },
  { id: "kb-route500", keywords: ["under 500", "rank 500", "air 500", "below 500", "toppers", "topper", "optimal route", "stress test", "simulation", "five months", "5 months"],
    question: "How do I get a rank under 500?",
    answer: "The 500 Route module holds the full answer, in two sections:\n• **Simulated Data** - a 36-agent, 863-day stress test of students exactly like you (college + commute + sick days + festivals). 11 crossed in 2029: ~2,734 h at 93.9% consistency, 3-4 h/day, mocks as autopsies, an error notebook that never went cold.\n• **Organic Data** - ten REAL sub-500 aspirants from r/GATEtard, Quora and GATE Overflow: same patterns, real receipts. PYQs x 4-5 iterations, error docs, 10-20 analysed mocks, a 90% free resource stack.\nThe line itself: ~70 marks. And the five-month truth: it works full-time (8-12 h/day on an existing base) - not at college pace from zero. Your 2026-2029 runway is exactly the base those sprinters wish they had. Open 'The 500 Route' from the sidebar." },
  { id: "kb-jntuh", keywords: ["jntuh", "sem papers", "jntu papers", "repeated models", "in semester exams", "keep 8-9 cgpa", "8-9 cgpa", "mid exam", "mids", "cbt", "internal marks", "r25", "regulation r25", "sem command"],
    question: "How do I keep an 8-9 CGPA at JNTUH without grinding the whole syllabus?",
    answer: "The JNTUH Sem Command module is built exactly for this (R25, your batch). The playbook:\n• **R25 marks**: 40 internal + 60 external. Internals are the easy 40 - mids cover only HALF the syllabus each, the CBT is a free third attempt (best 2 of 3), and 10 marks are assignments + viva you simply collect. Bank ~35/40 early.\n• **The either-or trick**: every unit in the external gives 2 questions, you answer 1 - so you can skip the least-repeated 30-40% of each unit safely.\n• **Repeated models over syllabus**: JNTUH recycles a small model bank. The module's Repeated Models tab has the actual repeated-question sets per subject (R18/R22/R25 mines), and the Sem Papers tab links 223 real papers across all 8 semesters.\n• Grades are absolute: 70% in a course = A = 8 points, 80% = A+ = 9. CGPA even uses your best 160 credits. Ask me 'important topics for 1-1' or open JNTUH Sem Command from the sidebar." }
];

GH.DATA.QUICK = ["Check in my progress", "What should I study today?", "How do I get under rank 500?", "How do I keep 8-9 CGPA in semester exams?", "My analytics", "Weightage of TOC", "Resources for Operating Systems", "Find hackathons near me"];
