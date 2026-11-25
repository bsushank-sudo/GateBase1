/* GateBase v2 — data-core.js: syllabus (13 subjects, 76 topics) + PYQ vault registry */
window.GH = window.GH || {}; GH.DATA = GH.DATA || {};

GH.DATA.SYLLABUS = [
  {
    id: "ga", name: "General Aptitude", short: "GA", marksAvg: 15.0, marksRange: "15 (fixed every year)", trend: "fixed", tier: 1, layer: 0,
    window: "Daily 20-min habit from Sem 1", hours: "~250 h (daily drip)", hardDeps: [], softDeps: [],
    insight: "The most predictable 15 marks in Indian graduate testing - exactly 15 for ten straight years. Daily 20 minutes from Semester 1 compounds into ~250 hours by exam day, more than most coaching batches provide, at almost zero cost to the technical schedule.",
    topics: [
      { id: "ga-ratio", name: "Ratios & Percentages", asks: "Successive changes, mixtures, profit/loss, simple/compound interest variants", mastery: "60-90 seconds each", difficulty: "easy" },
      { id: "ga-rates", name: "Rates: Speed, Work, Pipes", asks: "Speed-distance-time (incl. relative/average), pipes & cisterns, work-time (efficiency framing)", mastery: "Set up equations fast", difficulty: "easy" },
      { id: "ga-misc", name: "Averages, Series, Numbers", asks: "Averages, elementary probability, permutations in word problems, number properties, series completion", mastery: "60-90 seconds each", difficulty: "easy" },
      { id: "ga-verbal", name: "Verbal Ability", asks: "Grammar error spotting, sentence completion, word analogies, context-appropriate word choice, 1 short RC passage", mastery: "Read carefully, not fast", difficulty: "easy" },
      { id: "ga-di", name: "Data Interpretation & Reasoning", asks: "Table/chart interpretation, Venn-based counting, direction sense, coding-decoding, small seating/order puzzles", mastery: "Systematic, no skipping steps", difficulty: "medium" }
    ]
  },
  {
    id: "c", name: "Programming in C", short: "C", marksAvg: 6.5, marksRange: "4-10", trend: "stable", tier: 2, layer: 0,
    window: "Sem 1 (Aug-Dec 2026)", hours: "~120 h", hardDeps: [], softDeps: [],
    insight: "The language of the exam. C questions are code-reading tests - predict the output, find the bug, evaluate tricky expressions - probing a short list of recurring traps: pointers, recursion, evaluation order, storage classes, macros.",
    topics: [
      { id: "c-fund", name: "C Fundamentals", asks: "Evaluation order traps, scope/storage classes (static/extern/auto), macros vs functions, typedef, structs and unions, memory layout", mastery: "Predict output exactly", difficulty: "medium" },
      { id: "c-ptr", name: "Pointers & Arrays", asks: "Pointer arithmetic, arrays vs pointers, function pointers, 2-D array addressing, malloc/free semantics", mastery: "Draw memory diagrams", difficulty: "hard", frequency: "8-9/10 yrs" },
      { id: "c-rec", name: "Recursion", asks: "Trace recursive calls (incl. mutual recursion), stack growth, tail recursion, complexity of recursive procedures", mastery: "Hand-trace without error", difficulty: "hard", frequency: "8-9/10 yrs" },
      { id: "c-params", name: "Parameter Passing & Functions", asks: "Call by value/reference, array parameters, returning pointers, static functions", mastery: "Trace modifications precisely", difficulty: "medium" }
    ]
  },
  {
    id: "ds", name: "Data Structures", short: "DS", marksAvg: 4.3, marksRange: "2-10 (wild card)", trend: "volatile", tier: 2, layer: 1,
    window: "Sem 2 (Jan-May 2027)", hours: "~130 h", hardDeps: ["c"], softDeps: ["disc"],
    insight: "DS questions test invariants and complexity: what does this structure guarantee, and what does each operation cost. 2 marks in some years, 10 in 2020 and 8 in 2025 - never skipped, never over-invested. Feeds Algorithms, OS, DBMS and Compiler.",
    topics: [
      { id: "ds-linear", name: "Stacks, Queues, Linked Lists", asks: "Implementations and invariants, circular queue indexing, linked-list operations and their edge cases", mastery: "Invariant reasoning", difficulty: "easy" },
      { id: "ds-trees", name: "Trees, BST, AVL, Heaps", asks: "Traversals (incl. reconstructing trees from traversal pairs), BST operations, AVL single/double rotations, heaps (build/insert/extract)", mastery: "Rebuild + rotate on paper", difficulty: "medium", frequency: "8-9/10 yrs" },
      { id: "ds-hash", name: "Hashing", asks: "Chaining vs open addressing, load factor, collision resolution (linear/quadratic/double), expected search cost", mastery: "Compute + compare", difficulty: "medium" },
      { id: "ds-graph", name: "Graph Representation", asks: "Adjacency list/matrix trade-offs, BFS/DFS properties (which is which, complexity, use cases)", mastery: "Complexity + property recall", difficulty: "medium" }
    ]
  },
  {
    id: "dl", name: "Digital Logic", short: "DL", marksAvg: 4.8, marksRange: "4-6", trend: "stable", tier: 3, layer: 0,
    window: "Sem 2 (Jan-May 2027)", hours: "~60 h", hardDeps: [], softDeps: [],
    insight: "The smallest full subject and the cheapest marks in the paper - compact syllabus, narrow stable question pool, questions that resolve to careful bookkeeping. Foundation for COA (number representation carries into ALU and addressing).",
    topics: [
      { id: "dl-bool", name: "Boolean Algebra & K-maps", asks: "K-map (2-4 var) minimization, algebraic simplification, Quine-McCluskey basics, hazard-free forms", mastery: "Error-free K-maps", difficulty: "easy", frequency: "8-9/10 yrs" },
      { id: "dl-num", name: "Number Representation", asks: "1's/2's complement ranges and overflow, fixed-point, IEEE-754 floating point decode/encode", mastery: "Instant conversions", difficulty: "easy", frequency: "7-8/10 yrs" },
      { id: "dl-comb", name: "Combinational Circuits", asks: "Adders (ripple/carry-lookahead), MUX/DEMUX as universal building blocks, decoders, comparators", mastery: "Build/analyze small circuits", difficulty: "medium" },
      { id: "dl-seq", name: "Sequential Circuits & FSMs", asks: "Flip-flop behavior and conversion, counters (sync/async) design, registers, Mealy/Moore FSMs", mastery: "Trace state diagrams", difficulty: "medium" }
    ]
  },
  {
    id: "disc", name: "Discrete Mathematics", short: "Disc", marksAvg: 15.9, marksRange: "11-19 (with Engg Maths)", trend: "rising", tier: 1, layer: 0,
    window: "Sem 2 - Summer 2027", hours: "~110 h", hardDeps: [], softDeps: [],
    insight: "The prerequisite language of TOC, DBMS, Algorithms and Compiler - studying it early pays interest across half the syllabus. With continuous maths this block is the single most under-prepared high-weight area: the average candidate leaves 15+ easy marks on the table.",
    topics: [
      { id: "disc-logic", name: "Propositional & First-Order Logic", asks: "Truth tables, satisfiability/validity, logical equivalence, quantifier reasoning over small domains", mastery: "Instant; never lose a mark", difficulty: "easy", frequency: "7-8/10 yrs" },
      { id: "disc-sets", name: "Sets, Relations, Functions", asks: "Properties of relations (reflexive/symmetric/transitive), equivalence classes, function countability", mastery: "Instant on recognition", difficulty: "medium" },
      { id: "disc-lattice", name: "Partial Orders, Lattices, Groups", asks: "Hasse diagrams, LUB/GLB, lattice identification; order of elements, cyclic groups, subgroup tests", mastery: "One-sentence reasoning", difficulty: "hard" },
      { id: "disc-graph", name: "Graph Theory", asks: "Chromatic number, planarity (Euler formula), Euler/Hamiltonian circuits, matching, connectivity, isomorphism", mastery: "Trace on small graphs", difficulty: "hard", frequency: "7-8/10 yrs" },
      { id: "disc-count", name: "Combinatorics", asks: "Permutations/combinations, recurrence solving, generating-function basics, pigeonhole", mastery: "Set up and solve in 2 min", difficulty: "medium" }
    ]
  },
  {
    id: "math", name: "Engineering Maths (LA, Calc, Prob)", short: "Maths", marksAvg: 15.9, marksRange: "11-19 (with Discrete)", trend: "rising", tier: 1, layer: 0,
    window: "Sem 3 parallel drip (2027)", hours: "~110 h", hardDeps: [], softDeps: [],
    insight: "The continuous half - linear algebra, calculus, probability - is formula-driven and practice-responsive. GATE asks it in short, fully-specified computation questions with no tricks beyond careful setup.",
    topics: [
      { id: "math-la", name: "Linear Algebra", asks: "Rank, solving Ax=b, eigenvalues/eigenvectors, determinants, LU decomposition", mastery: "Mechanical accuracy", difficulty: "medium", frequency: "7-8/10 yrs" },
      { id: "math-calc", name: "Calculus", asks: "Limits/continuity, maxima-minima, mean value theorem, definite integrals", mastery: "Mechanical accuracy", difficulty: "medium" },
      { id: "math-prob", name: "Probability & Statistics", asks: "Conditional probability, Bayes, random variables, binomial/Poisson/normal/exponential, mean/median/mode/variance", mastery: "Model word problems correctly", difficulty: "hard", frequency: "8-9/10 yrs" }
    ]
  },
  {
    id: "algo", name: "Algorithms", short: "Algo", marksAvg: 7.6, marksRange: "3-11 (most volatile)", trend: "volatile", tier: 2, layer: 2,
    window: "Summer 2027 - Sem 3", hours: "~150 h", hardDeps: ["ds", "disc"], softDeps: ["math"],
    insight: "The most volatile major subject and the deepest. GATE does not ask you to code - it asks whether you can trace an algorithm on a small input, reason about complexity, and recognize which design paradigm fits an unseen problem.",
    topics: [
      { id: "algo-asymp", name: "Asymptotic Analysis", asks: "Big-O/Theta/Omega comparisons, best/worst/avg case, amortized basics", mastery: "Order functions instantly", difficulty: "medium" },
      { id: "algo-rec", name: "Recurrences & Master Theorem", asks: "Substitution/iteration, Master theorem (all three cases + inapplicable forms), recursion trees", mastery: "Apply in 60 seconds", difficulty: "medium", frequency: "9-10/10 yrs" },
      { id: "algo-sort", name: "Searching & Sorting", asks: "All major sorts: complexity, stability, in-place, best/worst cases; quicksort partition traces; binary search variants", mastery: "Table-level recall + traces", difficulty: "medium" },
      { id: "algo-greedy", name: "Greedy Paradigm", asks: "Huffman, fractional knapsack, job sequencing, Prim/Kruskal MST", mastery: "Match problem to paradigm; trace on small input", difficulty: "medium" },
      { id: "algo-dp", name: "Dynamic Programming", asks: "LCS, matrix chain, 0/1 knapsack, Floyd-Warshall", mastery: "Match problem to paradigm; trace on small input", difficulty: "hard" },
      { id: "algo-graph", name: "Graph Algorithms", asks: "BFS/DFS order of visits, Dijkstra (no negative edges), Bellman-Ford (detects them), MST cuts and correctness", mastery: "Trace + complexity", difficulty: "hard", frequency: "8-9/10 yrs" },
      { id: "algo-np", name: "NP-Completeness", asks: "P/NP/NP-hard/NP-complete definitions, polynomial reduction direction, Cook-Levin statement, classic NPC problems", mastery: "Classify + argue reductions", difficulty: "hard", frequency: "7-8/10 yrs" }
    ]
  },
  {
    id: "coa", name: "Computer Organization & Architecture", short: "COA", marksAvg: 10.1, marksRange: "4-13", trend: "rising", tier: 1, layer: 1,
    window: "Sem 3 (Aug-Dec 2027)", hours: "~90 h", hardDeps: ["dl"], softDeps: ["c"],
    insight: "A decade-long riser (12-13 marks in four of the last five years) and the most quantitative core subject: hand it small numbers - cache sizes, pipeline stages, clock rates - and it wants a computed answer. Cache + pipelining alone has paid 4-8 marks every year.",
    topics: [
      { id: "coa-isa", name: "Instruction Set & Addressing Modes", asks: "Identify mode from operand form; compute effective address; instruction formats; RISC vs CISC", mastery: "One-glance recognition", difficulty: "easy" },
      { id: "coa-alu", name: "ALU & Control Unit", asks: "Fixed vs floating point arithmetic in hardware, Booth multiplication, hardwired vs microprogrammed control, microinstruction semantics", mastery: "Explain + trace", difficulty: "medium" },
      { id: "coa-cache", name: "Cache & Memory Hierarchy", asks: "Direct/set-associative/fully-associative mapping, tag/index/offset bit splits, hit ratio, average access time, multilevel cache, write policies", mastery: "Compute flawlessly", difficulty: "medium", frequency: "9-10/10 yrs" },
      { id: "coa-pipe", name: "Pipelining", asks: "Speedup/efficiency/throughput formulas, stall cycles, structural/data/control hazards, forwarding, branch handling", mastery: "Trace cycle diagrams", difficulty: "hard", frequency: "8-9/10 yrs" },
      { id: "coa-io", name: "I/O & Interrupts", asks: "Interrupt-driven vs DMA transfer arithmetic, polling vs interrupt cost comparison, bus basics", mastery: "Compare quantitatively", difficulty: "medium" }
    ]
  },
  {
    id: "toc", name: "Theory of Computation", short: "TOC", marksAvg: 7.5, marksRange: "5-10", trend: "easing", tier: 2, layer: 2,
    window: "Sem 4 (Jan-May 2028)", hours: "~100 h", hardDeps: ["disc"], softDeps: ["c"],
    insight: "The most abstract subject and, for most candidates, the most feared - needlessly. GATE's TOC questions come from a famously narrow pool, each a system you apply rather than a proof you invent. Needs months of incubation; you have years while competitors cram it in three weeks.",
    topics: [
      { id: "toc-reg", name: "Regular Languages & Automata", asks: "DFA/NFA design from English spec, NFA-to-DFA, minimization, epsilon-moves, RE-to-automaton and back", mastery: "Construct small machines fluently", difficulty: "medium", frequency: "9-10/10 yrs" },
      { id: "toc-closure", name: "Closure of Regulars", asks: "Closure under union/concat/star/complement/intersection; decidability of emptiness/equivalence", mastery: "Apply closure tables", difficulty: "medium" },
      { id: "toc-pump", name: "Pumping Lemma (Regular)", asks: "Prove non-regularity by decomposition argument", mastery: "Structured 4-step argument", difficulty: "hard" },
      { id: "toc-cfg", name: "Context-Free Grammars", asks: "Derivations/parse trees, ambiguity detection, CNF/GNF, leftmost/rightmost derivations, grammar construction for counting languages", mastery: "Derive + detect ambiguity", difficulty: "hard" },
      { id: "toc-cfl", name: "CFLs & PDAs", asks: "NPDA acceptance modes, DPDA vs NPDA power, closure of CFLs, pumping lemma for CFLs", mastery: "Closure + counterexamples", difficulty: "hard" },
      { id: "toc-tm", name: "Turing Machines", asks: "Variants (multi-tape, nondeterministic) and equivalence, construction sketches, recursive vs recursively enumerable", mastery: "Design trivial TMs; classify languages", difficulty: "hard" },
      { id: "toc-undec", name: "Undecidability", asks: "Halting problem, Rice's theorem application, reduction direction (if H undecidable and H reduces to L, then L undecidable)", mastery: "Classify with proof sketch", difficulty: "hard", frequency: "7-8/10 yrs" }
    ]
  },
  {
    id: "dbms", name: "Databases (DBMS)", short: "DBMS", marksAvg: 6.6, marksRange: "4-8", trend: "stable", tier: 2, layer: 2,
    window: "Sem 4 (Jan-May 2028)", hours: "~100 h", hardDeps: ["disc"], softDeps: ["c", "ds"],
    insight: "Famously 'scoreable': rules are closed, questions repeat structurally, and a candidate with 200 solved PYQs has effectively seen every question form the subject produces. Two families must both be trained: the design family (ER, FDs, normalization) and the query family (SQL, relational algebra).",
    topics: [
      { id: "db-er", name: "ER Model", asks: "Entity/relationship identification, cardinality ratios, weak entities, ER-to-table mapping decisions", mastery: "Translate small schemas", difficulty: "easy" },
      { id: "db-ra", name: "Relational Algebra & Calculus", asks: "Evaluate expressions, express queries in RA, tuple calculus equivalence", mastery: "Evaluate + write", difficulty: "medium", frequency: "9-10/10 yrs" },
      { id: "db-sql", name: "SQL", asks: "Nested subqueries (with ALL/ANY/EXISTS), joins incl. outer joins, GROUP BY/HAVING semantics, NULL handling, aggregate corner cases, views", mastery: "Predict output row-exactly", difficulty: "medium", frequency: "9-10/10 yrs" },
      { id: "db-keys", name: "Integrity & Keys", asks: "Candidate/super/primary/foreign keys, referential actions (cascade/restrict), constraint violations", mastery: "Instant classification", difficulty: "easy" },
      { id: "db-nf", name: "FDs & Normalization", asks: "Armstrong's axioms, attribute closure, candidate key discovery, 1NF/2NF/3NF/BCNF tests, lossless-join + dependency-preserving decomposition", mastery: "Full method, every time", difficulty: "hard", frequency: "9-10/10 yrs" },
      { id: "db-index", name: "File Organization & Indexing", asks: "B/B+ tree order, insertion splits, height vs entries, sparse vs dense, clustered vs secondary, count disk accesses", mastery: "Insert + count", difficulty: "medium", frequency: "7-8/10 yrs" },
      { id: "db-txn", name: "Transactions & Concurrency", asks: "ACID, schedules, conflict/view serializability testing, recoverable/cascadeless, 2PL and its variants, deadlock detection in DB, timestamp ordering", mastery: "Test any schedule correctly", difficulty: "hard", frequency: "7-8/10 yrs" }
    ]
  },
  {
    id: "os", name: "Operating Systems", short: "OS", marksAvg: 7.9, marksRange: "6-10", trend: "stable", tier: 1, layer: 2,
    window: "Summer 2028 (May-Jul)", hours: "~100 h", hardDeps: ["coa", "ds"], softDeps: ["c"],
    insight: "The most consistently rewarding core subject: 6-10 marks every single year of the decade, nearly all computable rather than recall-based. Scheduling, page replacement and semaphores are pure trace-and-calculate. Bonus: OS is the theoretical half of your DevSecOps foundation (Linux internals) - double pay.",
    topics: [
      { id: "os-proc", name: "Processes & Threads", asks: "Process states/transitions, PCB contents, user vs kernel threads, many-to-one/one-to-one/many-to-many models, context switch costs", mastery: "Diagrams + trade-offs", difficulty: "easy" },
      { id: "os-sched", name: "CPU Scheduling", asks: "FCFS/SJF/SRTF/Round-Robin/priority traces, avg turnaround/waiting/response computation, convoy effect, starvation", mastery: "Gantt charts with zero slip", difficulty: "easy", frequency: "9-10/10 yrs" },
      { id: "os-sync", name: "Synchronization", asks: "Race conditions, Peterson's, mutex vs semaphore, counting/binary semaphores, producer-consumer, readers-writers, classic signal-order bugs", mastery: "Write wait/signal sequences", difficulty: "hard", frequency: "8-9/10 yrs" },
      { id: "os-dead", name: "Deadlock", asks: "Four conditions, resource-allocation graphs, Banker's algorithm (safe sequence), detection vs prevention vs avoidance, recovery", mastery: "Run Banker's flawlessly", difficulty: "medium" },
      { id: "os-mem", name: "Memory Management", asks: "Paging/segmentation tables, address translation with TLB (EAT computation), multi-level paging, page replacement (FIFO/LRU/Optimal/Clock), Belady's anomaly, thrashing, working set", mastery: "Translate + trace + compute EAT", difficulty: "medium", frequency: "9-10/10 yrs" },
      { id: "os-file", name: "File Systems & Disk I/O", asks: "File allocation methods, inode basics, disk scheduling (FCFS/SSTF/SCAN), spooling - asked occasionally and lightly", mastery: "Light working knowledge", difficulty: "easy" },
      { id: "os-ipc", name: "System Calls & IPC", asks: "fork()/exec() semantics, pipes vs message passing vs shared memory, signal basics", mastery: "Predict fork output counts", difficulty: "medium" }
    ]
  },
  {
    id: "cn", name: "Computer Networks", short: "CN", marksAvg: 8.5, marksRange: "7-11", trend: "stable", tier: 1, layer: 3,
    window: "Summer-Sem 5 (2028)", hours: "~110 h", hardDeps: ["os", "dl"], softDeps: ["math"],
    insight: "The largest subject by breadth and a steady 7-11 marks. Questions concentrate at the IP layer (addressing, subnetting, routing) and transport layer (TCP window machinery). Nearly every CN question is a small word problem with numbers - bandwidth, delay, window size, subnet mask.",
    topics: [
      { id: "cn-layer", name: "Layering & Switching", asks: "OSI vs TCP/IP mapping, where a protocol lives, packet vs circuit vs virtual-circuit switching", mastery: "One-glance classification", difficulty: "easy" },
      { id: "cn-dll", name: "Data Link Layer", asks: "Framing methods, error detection (parity, checksum, CRC computation), MAC: CSMA/CD vs CSMA/CA, Ethernet frame semantics, bridges/switches, sliding window (Go-Back-N, Selective Repeat) window math", mastery: "CRC + window arithmetic", difficulty: "medium", frequency: "7-8/10 yrs" },
      { id: "cn-net", name: "Network Layer", asks: "Subnetting/CIDR/aggregation, longest prefix matching, IPv4 header fields, fragmentation math, NAT, ARP/DHCP/ICMP roles, distance-vector vs link-state behavior, count-to-infinity", mastery: "Subnet flawlessly; trace routing", difficulty: "medium", frequency: "9-10/10 yrs" },
      { id: "cn-tcp", name: "Transport Layer & TCP", asks: "UDP use cases, TCP header/connection management (three-way, states), flow vs congestion control, slow start + AIMD window tracing, bandwidth-delay product, throughput computations, sockets API basics", mastery: "Window tracing + throughput", difficulty: "hard", frequency: "8-9/10 yrs" },
      { id: "cn-app", name: "Application Layer", asks: "DNS resolution types (recursive/iterative), SMTP/IMAP/POP roles, HTTP versions and persistence, FTP control vs data connections", mastery: "Scenario classification", difficulty: "easy" }
    ]
  },
  {
    id: "cd", name: "Compiler Design", short: "CD", marksAvg: 5.5, marksRange: "4-8 (rising: 7-8 in 2023-25)", trend: "rising", tier: 3, layer: 3,
    window: "Sem 5 (Aug-Dec 2028)", hours: "~70 h", hardDeps: ["toc", "ds"], softDeps: ["c"],
    insight: "A quiet riser most candidates under-prepare because it looks 'small' - then it asks parsing-table questions that need real understanding. The exam's interest is the middle of the pipeline (lexical through intermediate code) plus data-flow analysis. Compiler is applied TOC + applied DS.",
    topics: [
      { id: "cd-lex", name: "Lexical Analysis", asks: "Token recognition, RE to NFA to DFA (subset construction), minimized DFA for a lexical spec", mastery: "Build small lexers on paper", difficulty: "medium" },
      { id: "cd-ll", name: "Parsing - LL Family", asks: "FIRST/FOLLOW computation, LL(1) table construction, conflict detection, left recursion removal, left factoring", mastery: "Build tables error-free", difficulty: "medium" },
      { id: "cd-lr", name: "Parsing - LR Family", asks: "LR(0)/SLR/LR(1)/LALR item sets, closure and goto, parse table conflicts (S-R, R-R), relative power", mastery: "Construct item sets; classify conflicts", difficulty: "hard", frequency: "7-8/10 yrs" },
      { id: "cd-sdt", name: "Syntax-Directed Translation", asks: "Attributed grammars, synthesized vs inherited attributes, SDD/SDT evaluation order, L-attributed conditions", mastery: "Annotate parse trees", difficulty: "hard" },
      { id: "cd-run", name: "Runtime Environments", asks: "Activation records, static/stack/heap allocation, parameter passing (value/reference/name), access links", mastery: "Draw stack states", difficulty: "medium" },
      { id: "cd-ir", name: "Intermediate Code", asks: "Three-address code for expressions/control flow/arrays, quadruples/triples", mastery: "Translate short snippets", difficulty: "medium" },
      { id: "cd-opt", name: "Optimization & Data Flow", asks: "Local vs global, common subexpression, constant propagation, liveness analysis, DAG for basic blocks", mastery: "Run liveness on 5-line code", difficulty: "medium" }
    ]
  }
];

