/* GateBase v2 — data-opps.js: opportunity radar, live learning, research launchpad, update sources */
window.GH = window.GH || {}; GH.DATA = GH.DATA || {};

/* Location rule: pincode 500085 = Kukatpally, Hyderabad.
   reachable: "online" (always granted) | "hyd" (Hyderabad metro, reachable from 500085) | "india" (online rounds + travel only) */
GH.DATA.OPPS = [
  { key: "sih", name: "Smart India Hackathon", org: "Government of India", type: "Hackathon", loc: "hyd", locLabel: "Hyderabad finals possible",
    window: "Registration ~Sep-Dec via college", elig: "Any year, team of 6 via MRCE", cycle: [9, 12],
    why: "The biggest student hackathon in India. Team event through college - zero cost, real project, certificate + potential prize." , url: "https://www.sih.gov.in" },
  { key: "mlsa", name: "Microsoft Learn Student Ambassadors", org: "Microsoft", type: "Community", loc: "online", locLabel: "Online - granted",
    window: "Rolling - apply anytime", elig: "18+, any year (perfect for 1st year)", cycle: [1, 12],
    why: "Free Microsoft resources, cloud credits, and a direct line to Microsoft's student ecosystem - the best first-year resume line available.", url: "https://mvp.microsoft.com/studentambassadors" },
  { key: "engage", name: "Microsoft Engage Program", org: "Microsoft", type: "Internship track", loc: "online", locLabel: "Online - granted",
    window: "Applications ~Feb-Apr", elig: "2nd/3rd year", cycle: [2, 4],
    why: "Microsoft's India internship pipeline: online assessment + virtual hackathon. Selection feeds internship interviews.", url: "https://careers.microsoft.com" },
  { key: "mlh", name: "MLH Hackathon Season", org: "Major League Hacking", type: "Hackathons", loc: "online", locLabel: "Online - granted",
    window: "Year-round weekend events", elig: "Any year", cycle: [1, 12],
    why: "Weekend-long online hackathons all year - build something in 48 hours, win prizes, network globally.", url: "https://mlh.io/seasons" },
  { key: "hacktober", name: "Hacktoberfest", org: "DigitalOcean", type: "Open source", loc: "online", locLabel: "Online - granted",
    window: "October every year", elig: "Anyone", cycle: [10, 10],
    why: "Contribute 4 accepted PRs to open source in October - the easiest structured entry into open source, with a free tee.", url: "https://hacktoberfest.com" },
  { key: "gsoc", name: "Google Summer of Code", org: "Google", type: "Open source fellowship", loc: "online", locLabel: "Online - granted",
    window: "Applications ~Feb-Apr", elig: "18+, any year", cycle: [2, 4],
    why: "Paid (~$750-6600) remote open-source mentorship - a GSoC selection is a career-defining line, and it pairs with your DevSecOps track.", url: "https://summerofcode.withgoogle.com" },
  { key: "amlss", name: "Amazon ML Summer School", org: "Amazon India", type: "Training program", loc: "online", locLabel: "Online - granted",
    window: "Applications ~May-Jun", elig: "2nd/3rd year, India", cycle: [5, 6],
    why: "Free intensive ML training by Amazon scientists + selection pipeline into Amazon interviews.", url: "https://www.amazon.science" },
  { key: "grid", name: "Flipkart GRiD", org: "Flipkart", type: "Competition", loc: "online", locLabel: "Online rounds",
    window: "Registrations ~Jun-Sep", elig: "Any year, engineering", cycle: [6, 9],
    why: "Flipkart's flagship engineering challenge: online rounds, real problems, direct interview shortlists.", url: "https://unstop.com" },
  { key: "devpost", name: "Devpost Hackathons", org: "Devpost", type: "Hackathons", loc: "online", locLabel: "Online - granted",
    window: "Always ~10+ live hackathons", elig: "Anyone", cycle: [1, 12],
    why: "The largest hackathon platform - sponsored prizes, always-on online events.", url: "https://devpost.com/hackathons" },
  { key: "unstop", name: "Unstop (competitions + internships)", org: "Unstop", type: "Aggregator", loc: "hyd", locLabel: "Filter: Hyderabad + Online",
    window: "Year-round", elig: "Any year", cycle: [1, 12],
    why: "The master aggregator for Indian student competitions, hackathons and internships - filter by location and CSE.", url: "https://unstop.com" },
  { key: "internshala", name: "Internshala Internships", org: "Internshala", type: "Internships", loc: "hyd", locLabel: "Filter: WFH + Hyderabad",
    window: "Year-round; summer peak Feb-Apr", elig: "Any year", cycle: [1, 12],
    why: "India's largest internship platform - filter work-from-home and Hyderabad CSE roles.", url: "https://internshala.com" },
  { key: "gdg", name: "GDG Hyderabad (Google Developer Group)", org: "Google", type: "Community · in person", loc: "hyd", locLabel: "Hyderabad - reachable",
    window: "Meetups year-round (evenings/weekends)", elig: "Anyone", cycle: [1, 12],
    why: "Free in-person tech meetups right in Hyderabad - learn from working engineers, build the network that finds internships.", url: "https://gdg.community.dev" },
  { key: "thub", name: "T-Hub Events", org: "T-Hub, Hyderabad", type: "Startup ecosystem", loc: "hyd", locLabel: "Hyderabad - reachable",
    window: "Events year-round", elig: "Students welcome", cycle: [1, 12],
    why: "India's largest startup incubator, 20-30 min from Kukatpally - free/cheap startup events, demo days, founder talks.", url: "https://thub.org" },
  { key: "spaceapps", name: "NASA Space Apps Challenge", org: "NASA", type: "Hackathon", loc: "hyd", locLabel: "Hyderabad site + online",
    window: "October", elig: "Anyone, teams", cycle: [10, 10],
    why: "Global hackathon with a Hyderabad in-person site - NASA data, global visibility.", url: "https://www.spaceappschallenge.org" },
  { key: "cf", name: "Codeforces / LeetCode contests", org: "Codeforces · LeetCode", type: "Practice + ranking", loc: "online", locLabel: "Online - granted",
    window: "Weekly", elig: "Anyone", cycle: [1, 12],
    why: "Weekly rated contests - the profile that DevSecOps and SDE interviewers actually check.", url: "https://codeforces.com" }
];

