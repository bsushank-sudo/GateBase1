/* GateBase v2 — data-plan.js: step-by-step roadmap, semester plan, DevSecOps track, execution system */
window.GH = window.GH || {}; GH.DATA = GH.DATA || {};

/* ---------- ROADMAP: 16 steps, click any step -> why + best free sources + mark done ---------- */
GH.DATA.ROADMAP = [
  {
    id: "r-c", n: 1, title: "Learn C Programming", phase: "Sem 1 · Aug-Dec 2026", marks: "6.5 avg marks", hours: "~120 h",
    why: "The language of the entire exam. Every programming question is C code you must read, trace and predict. Master pointers, recursion and the classic traps early - they recur 8-9 years out of 10.",
    subjects: ["c"], checkpoint: "100 C PYQs solved at 70%+ by Dec 2026",
    keys: ["c programming", "programming in c", "c language", "pointers", "recursion", "learn c", " c "],
    resources: [
      { name: "Gate Smashers — C Programming", note: "The recommended video spine: full course, GATE-paced, Hindi-English", url: "https://www.youtube.com/@GateSmashers" },
      { name: "Neso Academy — C Programming", note: "The clearest slow-paced alternative for your first pass", url: "https://www.youtube.com/@nesoacademy" },
      { name: "NPTEL — Problem Solving through Programming in C", note: "IIT Kharagpur course. Learning is free; certificate optional", url: "https://nptel.ac.in/courses" },
      { name: "GATE Overflow — C PYQs", note: "After every topic, solve that topic's PYQs the same day", url: "https://gateoverflow.in" }
    ]
  },
  {
    id: "r-ga", n: 2, title: "Install the Aptitude Habit", phase: "Sem 1 → exam day · daily", marks: "15 fixed marks", hours: "20 min/day",
    why: "The most predictable 15 marks in the paper - exactly 15 for ten straight years. Twenty minutes daily compounds into ~250 hours by exam day. Never a subject, never crammed.",
    subjects: ["ga"], checkpoint: "Unbroken daily streak; GA section of any paper at 12+/15",
    keys: ["aptitude", "general aptitude", "verbal", "reasoning"],
    resources: [
      { name: "IndiaBIX — Aptitude", note: "Free topic-wise practice: ratios, speeds, series, verbal", url: "https://www.indiabix.com" },
      { name: "GATE GA past questions", note: "Only past-paper GA questions - that's the real pool", url: "https://gateoverflow.in" },
      { name: "Aptitude playlists (YouTube search)", note: "Fresh playlists whenever you want a change of teacher", url: "https://www.youtube.com/results?search_query=gate+general+aptitude+previous+year+questions" }
    ]
  },
  {
    id: "r-ds", n: 3, title: "Data Structures", phase: "Sem 2 · Jan-May 2027", marks: "4.3 avg (wild card: 2-10)", hours: "~130 h",
    why: "Trees, heaps, hashing and linked lists feed Algorithms, OS, DBMS and Compiler. The wild card of the paper - 2 marks some years, 10 in 2020, 8 in 2025. Never skipped, never over-invested.",
    subjects: ["ds"], checkpoint: "DS PYQs at 65%+ by May 2027",
    keys: ["data structures", "linked list", "trees", "stack", "queue", "heap", "hashing", " ds "],
    resources: [
      { name: "Jenny's Lectures — Data Structures", note: "Full DS course with clean traces - the community favorite", url: "https://www.youtube.com/@JennyslecturesCSIT" },
      { name: "Gate Smashers — Data Structures", note: "GATE-focused DS playlist for the second pass", url: "https://www.youtube.com/@GateSmashers" },
      { name: "VisuAlgo", note: "Interactive visualizations - watch every structure move", url: "https://visualgo.net" },
      { name: "NPTEL — Data Structures & Algorithms (Naveen Garg, IIT Delhi)", note: "Deep, free, certificate optional", url: "https://nptel.ac.in/courses" }
    ]
  },
  {
    id: "r-dl", n: 4, title: "Digital Logic", phase: "Sem 2 · Jan-May 2027", marks: "4.8 avg marks", hours: "~60 h",
    why: "The smallest full subject and the cheapest marks in the paper. K-maps, number systems and counters resolve to careful bookkeeping - and feed straight into COA.",
    subjects: ["dl"], checkpoint: "DL PYQs at 70%+ by May 2027",
    keys: ["digital logic", "digital electronics", "boolean", "k-map", "flip-flop", "counters"],
    resources: [
      { name: "Neso Academy — Digital Electronics", note: "The standard free course: gates through sequential circuits", url: "https://www.youtube.com/@nesoacademy" },
      { name: "Gate Smashers — Digital Logic", note: "Fast GATE-focused revision pass", url: "https://www.youtube.com/@GateSmashers" },
      { name: "Morris Mano — Digital Design (library)", note: "Borrow from MRCE library - reference only, not cover-to-cover", url: "" }
    ]
  },
  {
    id: "r-disc", n: 5, title: "Discrete Mathematics", phase: "Sem 2 - Summer 2027", marks: "15.9 avg (with Maths)", hours: "~110 h",
    why: "The prerequisite language of TOC, DBMS, Algorithms and Compiler - the single most under-prepared high-weight area. The average candidate leaves 15+ easy marks on the table here.",
    subjects: ["disc"], checkpoint: "Logic + sets + graphs PYQ sets at 65%+ by Jul 2027",
    keys: ["discrete", "discrete mathematics", "graph theory", "propositional", "lattice", "combinatorics"],
    resources: [
      { name: "NPTEL — Discrete Mathematical Structures (IIT Madras)", note: "Kamala Krithivasan's classic course, free", url: "https://nptel.ac.in/courses" },
      { name: "Neso Academy — Discrete Mathematics", note: "Playlist walk-through of the full syllabus", url: "https://www.youtube.com/@nesoacademy" },
      { name: "Rosen — Discrete Mathematics (library)", note: "The reference book; solve exercises only for weak topics", url: "" }
    ]
  },
  {
    id: "r-algo", n: 6, title: "Algorithms (the deep one)", phase: "Summer-Sem 3 · 2027", marks: "7.6 avg (3-11, most volatile)", hours: "~150 h",
    why: "The deepest and most volatile subject - GATE tests whether you can trace algorithms on small inputs and recognize paradigms. Gets the longest runway in the plan on purpose.",
    subjects: ["algo"], checkpoint: "Master theorem + Huffman + LCS traces flawless by Dec 2027",
    keys: ["algorithms", "algorithm", "daa", "complexity", "recurrence", "greedy", "dynamic programming", "dijkstra", "np"],
    resources: [
      { name: "Abdul Bari — Algorithms", note: "Legendary clarity on design paradigms and traces", url: "https://www.youtube.com/@abdul_bari" },
      { name: "cp-algorithms.com", note: "Free reference with proofs - second pass + depth", url: "https://cp-algorithms.com" },
      { name: "VisuAlgo — algorithm visualizations", note: "Watch Dijkstra, MST and DP tables fill step by step", url: "https://visualgo.net" },
      { name: "Gate Smashers — Design & Analysis of Algorithms", note: "GATE-focused coverage", url: "https://www.youtube.com/@GateSmashers" }
    ]
  },
  {
    id: "r-math", n: 7, title: "Engineering Maths Trio (LA · Calc · Prob)", phase: "Sem 3 · parallel drip", marks: "15.9 avg (with Discrete)", hours: "~110 h",
    why: "Linear algebra, calculus and probability are formula-driven and practice-responsive - short, fully-specified computation questions with no tricks. Drip-fed alongside the big subjects.",
    subjects: ["math"], checkpoint: "Bayes + eigenvalues + maxima/minima PYQs at 65%+",
    keys: ["linear algebra", "calculus", "probability", "maths", "math", "eigen", "bayes", "statistics", "matrices"],
    resources: [
      { name: "MIT OCW 18.06 — Linear Algebra (Gilbert Strang)", note: "Free legendary lectures; watch selectively", url: "https://ocw.mit.edu" },
      { name: "3Blue1Brown — Essence of Linear Algebra", note: "Intuition in 15 short videos - free", url: "https://www.youtube.com/results?search_query=3blue1brown+essence+of+linear+algebra" },
      { name: "NPTEL — Linear Algebra / Probability & Statistics", note: "Free SWAYAM courses, enroll anytime", url: "https://nptel.ac.in/courses" },
      { name: "B.S. Grewal — Higher Engineering Mathematics (library)", note: "Reference for practice problems", url: "" }
    ]
  },
  {
    id: "r-coa", n: 8, title: "Computer Organization & Architecture", phase: "Sem 3 · Aug-Dec 2027", marks: "10.1 avg · rising", hours: "~90 h",
    why: "A decade-long riser (12-13 marks in four of the last five years) and the most quantitative core subject. Cache + pipelining alone pay 4-8 marks every single year.",
    subjects: ["coa"], checkpoint: "COA PYQs at 65%+; first full-paper baseline (GATE 2027, timed) in Dec 2027",
    keys: ["computer organization", "coa", "cache", "pipelining", "addressing mode", "computer architecture"],
    resources: [
      { name: "Gate Smashers — Computer Organization", note: "Primary spine for COA", url: "https://www.youtube.com/@GateSmashers" },
      { name: "Neso Academy — Computer Organization", note: "Deeper alternative on stuck topics", url: "https://www.youtube.com/@nesoacademy" },
      { name: "Hamacher — Computer Organization (library)", note: "Reference for the numerical chapters", url: "" }
    ]
  },
  {
    id: "r-toc", n: 9, title: "Theory of Computation", phase: "Sem 4 · Jan-May 2028", marks: "7.5 avg marks", hours: "~100 h",
    why: "The most abstract subject - and the most feared, needlessly. GATE's TOC questions come from a famously narrow pool. Started in Sem 4, it gets two revision cycles while competitors cram it in three weeks.",
    subjects: ["toc"], checkpoint: "TOC PYQs at 60-65% by May 2028",
    keys: ["toc", "theory of computation", "automata", "dfa", "nfa", "turing", "regular language", "context free", "undecidability", "pumping"],
    resources: [
      { name: "Knowledge GATE — Theory of Computation", note: "Sandeep Jain's TOC series - the community standard", url: "https://www.youtube.com/@KnowledgeGATEbySandeepJain" },
      { name: "Gate Smashers — TOC", note: "Compact GATE-focused pass", url: "https://www.youtube.com/@GateSmashers" },
      { name: "Linz — An Introduction to Formal Languages (library)", note: "Easiest entry book for depth", url: "" }
    ]
  },
  {
    id: "r-dbms", n: 10, title: "Databases (DBMS)", phase: "Sem 4 · Jan-May 2028", marks: "6.6 avg marks", hours: "~100 h",
    why: "The most 'scoreable' subject: closed rules, structurally repeating questions. 200 solved PYQs and you have effectively seen every question form it produces.",
    subjects: ["dbms"], checkpoint: "DBMS PYQs at 60-65% by May 2028; GATE 2028 paper at home as diagnostic (35-45 expected)",
    keys: ["dbms", "database", "sql", "normalization", "bcnf", "transaction", "relational algebra", "b+ tree"],
    resources: [
      { name: "Jenny's Lectures — DBMS", note: "Full course: ER to normalization to transactions", url: "https://www.youtube.com/@JennyslecturesCSIT" },
      { name: "Gate Smashers — DBMS", note: "Fast GATE-focused second pass", url: "https://www.youtube.com/@GateSmashers" },
      { name: "SQLBolt", note: "Interactive SQL practice, free - makes queries muscle memory", url: "https://sqlbolt.com" },
      { name: "Korth — Database System Concepts (library)", note: "Reference for FDs and transactions", url: "" }
    ]
  },
  {
    id: "r-os", n: 11, title: "Operating Systems", phase: "Summer 2028 · May-Jul", marks: "7.9 avg marks", hours: "~100 h",
    why: "The most consistently rewarding core subject: 6-10 marks every single year, nearly all computable. Bonus: OS is the theoretical half of your DevSecOps foundation - double pay.",
    subjects: ["os"], checkpoint: "OS PYQs at 65%+ by Jul 2028",
    keys: ["operating system", "os", "scheduling", "semaphore", "page replacement", "deadlock", "banker", "paging"],
    resources: [
      { name: "OSTEP — Operating Systems: Three Easy Pieces", note: "The entire book is FREE online - the best OS resource that exists", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
      { name: "Gate Smashers — Operating Systems", note: "GATE-focused spine", url: "https://www.youtube.com/@GateSmashers" },
      { name: "Jenny's Lectures — OS", note: "Detailed alternative on hard topics", url: "https://www.youtube.com/@JennyslecturesCSIT" },
      { name: "NPTEL — Introduction to Operating Systems (IIT Madras)", note: "Chester Rebeiro's course, free", url: "https://nptel.ac.in/courses" }
    ]
  },
  {
    id: "r-cn", n: 12, title: "Computer Networks", phase: "Summer-Sem 5 · 2028", marks: "8.5 avg marks", hours: "~110 h",
    why: "The largest subject by breadth, steady 7-11 marks. Questions concentrate at the IP layer (subnetting, routing) and TCP window machinery - every question a small word problem with numbers.",
    subjects: ["cn"], checkpoint: "Subnetting + TCP window traces at 65%+ by Oct 2028",
    keys: ["computer networks", "networks", "tcp", "subnetting", "osi", "congestion", "ethernet", "dns", "routing"],
    resources: [
      { name: "Gate Smashers — Computer Networks", note: "Primary spine", url: "https://www.youtube.com/@GateSmashers" },
      { name: "Knowledge GATE — CN", note: "Strong numerical coverage", url: "https://www.youtube.com/@KnowledgeGATEbySandeepJain" },
      { name: "Beej's Guide to Network Programming", note: "Free; makes sockets concrete (also a DevSecOps asset)", url: "https://beej.us/guide/bgnet/" },
      { name: "Forouzan — Data Communications (library)", note: "Reference", url: "" }
    ]
  },
  {
    id: "r-cd", n: 13, title: "Compiler Design", phase: "Sem 5 · Aug-Dec 2028", marks: "5.5 avg · rising (7-8 in 2023-25)", hours: "~70 h",
    why: "A quiet riser everyone under-estimates. It is applied TOC + applied DS; parsing tables and item sets are exactly what it asks. Small syllabus, learned fast, revised twice.",
    subjects: ["cd"], checkpoint: "Parsing + SDT PYQs at 60%+ by Dec 2028",
    keys: ["compiler", "compiler design", "parsing", "ll(1)", "lalr", "lexical", "grammar", "syntax directed"],
    resources: [
      { name: "Gate Smashers — Compiler Design", note: "Primary spine", url: "https://www.youtube.com/@GateSmashers" },
      { name: "NPTEL — Compiler Design (IIT Kharagpur)", note: "Santanu Chattopadhyay's course, free", url: "https://nptel.ac.in/courses" },
      { name: "Aho et al. — Dragon Book (library)", note: "Reference only", url: "" }
    ]
  },
  {
    id: "r-rev", n: 14, title: "Full-Syllabus Revision + Subject Tests", phase: "Nov-Dec 2028", marks: "everything", hours: "20-25 h/wk",
    why: "The consolidation phase: every subject gets a closed-book test at 65%+, the error notebook gets its final sweep, and 100% of the syllabus is locked by 15 December 2028.",
    subjects: [], checkpoint: "100% syllabus; every subject test passed at 65%+ by 15 Dec 2028",
    keys: ["revision", "subject tests", "consolidation", "error notebook"],
    resources: [
      { name: "GATE Overflow — topic-wise PYQs", note: "The revision medium: re-solve every logged error", url: "https://gateoverflow.in" },
      { name: "GeeksforGeeks — Last Minute Notes", note: "Free LMN sweeps in the final weeks", url: "https://www.geeksforgeeks.org" },
      { name: "Your error notebook", note: "The single highest-value revision asset you own", url: "" }
    ]
  },
  {
    id: "r-mocks", n: 15, title: "The Mock Ladder", phase: "Jan 2029", marks: "rehearsal", hours: "25-30 h/wk",
    why: "12-15 full 3-hour mocks, built on the real papers in your PYQ Vault: late Dec baseline in the 40s, climbing to 55-65 by exam week. Every mock gets a 90-minute autopsy the same day.",
    subjects: [], checkpoint: "Final mocks inside the 55-65 target band",
    keys: ["mock", "mocks", "mock ladder", "test series"],
    resources: [
      { name: "PYQ Vault — timed real papers", note: "Your mock material is bundled in this app", url: "" },
      { name: "Official portal mock (January)", note: "The live exam interface rehearsal", url: "https://gate.iitg.ac.in" },
      { name: "Virtual calculator app", note: "Use it for every single numerical session", url: "" }
    ]
  },
  {
    id: "r-exam", n: 16, title: "GATE 2029 — Execute", phase: "Early Feb 2029", marks: "the mission", hours: "3 hours",
    why: "Attempt order: GA first (~25 min), strongest subjects, NAT-heavy questions, long 2-markers last. Mark MCQs only after eliminating two options. Attempt every NAT. The result is a trajectory, not a verdict - the 2030 backup is structural.",
    subjects: [], checkpoint: "Walk out having attempted everything attemptable",
    keys: ["gate 2029", "exam day", "test day"],
    resources: [
      { name: "Admit card + official mock (Jan 2029)", note: "Two portal sessions before exam week", url: "https://gate.iitg.ac.in" },
      { name: "Test-day rules", note: "Full checklist lives in the Roadmap's execution tab", url: "" }
    ]
  }
];

/* ---------- SEMESTER PLAN ---------- */
GH.DATA.SEMESTER = {
  phases: [
    { id: "p1", name: "Sem 1", window: "Aug-Dec 2026", focus: "C Programming + aptitude habit + setup", hours: "8-10 h/wk", checkpoint: "100 C PYQs at 70%+", gate: "Dec 2026" },
    { id: "p2", name: "Sem 2", window: "Jan-May 2027", focus: "Data Structures + Digital Logic + Discrete start", hours: "10-12 h/wk", checkpoint: "DS PYQs 65%+; DL PYQs 70%+", gate: "May 2027" },
    { id: "p3", name: "Summer '27", window: "May-Jul 2027", focus: "Algorithms I + DS deep sweep", hours: "~15 h/wk", checkpoint: "Recurrence/Master mastery test", gate: "Jul 2027" },
    { id: "p4", name: "Sem 3", window: "Aug-Dec 2027", focus: "Algorithms II + COA + Maths trio (parallel)", hours: "12-15 h/wk", checkpoint: "COA PYQs 65%+; first full-paper baseline", gate: "Dec 2027" },
    { id: "p5", name: "Sem 4", window: "Jan-May 2028", focus: "TOC + DBMS + revision cycle 1", hours: "15-18 h/wk", checkpoint: "TOC/DBMS PYQs 60-65%; GATE 2028 paper diagnostic at home, 35-45 expected", gate: "May 2028" },
    { id: "p6", name: "Summer '28", window: "May-Jul 2028", focus: "Operating Systems + CN part I", hours: "~20 h/wk", checkpoint: "OS PYQs 65%+", gate: "Jul 2028" },
    { id: "p7", name: "Sem 5", window: "Aug-Dec 2028", focus: "CN part II + Compiler + subject-test wave", hours: "20-25 h/wk", checkpoint: "100% syllabus by Dec 15; every subject 65%+", gate: "15 Dec 2028" },
    { id: "p8", name: "Sem 6", window: "Jan-Feb 2029", focus: "Mock ladder + error-notebook revision", hours: "25-30 h/wk", checkpoint: "12-15 mocks; scores in target band; GATE 2029", gate: "Feb 2029" }
  ],
  collegeSync: [
    { sem: "Sem 1 (2026)", college: "Maths-I, Programming with C, basic sciences", gate: "C Programming; Aptitude habit starts", verdict: "Full sync" },
    { sem: "Sem 2 (2027)", college: "Maths-II, Data Structures, Digital Logic", gate: "DS + Digital Logic + Discrete start", verdict: "Full sync" },
    { sem: "Sem 3 (2027)", college: "Discrete/Graph Theory, Advanced DS & Algorithms, COA", gate: "Algorithms + COA + Maths trio", verdict: "Full sync" },
    { sem: "Sem 4 (2028)", college: "OOP, DBMS or Automata (varies by scheme)", gate: "TOC + DBMS", verdict: "Partial - verify with your scheme" },
    { sem: "Sem 5 (2028)", college: "Operating Systems, Formal Languages/Automata, Networks or ML electives", gate: "OS revision + CN + Compiler", verdict: "Strong sync" },
    { sem: "Sem 6 (2029)", college: "Computer Networks, Compiler/electives, mini-project", gate: "Full mock ladder + revision only", verdict: "GATE is the priority; college is maintenance" }
  ],
  milestones: [
    { date: "Oct 2026", label: "Accounts + PYQ pack + virtual calculator + aptitude habit live", pass: "All four done in 7 days", iso: "2026-10-31" },
    { date: "Dec 2026", label: "Sem 1 exit: C Programming test", pass: "100 PYQs, 70%+", iso: "2026-12-20" },
    { date: "May 2027", label: "Sem 2 exit: DS + Digital Logic tests", pass: "65% / 70%", iso: "2027-05-25" },
    { date: "Jul 2027", label: "Algorithms I mastery test", pass: "Recurrences + Master theorem flawless", iso: "2027-07-25" },
    { date: "Dec 2027", label: "Sem 3 exit: COA test + first full paper (GATE 2027, timed)", pass: "COA 65%+; baseline recorded", iso: "2027-12-20" },
    { date: "May 2028", label: "Sem 4 exit: TOC + DBMS tests + GATE 2028 paper at home", pass: "60-65%; diagnostic 35-45", iso: "2028-05-25" },
    { date: "Jul 2028", label: "OS + CN part I complete", pass: "OS PYQs 65%+", iso: "2028-07-25" },
    { date: "1 Sep 2028", label: "GATE 2029 registration filed", pass: "Fee paid, form locked", iso: "2028-09-01" },
    { date: "15 Dec 2028", label: "Syllabus 100% + all twelve subject tests passed", pass: "Every subject 65%+", iso: "2028-12-15" },
    { date: "Jan 2029", label: "Mock ladder: 12-15 mocks with autopsies", pass: "Final mocks in 55-65 band", iso: "2029-01-31" },
    { date: "Early Feb 2029", label: "GATE 2029 — the primary attempt", pass: "Execute test-day rules", iso: "2029-02-04" },
    { date: "Mid-Mar 2029", label: "Result + score card (valid to 2032)", pass: "Decision branch selected", iso: "2029-03-15" },
    { date: "Apr-Jun 2029", label: "MEXT filing + counselling rounds", pass: "File by default", iso: "2029-04-15" }
  ],
  admin: [
    { when: "Aug 2028", action: "GATE 2029 information brochure releases (organizing IIT)", why: "Read eligibility, documents, fee, paper schedule" },
    { when: "Sep 2028, week 1", action: "GOAPS registration opens — register immediately (fee ~Rs 1,000 SC)", why: "Week-1 registration avoids late fees and document chaos" },
    { when: "Oct 2028", action: "Regular registration closes", why: "Hard deadline; there is no scenario where waiting helps" },
    { when: "Jan 2029", action: "Admit card + official mock test link", why: "Two mock-portal sessions before exam week" },
    { when: "Early-mid Feb 2029", action: "GATE 2029 CS paper (3 h, CBT)", why: "The attempt this whole plan exists for" },
    { when: "Mid-Mar 2029", action: "Result + score card (valid 3 years)", why: "Triggers the decision tree" },
    { when: "Mar-Jun 2029", action: "COAP (IITs) / CCMT (NITs) counselling + IIIT-H window", why: "Admission offers run in rounds - keep documents ready" }
  ]
};

/* ---------- DEVSECOPS PARALLEL TRACK: 10 nodes ---------- */
GH.DATA.DS_TRACK = [
  { id: "d-linux", n: 1, title: "Linux CLI & Shell Basics", phase: "Sem 1 · 6-8 h/wk",
    why: "Terminal fluency is the base skill of DevSecOps - and it pre-loads OS theory before it arrives in Sem 5.",
    keys: ["linux", "terminal", "command line", "shell", "bash basics", "linux journey", "bandit"],
    resources: [
      { name: "Linux Journey", note: "Free interactive Linux fundamentals course", url: "https://linuxjourney.com" },
      { name: "OverTheWire — Bandit", note: "Learn the CLI by solving wargames - addictive and free", url: "https://overthewire.org/wargames/bandit/" },
      { name: "TryHackMe — Pre-Security path", note: "Free rooms covering Linux + networking basics", url: "https://tryhackme.com" }
    ] },
  { id: "d-git", n: 2, title: "Git & GitHub", phase: "Sem 1-2 · 4-6 h/wk",
    why: "Version control is assumed in every internship interview. Your GitHub becomes your portfolio.",
    keys: ["git", "github", "version control", "learngitbranching"],
    resources: [
      { name: "Learn Git Branching", note: "The best free interactive Git trainer, runs in the browser", url: "https://learngitbranching.js.org" },
      { name: "GitHub Skills", note: "Official free interactive courses", url: "https://skills.github.com" },
      { name: "Pro Git book", note: "Free official book, reference", url: "https://git-scm.com/book" }
    ] },
  { id: "d-python", n: 3, title: "Python Scripting", phase: "Sem 2 · 6-8 h/wk",
    why: "Automation language of security tooling - and the programming logic transfers directly to your C/DS problem-solving.",
    keys: ["python", "scripting", "automate"],
    resources: [
      { name: "Automate the Boring Stuff with Python", note: "The full book is free online", url: "https://automatetheboringstuff.com" },
      { name: "CS50P — Harvard's Python course", note: "Free lectures + problem sets", url: "https://cs50.harvard.edu/python/" },
      { name: "Python.org official tutorial", note: "Reference", url: "https://docs.python.org/3/tutorial/" }
    ] },
  { id: "d-net", n: 4, title: "Networking Home Lab", phase: "Sem 3 · 5-6 h/wk",
    why: "Pre-loads Computer Networks theory 10 months before the subject arrives - and every security role needs it.",
    keys: ["networking", "home lab", "wireshark", "practical networking"],
    resources: [
      { name: "Practical Networking (YouTube)", note: "Free series: networking fundamentals to packets", url: "https://www.youtube.com/results?search_query=practical+networking+fundamentals" },
      { name: "Wireshark", note: "Free packet analyzer - capture and read your own traffic", url: "https://www.wireshark.org" },
      { name: "TryHackMe — networking rooms", note: "Hands-on rooms, free tier", url: "https://tryhackme.com" }
    ] },
  { id: "d-docker", n: 5, title: "Docker & Containers", phase: "Sem 4 · 3-4 h/wk",
    why: "Containers are processes and namespaces in practice - Docker makes OS theory tangible while building the core DevOps skill.",
    keys: ["docker", "containers", "container"],
    resources: [
      { name: "Docker — getting started tutorial", note: "Official free walkthrough", url: "https://docs.docker.com/get-started/" },
      { name: "Play with Docker", note: "Free in-browser Docker playground, no install", url: "https://labs.play-with-docker.com" }
    ] },
  { id: "d-cloud", n: 6, title: "Cloud Fundamentals (free tier)", phase: "Sem 4 · 2-3 h/wk",
    why: "Cloud basics complete the DevOps picture. Azure for Students gives $100 credit with NO credit card - built for students like you.",
    keys: ["cloud", "aws", "azure", "free tier"],
    resources: [
      { name: "Azure for Students", note: "$100 free credit, no credit card needed", url: "https://azure.microsoft.com/free/students/" },
      { name: "AWS Skill Builder — free courses", note: "Official free tier of AWS training", url: "https://skillbuilder.aws" },
      { name: "Google Cloud Skills Boost", note: "Free tiers + credits for students", url: "https://www.cloudskillsboost.google" }
    ] },
  { id: "d-sec", n: 7, title: "Security Fundamentals", phase: "Sem 5 maintenance · 2-3 h/wk",
    why: "The Sec in DevSecOps. PortSwigger Academy is the industry-standard free training platform.",
    keys: ["security", "cybersecurity", "tryhackme", "portswigger", "owasp", "web security"],
    resources: [
      { name: "PortSwigger Web Security Academy", note: "Completely free, industry-standard web security labs", url: "https://portswigger.net/web-security" },
      { name: "OWASP Top 10", note: "The canonical free reference", url: "https://owasp.org/www-project-top-ten/" },
      { name: "TryHackMe — free rooms", note: "Guided security labs", url: "https://tryhackme.com" }
    ] },
  { id: "d-cicd", n: 8, title: "CI/CD + GitHub Actions (post-GATE)", phase: "Mar 2029 →",
    why: "Pipelines tie everything together. CodeQL is free for public repos - real security scanning in real pipelines.",
    keys: ["ci/cd", "cicd", "github actions", "pipeline", "codeql"],
    resources: [
      { name: "GitHub Actions quickstart", note: "Official free docs + templates", url: "https://docs.github.com/actions" },
      { name: "GitHub Skills — CI/CD course", note: "Free interactive course", url: "https://skills.github.com" }
    ] },
  { id: "d-k8s", n: 9, title: "Kubernetes + Portfolio Projects (post-GATE)", phase: "Mar-Jun 2029 · 10-15 h/wk",
    why: "The capstone skill. Build 3 public projects: a security pipeline, a monitoring dashboard, CTF writeups on GitHub.",
    keys: ["kubernetes", "k8s", "projects", "portfolio"],
    resources: [
      { name: "Kubernetes basics — interactive", note: "Official free tutorials", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/" },
      { name: "Killercoda", note: "Free in-browser K8s environments", url: "https://killercoda.com" }
    ] },
  { id: "d-intern", n: 10, title: "Internship Sprint", phase: "Summer 2029",
    why: "GATE is already banked - this is the placement-season warm-up. The Opportunity Radar module feeds this hunt.",
    keys: ["internship", "intern", "apply", "placement"],
    resources: [
      { name: "Opportunity Radar (this app)", note: "Watchlist + research launchpad, location-aware", url: "" },
      { name: "Internshala", note: "Filter: work-from-home + Hyderabad, CSE", url: "https://internshala.com" }
    ] }
];

/* ---------- EXECUTION SYSTEM ---------- */
GH.DATA.EXECUTION = {
  rules: [
    { title: "The PYQ-first loop", steps: [
      "Learn ONE topic from the video spine (paused, attempted, understood) - never more than one topic before questions.",
      "Same day, solve that topic's PYQs on GATE Overflow - untimed, reading discussions even for correct answers.",
      "Close the week with a closed-book mini-test (10-15 mixed PYQs) at 70% target.",
      "Log every error into the error notebook - the log is the product; the score is just the trigger.",
      "Re-solve logged errors on D1/D7/D30 until they expire as 'automatic'."
    ] },
    { title: "The error notebook (one row per mistake)", steps: [
      "Source: paper/question ID + date (e.g., GATE 2022 CS, Q42 - 14 Nov).",
      "The trap: what made it hard, in your own words.",
      "Correct trigger: the cue that should have fired.",
      "The pattern: which recurring-concept family it belongs to.",
      "Re-solve dates: D1/D7/D30 checkboxes. In the final 60 days, this notebook outperforms any new material."
    ] },
    { title: "The mock autopsy (90 min, same day, non-negotiable)", steps: [
      "Re-attempt every wrong and skipped question untimed, before looking at any solution.",
      "Classify each loss: concept gap / calculation slip / time pressure / trap (misread).",
      "For concept gaps: write the error-notebook row; re-watch only that topic segment.",
      "Extract three personal rules from the paper; add them to a running rules list.",
      "Drill slow formulas with the virtual calculator for ten minutes.",
      "Schedule a 7-day re-test of the same topics from a different year's paper."
    ] }
  ],
  testDay: [
    { decision: "Attempt order", rule: "GA first (~25 min) - strongest subjects - NAT-heavy questions - 2-mark MSQs and long 2-markers last" },
    { decision: "MCQ negative marking", rule: "Mark an MCQ only after eliminating at least two options; otherwise leave it" },
    { decision: "NAT questions", rule: "Always attempt, always sanity-check magnitude before typing - no negative marking" },
    { decision: "MSQ questions", rule: "Attempt if even one option is clearly wrong; treat each option as its own true/false" },
    { decision: "Time checkpoints", rule: "25 min: GA done. 90 min: half the paper attempted. 150 min: final sweep of skipped NATs" },
    { decision: "Final 10 minutes", rule: "Sweep for unattempted NATs and marked-for-review MCQs" }
  ],
  failures: [
    { mode: "Resource collecting", looks: "Three playlists, two Telegram PDF channels, zero questions solved", antidote: "One spine per subject; the PYQ loop is the curriculum" },
    { mode: "Passive watching", looks: "Lectures consumed, notes beautiful, tests postponed", antidote: "Same-day PYQs; weekly closed-book tests; a topic is not done until tested" },
    { mode: "Parallel subject sprawl", looks: "Four subjects at once, all shallow", antidote: "Serial-with-overlap design; one primary subject at a time" },
    { mode: "Aptitude procrastination", looks: "'I will do aptitude in the last month'", antidote: "The 20-minute daily habit from Sem 1 - 15 guaranteed marks by accumulation" },
    { mode: "Favorite-subject perfectionism", looks: "Fourth pass on Algorithms while DBMS is untouched", antidote: "Calendar is syllabus-complete by Dec 2028 with numeric gates per subject" },
    { mode: "Mock-score despair", looks: "One bad mock in January derails two weeks", antidote: "Scores are a trajectory; every mock's job is to find marks, not to judge you" },
    { mode: "New material in the last 60 days", looks: "A fresh textbook chapter discovered in January", antidote: "Hard rule: January 2029 = mocks + error notebook + formula sheets only" }
  ],
  first90: [
    { week: "Week 1", title: "Systems", body: "Create NPTEL/SWAYAM and GATE Overflow accounts; open the bundled paper pack in the PYQ Vault; install the GATE virtual calculator app; start the 20-minute daily aptitude slot." },
    { week: "Weeks 1-8", title: "C Programming", body: "Run the Gate Smashers C spine slightly ahead of college pace; every topic closes with its topic-tagged PYQs on GATE Overflow the same day; first error-notebook entries begin immediately." },
    { week: "Week 2", title: "Library", body: "Get the MRCE library card; borrow Let Us C and one Data Structures book for Sem 2; bookmark the NPTEL January-2027 catalog." },
    { week: "Week 4", title: "Calibration", body: "Attempt 25 untimed mixed C PYQs (Practice tab) to set your honest baseline; read the concept inventory for the next two semesters so the map is familiar." },
    { week: "Weeks 9-12", title: "Consolidation", body: "One weekly closed-book mini-test of 15 mixed C PYQs (target 70%); open Discrete Mathematics (logic unit) in the final two weeks if all green." },
    { week: "Continuous", title: "Rituals", body: "Sunday 30-minute planning ritual; error notebook maintained daily; tell the AI Coach what you finish so the analytics stay true." }
  ]
};