GH.DATA.SUBJECT_ALIASES = {
  ga: ["aptitude", "general aptitude", "verbal", "ga "],
  c: ["c programming", "programming in c", "c language", "pointers", " c,", " c ", "recursion"],
  ds: ["data structures", "linked list", "trees", "stack", "queue", "heap", "hashing", " bst", "avl"],
  dl: ["digital logic", "digital electronics", "boolean", "k-map", "kmap", "flip-flop", "flip flop"],
  disc: ["discrete", "graph theory", "propositional", "lattice", "combinatorics"],
  math: ["linear algebra", "calculus", "probability", "eigen", "bayes", "statistics", "matrix", "matrices", "maths", "math"],
  algo: ["algorithm", "algorithms", "complexity", "recurrence", "master theorem", "greedy", "dynamic programming", "dijkstra", "np-complete", "sorting"],
  coa: ["computer organization", "coa", "cache", "pipelin", "addressing mode", "organization and architecture", "organisation"],
  toc: ["toc", "theory of computation", "automata", "dfa", "nfa", "turing", "regular language", "context free", "undecidab", "decidab", "pumping"],
  dbms: ["dbms", "database", "sql", "normal form", "normalization", "bcnf", "transaction", "b+ tree", "b plus", "relational algebra"],
  os: ["operating system", "scheduling", "semaphore", "page replacement", "deadlock", "banker", "process", "fork", "paging", "thrashing"],
  cn: ["computer network", "networks", "tcp", "subnet", "osi", "congestion", "ethernet", "dns", "ip address", "routing"],
  cd: ["compiler", "parsing", "ll(1)", "lalr", "lexical", "grammar", "first follow", "first/follow", "syntax directed"]
};