/* ---------- LIVE LEARNING: where founders & experts teach live ---------- */
GH.DATA.LIVE = [
  { name: "Microsoft Reactor", cat: "Tech", loc: "online", why: "Free live engineering sessions, workshops and Q&As by Microsoft engineers - weekly.", url: "https://reactor.microsoft.com" },
  { name: "Y Combinator — Startup School & live talks", cat: "Founders", loc: "online", why: "The world's top accelerator's free live talks by legendary founders - the real startup education.", url: "https://www.ycombinator.com/school" },
  { name: "NVIDIA GTC (free virtual)", cat: "AI", loc: "online", why: "Free registration gets you keynotes and sessions from the people building modern AI infrastructure.", url: "https://www.nvidia.com/gtc/" },
  { name: "Stanford Online — public lectures", cat: "University", loc: "online", why: "Free public lectures and webinar series from Stanford faculty.", url: "https://online.stanford.edu" },
  { name: "DeepLearning.AI events", cat: "AI", loc: "online", why: "Andrew Ng's ecosystem: live sessions, free courses, AI community events.", url: "https://www.deeplearning.ai" },
  { name: "Hugging Face — courses & community demos", cat: "AI", loc: "online", why: "Free hands-on AI courses plus live community demo days.", url: "https://huggingface.co/learn" },
  { name: "GDG Hyderabad meetups", cat: "Local · in person", loc: "hyd", why: "Free evening tech talks by working engineers - reachable from 500085.", url: "https://gdg.community.dev" },
  { name: "Hyderabad tech meetups (AWS, Python, DevOps)", cat: "Local · in person", loc: "hyd", why: "Meetup.com groups that meet across Hyderabad - the network that finds internships.", url: "https://www.meetup.com/cities/in/hyderabad/" },
  { name: "T-Hub events & demo days", cat: "Local · in person", loc: "hyd", why: "Founder pitches and ecosystem events at India's largest incubator.", url: "https://thub.org" },
  { name: "LinkedIn Live tech talks", cat: "Founders", loc: "online", why: "Live sessions by industry leaders - search 'AI' in the LinkedIn Live directory.", url: "https://www.linkedin.com/live/" },
  { name: "Kaggle competitions + Learn", cat: "AI", loc: "online", why: "Free micro-courses plus live competitions with real datasets.", url: "https://www.kaggle.com/learn" },
  { name: "NPTEL live sessions", cat: "University", loc: "online", why: "IIT faculty, free - the same platform that powers your GATE prep.", url: "https://nptel.ac.in" }
];

