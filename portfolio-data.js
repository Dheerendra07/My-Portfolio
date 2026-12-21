window.PORTFOLIO_DATA = {
  profile: {
    name: "Dheerendra Singh",
    location: "Meerut, India",
    education: "B.Tech · Computer Science & Engineering",
    github: "https://github.com/Dheerendra07",
    linkedin: "https://www.linkedin.com/in/dheerendra-singh-83443227b/",
    email: "dheerendraraj07@gmail.com"
  },
  featured: ["project-autopsy", "labtrace", "family-archive", "aktu-portal"],
  projects: [
    {
      id: "project-autopsy", title: "Project Autopsy", category: "product",
      kind: "Developer tooling", year: "2026",
      summary: "An evidence-backed engineering history for software repositories — connecting code changes, architecture, dependencies, tests and runtime signals into a readable project narrative.",
      role: "Product concept, full-stack engineering",
      stack: ["Node.js", "PostgreSQL", "Redis", "Git analysis", "AI agents"],
      status: "Deployed · owner-reported URL",
      statusKind: "deployed",
      demo: "https://project-autopsy.onrender.com",
      repo: "",
      note: "Private source repository. Live URL is from the existing project record; service ownership was not visible in the connected Render workspace during this audit."
    },
    {
      id: "labtrace", title: "LABTRACE", category: "research",
      kind: "Research intelligence", year: "2026",
      summary: "A traceable research workspace for papers, experiments, datasets and lab notes. It keeps source versions, page-level evidence and uncertainty visible alongside AI-assisted answers.",
      role: "Product direction, full-stack implementation, retrieval workflow",
      stack: ["Node.js", "PostgreSQL", "Moss", "Hybrid retrieval", "RAG"],
      status: "Research preview",
      statusKind: "preview",
      demo: "https://labtrace-preview.onrender.com",
      repo: "https://github.com/Dheerendra07/LABTRACE",
      note: "Render service and latest deployment are present. Live Moss validation still depends on server-side credentials and a completed smoke run; this is not presented as production-ready."
    },
    {
      id: "family-archive", title: "Family Archive", category: "product",
      kind: "Private family archive", year: "2026",
      summary: "A private family space for memories, albums, stories and everyday updates, designed around clear access boundaries and a calm experience for non-technical family members.",
      role: "Product design and full-stack development",
      stack: ["Node.js", "Express", "MongoDB", "Cloudinary", "Access control"],
      status: "Deployed · runtime recheck needed",
      statusKind: "attention",
      demo: "https://family-archive-foundation.onrender.com",
      repo: "",
      note: "Private source repository. Latest Render deploy is marked live, but a previous user-reported Internal Server Error means runtime health must be rechecked before calling it healthy."
    },
    {
      id: "aktu-portal", title: "AKTU Syllabus Portal", category: "web",
      kind: "Academic platform", year: "2026",
      summary: "A student-first academic index for syllabus, course material and previous-year resources, with a focus on search, clear navigation and responsive reading.",
      role: "Frontend and product experience",
      stack: ["JavaScript", "HTML", "CSS", "Firebase"],
      status: "Deployed",
      statusKind: "deployed",
      demo: "https://aktu-syllabus-portal.onrender.com",
      repo: "https://github.com/Dheerendra07/AKTU-Syllabus-Portal",
      note: "Render deployment is recorded as live. The current repository includes the December academic workspace redesign."
    },
    {
      id: "smart-study-path", title: "Smart Study Path", category: "product",
      kind: "Student learning platform", year: "2026",
      summary: "A broader learning platform evolving the earlier quiz product into a Learn → Practice → Assess → Understand → Improve loop, with academic content, solutions and progress intelligence.",
      role: "Product direction and full-stack implementation",
      stack: ["Node.js", "Express", "MongoDB", "PWA", "Gemini"],
      status: "In active development",
      statusKind: "building",
      demo: "",
      repo: "",
      note: "Private source repository. This is the canonical repository for the new product. The older Smart Quiz repository is retained as a legacy reference and is not the source of truth for new work."
    },
    {
      id: "smart-quiz", title: "Smart Quiz AI", category: "product",
      kind: "AI-assisted learning", year: "2026",
      summary: "An AI-powered student learning application with quiz generation, PDF-based learning flows, learning profiles and friend-sharing capabilities.",
      role: "Full-stack project development",
      stack: ["Node.js", "Express", "MongoDB", "JavaScript", "Gemini / Groq"],
      status: "Legacy app · deployed",
      statusKind: "legacy",
      demo: "https://smart-quiz-ai-t4r7.onrender.com",
      repo: "",
      note: "Private source repository. Hosted service is recorded as live. Smart Study Path is the canonical successor; this entry documents the earlier project."
    },
    {
      id: "tedxiimt", title: "TEDxIIMT Prototype", category: "web",
      kind: "Editorial event website", year: "2026",
      summary: "An editorial-style event experience for TEDxIIMT, shaped around strong typography, speaker storytelling, media reels and responsive layouts.",
      role: "Frontend implementation and visual refinement",
      stack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      status: "Deployed",
      statusKind: "deployed",
      demo: "https://tedxiimt-prototype-zeis.onrender.com",
      repo: "https://github.com/Dheerendra07/TedXiimt.prototype",
      note: "The technology list describes this project's implementation, not a claim about the portfolio owner's general skill level."
    },
    {
      id: "drip-drop", title: "Drip or Drop", category: "prototype",
      kind: "Social product prototype", year: "2026",
      summary: "A fit-rating concept where people share an outfit and receive quick community votes, with profile, streak and social features.",
      role: "Product build and interface implementation",
      stack: ["React Native", "Expo", "Supabase", "PostgreSQL"],
      status: "Web preview deployed",
      statusKind: "preview",
      demo: "https://drip-or-drop.onrender.com",
      repo: "https://github.com/Dheerendra07/drip-or-drop",
      note: "The Render endpoint is a web export/preview of a mobile-first app; the intended product targets iOS and Android."
    },
    {
      id: "pizza-house", title: "Pizza House", category: "product",
      kind: "Ordering & operations", year: "2026",
      summary: "A full-stack restaurant workflow covering customer ordering, admin operations, kitchen and delivery coordination, with payment-provider integration kept in test mode.",
      role: "Full-stack application development",
      stack: ["React", "Express", "MongoDB", "Razorpay"],
      status: "Launch preparation · test payments only",
      statusKind: "attention",
      demo: "https://pizza-house-web-n75h.onrender.com",
      repo: "https://github.com/Dheerendra07/OIBSIP-WebDev-L3-Pizza-Delivery-Full-Stack-Application",
      note: "The project README explicitly says it is not certified for real customer payments or live delivery operations. Razorpay is in Test Mode."
    },
    {
      id: "campusslot", title: "CampusSlot", category: "prototype",
      kind: "Campus booking", year: "2026",
      summary: "A campus appointment and booking concept built as a web application prototype, with an AI-enabled toolchain in the repository.",
      role: "Prototype development",
      stack: ["Vite", "TypeScript", "Node.js", "Gemini API"],
      status: "Prototype · no deployment confirmed",
      statusKind: "building",
      demo: "",
      repo: "https://github.com/Dheerendra07/CampusSlot",
      note: "A GitHub repository exists, but no matching deployed service was found in the connected Render workspace."
    }
  ],
  learningTimeline: [
    {
      month: "January", year: "2026", state: "gap",
      summary: "Activity not yet reconstructed from the available repository and credential records.",
      source: "No reliable dated source found during this audit."
    },
    {
      month: "February", year: "2026", state: "gap",
      summary: "Activity not yet reconstructed from the available repository and credential records.",
      source: "No reliable dated source found during this audit."
    },
    {
      month: "March", year: "2026", state: "gap",
      summary: "Activity not yet reconstructed from the available repository and credential records.",
      source: "No reliable dated source found during this audit."
    },
    {
      month: "April", year: "2026", state: "gap",
      summary: "Activity not yet reconstructed from the available repository and credential records.",
      source: "No reliable dated source found during this audit."
    },
    {
      month: "May", year: "2026", state: "gap",
      summary: "Activity not yet reconstructed from the available repository and credential records.",
      source: "No reliable dated source found during this audit."
    },
    {
      month: "June", year: "2026", state: "repo",
      summary: "A dated Notion learning log from 29 June records JavaScript localStorage, CSS @keyframes, :root, opacity and transform, plus SweetAlert2 toast notifications with a native-alert fallback. The first public portfolio repository was also created in June.",
      used: "Browser storage, CSS animation states and JavaScript notification patterns in frontend practice",
      source: "Notion learning log dated 29 Jun 2026, with linked CSS and JS notes. SweetAlert2 official documentation is recorded; the original source for the CSS and localStorage lessons is not recorded. First Portfolio repo commit: 25 Jun 2026.",
      links: [
        { label: "Dated learning log", url: "https://app.notion.com/p/38e4ae7bf75d80999e75d83a3ce41b90" },
        { label: "CSS animation notes", url: "https://app.notion.com/p/38e4ae7bf75d8006963edfa73366938b" },
        { label: "JavaScript / SweetAlert2 notes", url: "https://app.notion.com/p/38e4ae7bf75d8016a649f14726075174" },
        { label: "SweetAlert2 official docs", url: "https://sweetalert2.github.io/" },
        { label: "First portfolio repository", url: "https://github.com/Dheerendra07/Portfolio" }
      ]
    },
    {
      month: "July", year: "2026", state: "repo",
      summary: "Practised modern JavaScript array methods and continued the Smart Quiz application, including learning-profile and AI PDF Teacher flows.",
      used: "JavaScript practice and Smart Quiz AI implementation",
      source: "GitHub repositories: javascript-array-methods and Smart-Quiz---AI · July 2026 commit history. Original course/video source not recorded.",
      links: [
        { label: "Array methods notes", url: "https://github.com/Dheerendra07/javascript-array-methods" },
        { label: "Legacy Smart Quiz AI app", url: "https://smart-quiz-ai-t4r7.onrender.com" }
      ]
    },
    {
      month: "August", year: "2026", state: "repo",
      summary: "Worked through JSON, XML and data representation notes; explored RAG fundamentals; practised DBMS concepts such as deadlocks and SQL ranking; continued Smart Quiz features and fixes.",
      used: "RAG learning notes, database practice and AI learning workflows",
      source: "GitHub repositories: developer-learning-notes, RAG-Learning-from-scratch, DBMS-Practice-Concept and Smart-Quiz---AI. Gemini Certified Student (18 Aug) and HP LIFE credentials (19 Aug) are recorded separately below. External original learning source not recorded.",
      links: [
        { label: "Developer learning notes", url: "https://github.com/Dheerendra07/developer-learning-notes" },
        { label: "RAG learning notes", url: "https://github.com/Dheerendra07/RAG-Learning-from-scratch" },
        { label: "DBMS practice", url: "https://github.com/Dheerendra07/DBMS-Practice-Concept" }
      ]
    },
    {
      month: "September", year: "2026", state: "repo",
      summary: "Created the newer My-Portfolio structure and practised Java sorting and search patterns.",
      used: "Portfolio presentation and Java fundamentals practice",
      source: "GitHub repositories: My-Portfolio and Java-practice · 9 Sep 2026 commit history. Original lesson source not recorded.",
      links: [
        { label: "My-Portfolio", url: "https://github.com/Dheerendra07/My-Portfolio" },
        { label: "Java practice", url: "https://github.com/Dheerendra07/Java-practice" }
      ]
    },
    {
      month: "October", year: "2026", state: "repo",
      summary: "Expanded the student-learning product into Smart Study Path and initiated the CampusSlot booking prototype. The Smart Study Path history includes RBAC, content lifecycle, catalogue, AI solution caching and R2 delivery work.",
      used: "Student platform architecture and a campus booking prototype",
      source: "GitHub repositories: Smart-study-path and CampusSlot · October 2026. The repo README identifies Smart-study-path as the canonical product source.",
      links: [
        { label: "CampusSlot", url: "https://github.com/Dheerendra07/CampusSlot" }
      ]
    },
    {
      month: "November", year: "2026", state: "event",
      summary: "Worked on TEDxIIMT's visual system, responsive hero and media/reel presentation. Also qualified for IIT Bombay Techfest ZeroCode through the IIT Patna zonal round and led the NO MANUAL CODE event at IIMT.",
      used: "Editorial web experience, prompt-based prototyping and event leadership",
      source: "GitHub history: TedXiimt.prototype · November 2026. IIT Patna qualifier and NO MANUAL CODE event details are from the user's event record; source URLs not recorded.",
      links: [{ label: "TEDxIIMT repository", url: "https://github.com/Dheerendra07/TedXiimt.prototype" }]
    },
    {
      month: "December", year: "2026", state: "repo",
      summary: "Active engineering across Project Autopsy, Family Archive, LABTRACE and the AKTU Syllabus Portal. Notion also contains a documented 24-module enterprise engineering curriculum and a separate 26-topic AWS infrastructure field guide, connecting architecture, networking, cloud, backend/data, security, DevOps, observability, recovery and FinOps.",
      used: "Project engineering alongside structured system-design and AWS infrastructure study references",
      source: "GitHub project histories · December 2026. Notion Engineering Academy last edited 9 Dec 2026; AWS Field Guide last edited 6 Dec 2026. The Academy tracker records 24 deep-dive chapters expanded; the AWS guide stages remain unchecked. The capstone explicitly says real deployment, load/security/failover/restore tests and measured 10M-scale capacity were not performed.",
      links: [
        { label: "Engineering Academy · Notion", url: "https://app.notion.com/p/42e4ae7bf75d81509963eb0c6306f790" },
        { label: "AWS 26-topic Field Guide", url: "https://app.notion.com/p/42e4ae7bf75d8139baf0d42ff43974b6" },
        { label: "Enterprise Capstone", url: "https://app.notion.com/p/42e4ae7bf75d81488336e5f8bc94ba0c" },
        { label: "LABTRACE", url: "https://github.com/Dheerendra07/LABTRACE" },
        { label: "AKTU Portal", url: "https://github.com/Dheerendra07/AKTU-Syllabus-Portal" }
      ]
    }
  ],

  learningTracks: [
    {
      id: "engineering-academy",
      title: "Tech Company Engineering Academy",
      subtitle: "Zero to 10 Million Users",
      updated: "Notion · 09 Dec 2026",
      count: "24 MODULES",
      status: "24 deep-dive chapters documented",
      summary: "A long-form Hinglish study vault for understanding how a technology company is designed, built, secured, operated and scaled. The curriculum spans servers, networks, Nginx, load balancing, Linux, cloud, Docker, Kubernetes, backend architecture, databases, caching, identity, application and AI-agent security, DevOps, testing, observability, disaster recovery, distributed systems, company operations and FinOps.",
      evidence: "The module tracker marks the 24 chapter expansions complete. That records documentation work, not a claim that every topic has been mastered or deployed. Its capstone explicitly leaves real infrastructure deployment, load/security/failover/restore testing and measured 10M-scale capacity unproven.",
      notion: "https://app.notion.com/p/42e4ae7bf75d81509963eb0c6306f790",
      capstone: "https://app.notion.com/p/42e4ae7bf75d81488336e5f8bc94ba0c",
      references: [
        { label: "AWS Well-Architected", url: "https://docs.aws.amazon.com/wellarchitected/" },
        { label: "AWS IAM Best Practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
        { label: "OWASP ASVS", url: "https://owasp.org/projects/asvs" },
        { label: "NIST Cybersecurity Framework", url: "https://www.nist.gov/cyberframework" },
        { label: "OpenTelemetry", url: "https://opentelemetry.io/docs/" },
        { label: "FinOps Framework", url: "https://www.finops.org/framework/" }
      ]
    },
    {
      id: "aws-field-guide",
      title: "AWS Engineer Field Guide",
      subtitle: "26 Connected Infrastructure Topics",
      updated: "Notion · 06 Dec 2026",
      count: "26 TOPICS",
      status: "Reference guide drafted · learning stages not marked complete",
      summary: "Connects the infrastructure journey end to end: Route 53, S3, WAF and network firewalls, VPC routing, Regions and Availability Zones, hybrid data-centre connectivity, EKS Anywhere, ALB, database and DR networks, RDS, Direct Connect, CloudWatch, CloudTrail, Grafana, Jaeger, Kiali, Splunk, SIEM, IAM, SOC and disaster recovery.",
      evidence: "The source page contains five learning stages, all still unchecked. The guide explicitly distinguishes its study notes and conceptual diagrams from a production deployment blueprint.",
      notion: "https://app.notion.com/p/42e4ae7bf75d8139baf0d42ff43974b6",
      folder: "https://app.notion.com/p/42e4ae7bf75d81d68aecf3ecfddb614c",
      references: [
        { label: "Amazon Route 53", url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html" },
        { label: "Amazon VPC", url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html" },
        { label: "Amazon EKS", url: "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html" },
        { label: "Amazon RDS", url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html" },
        { label: "Amazon CloudWatch", url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html" },
        { label: "Grafana", url: "https://grafana.com/docs/" },
        { label: "Jaeger", url: "https://www.jaegertracing.io/docs/" }
      ]
    }
  ],
  credentials: [
    {
      title: "Gemini Certified Student", issuer: "Google", date: "18 Aug 2026",
      detail: "Credential recorded as valid through 2029.",
      url: "https://www.credly.com/users/dheerendra-singh.e4830387",
      sourceStatus: "Profile-level link; individual award URL not recorded."
    },
    {
      title: "HP LIFE — AI", issuer: "HP LIFE", date: "19 Aug 2026",
      detail: "AI learning credential.",
      url: "https://www.credly.com/users/dheerendra-singh.e4830387",
      sourceStatus: "Profile-level link; individual award URL not recorded."
    },
    {
      title: "HP LIFE — Agile Project Management", issuer: "HP LIFE", date: "19 Aug 2026",
      detail: "Project management learning credential.",
      url: "https://www.credly.com/users/dheerendra-singh.e4830387",
      sourceStatus: "Profile-level link; individual award URL not recorded."
    },
    {
      title: "HP LIFE Ambassador", issuer: "HP LIFE", date: "19 Aug 2026",
      detail: "Ambassador recognition.",
      url: "https://www.credly.com/users/dheerendra-singh.e4830387",
      sourceStatus: "Profile-level link; individual award URL not recorded."
    },
    {
      title: "Google Cloud BigQuery ML Skill Badge", issuer: "Google Cloud", date: "Date not recorded",
      detail: "Hands-on skill badge.",
      url: "https://www.credly.com/users/dheerendra-singh.e4830387",
      sourceStatus: "Profile-level link; individual award URL not recorded."
    },
    {
      title: "Deloitte Technology Job Simulation", issuer: "Deloitte / Forage", date: "Date not recorded",
      detail: "Technology job simulation.",
      url: "https://www.credly.com/users/dheerendra-singh.e4830387",
      sourceStatus: "Credential named in the existing portfolio record; individual award URL not recorded."
    },
    {
      title: "Forage Product Management Job Simulation", issuer: "Forage", date: "Date not recorded",
      detail: "Product management job simulation.",
      url: "https://www.credly.com/users/dheerendra-singh.e4830387",
      sourceStatus: "Credential named in the existing portfolio record; individual award URL not recorded."
    }
  ],
  skillGroups: [
    {
      title: "Building",
      items: ["JavaScript", "Node.js", "Express.js", "HTML", "CSS", "REST APIs"]
    },
    {
      title: "Data & platforms",
      items: ["SQL / MySQL", "MongoDB", "Git & GitHub", "Postman", "Java"]
    },
    {
      title: "Exploring & applying",
      items: ["RAG fundamentals", "LLM APIs", "AI-assisted workflows", "AWS foundations"]
    }
  ]
};