/* ---------- PYQ Vault: bundled papers + official sources ---------- */
GH.DATA.PYQ = {
  driveArchive: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l",
  papers: [
    { year: 2026, sessions: [{ file: "GATE_CS_2026_S1.pdf", label: "Session 1" }, { file: "GATE_CS_2026_S2.pdf", label: "Session 2" }], official: "https://gate.iitg.ac.in", org: "IIT Guwahati", note: "Latest cycle" },
    { year: 2025, sessions: [{ file: "GATE_CS_2025_S1.pdf", label: "Session 1" }, { file: "GATE_CS_2025_S2.pdf", label: "Session 2" }], official: "https://gate2025.iitr.ac.in", org: "IIT Roorkee", note: "" },
    { year: 2024, sessions: [{ file: "GATE_CS_2024_S1.pdf", label: "Session 1" }, { file: "GATE_CS_2024_S2.pdf", label: "Session 2" }], official: "https://gate2024.iisc.ac.in/question-papers/", org: "IISc Bengaluru", note: "" },
    { year: 2023, sessions: [{ file: "GATE_CS_2023.pdf", label: "Paper" }], official: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l", org: "IIT Kanpur", note: "" },
    { year: 2022, sessions: [{ file: "GATE_CS_2022.pdf", label: "Paper" }], official: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l", org: "IIT Kharagpur", note: "" },
    { year: 2021, sessions: [{ file: "GATE_CS_2021.pdf", label: "Paper" }], official: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l", org: "IIT Bombay", note: "" },
    { year: 2020, sessions: [{ file: "GATE_CS_2020.pdf", label: "Paper" }], official: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l", org: "IIT Delhi", note: "" },
    { year: 2019, sessions: [{ file: "GATE_CS_2019.pdf", label: "Paper" }], official: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l", org: "IIT Madras", note: "" },
    { year: 2018, sessions: [{ file: "GATE_CS_2018.pdf", label: "Paper" }], official: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l", org: "IIT Guwahati", note: "" },
    { year: 2017, sessions: [{ file: "GATE_CS_2017_S1.pdf", label: "Session 1" }, { file: "GATE_CS_2017_S2.pdf", label: "Session 2" }], official: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l", org: "IIT Roorkee", note: "" },
    { year: 2016, sessions: [{ file: "GATE_CS_2016.pdf", label: "Paper" }], official: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l", org: "IISc Bengaluru", note: "First year of the current 100-mark pattern" }
  ],
  sources: [
    { name: "Official bulk archive · 2007-2023 papers", detail: "IISc-maintained Google Drive folder with every GATE paper of every subject - the official copies, free.", url: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l" },
    { name: "GATE 2024 papers & keys (IISc)", detail: "Master question papers with official answer keys.", url: "https://gate2024.iisc.ac.in/question-papers/" },
    { name: "GATE Overflow", detail: "Every GATE CSE question ever asked, each with community-vetted solutions - your answer key for every paper in this vault.", url: "https://gateoverflow.in" }
  ],
  mockSystem: [
    { name: "Timed past papers 2020-2026", detail: "Your highest-volume mock source: the papers in this vault, at home, under strict 3-hour conditions. The January 2029 mock ladder is built on them." },
    { name: "Official portal mock (each January)", detail: "The organizing institute publishes a mock with the live exam interface - take it once in Jan 2028 to learn the interface and once in the final week before GATE 2029.", url: "https://gate.iitg.ac.in" },
    { name: "Virtual calculator practice", detail: "No physical calculator in GATE - use the official virtual calculator app for every numerical session from Sem 3 onward so its quirks become muscle memory." }
  ]
};