/* ---------- RESEARCH LAUNCHPAD: one-click deep searches ---------- */
GH.DATA.LAUNCHPAD = [
  { label: "Hackathons in Hyderabad", q: "hackathon Hyderabad 2027 engineering students", kind: "search" },
  { label: "Unstop — Hyderabad + online", q: "site:unstop.com hackathon Hyderabad OR online", kind: "search" },
  { label: "Devfolio hackathons", url: "https://devfolio.co", kind: "link" },
  { label: "MLH upcoming events", url: "https://mlh.io/seasons", kind: "link" },
  { label: "Microsoft student & intern roles", q: "Microsoft internship India students 2027", kind: "search" },
  { label: "Microsoft careers — students", url: "https://careers.microsoft.com", kind: "link" },
  { label: "Internships near me (WFH + Hyd)", q: "CSE internship Hyderabad OR work from home first year student", kind: "search" },
  { label: "Amazon internships India", q: "Amazon internship India engineering students", kind: "search" },
  { label: "Google student programs", q: "Google student programs India 2027 build your future", kind: "search" },
  { label: "GSoC organizations", url: "https://summerofcode.withgoogle.com", kind: "link" },
  { label: "Tech meetups near 500085", url: "https://www.meetup.com/cities/in/hyderabad/", kind: "link" },
  { label: "Live AI webinars & classes", q: "live webinar AI founders free 2027", kind: "search" }
];

/* ---------- UPDATES: what the app fetches when online ---------- */
GH.DATA.NEWS_QUERIES = [
  { id: "gate", label: "GATE 2029 schedule & notification", q: "GATE 2029 exam notification schedule" },
  { id: "syllabus", label: "GATE syllabus changes", q: "GATE syllabus change CSE" },
  { id: "gate-news", label: "GATE announcements", q: "GATE exam announcement IIT" }
];

GH.DATA.OFFICIAL_WATCH = [
  { name: "GATE 2026 portal (IIT Guwahati) — latest completed cycle", note: "Papers, keys, cutoffs of the most recent GATE; the 2029 portal goes live ~Aug 2028 with the same layout", url: "https://gate.iitg.ac.in" },
  { name: "GATE 2025 portal (IIT Roorkee)", note: "Previous cycle archive", url: "https://gate2025.iitr.ac.in" },
  { name: "GOAPS registration portal", note: "The registration link changes with the organizing institute - the 2029 URL ships in the Aug 2028 brochure", url: "https://goaps.iisc.ac.in" },
  { name: "NPTEL / SWAYAM", note: "Course calendar for each semester", url: "https://nptel.ac.in" },
  { name: "GATE Overflow", note: "Community news + every PYQ solution", url: "https://gateoverflow.in" },
  { name: "IISc official paper archive (2007-2023)", note: "Bulk download of every paper", url: "https://drive.google.com/drive/folders/1o-wJQjUJFnIH6qfmEqZFQmz0r0V-676l" }
];

GH.DATA.UPDATES_TIMELINE = [
  { when: "Aug 2028", what: "GATE 2029 brochure + official portal live", check: "Read eligibility + fee + paper schedule; confirm the expected Feb dates" },
  { when: "Sep 2028", what: "GOAPS registration opens", check: "Register week 1 (fee ~Rs 1,000 SC)" },
  { when: "Oct 2028", what: "Registration closes", check: "Form locked long before this" },
  { when: "Jan 2029", what: "Admit card + official mock test", check: "Download card; two mock-portal sessions" },
  { when: "Early Feb 2029", what: "GATE 2029 CS paper", check: "Execute test-day rules" },
  { when: "Mid Mar 2029", what: "Results + score card", check: "Decision tree: M.Tech / MEXT / both" },
  { when: "Aug 2029", what: "GATE 2030 brochure (if running the backup)", check: "Confirm 2030 attempt decision by then" }
];
