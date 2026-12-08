export type Contact = {
  address?: string;
  phone?: string;
  email: string;
  linkedin: string;
  website: string;
};

export type ImpactMetric = {
  value: string;
  label: string;
};

export type Experience = {
  title: string;
  organization: string;
  period: string;
  summary?: string;
  highlights: string[];
  tags: string[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const resume = {
  name: 'Josh Mondragon',
  title: 'Director of Software Engineering & Systems Architect',
  seoDescription:
    'Over 25 years delivering mission-critical software for the defense sector.',
  clearances: ['Active Top Secret / SCI (TS/SCI)', 'Active Secret'],
  summary:
    'Director of Software Engineering & Systems Architect with over 25 years of experience designing, coding, securing, and operationalizing mission-critical software for the defense sector. Blends active technical contribution across full-stack architecture (C#, Python, React, AI/RAG pipelines) with leadership of cross-functional engineering teams to accelerate Authority to Operate (ATO) delivery across multi-cloud and multi-classification networks (IL-4 through IL-6 / Unclassified to TS/SCI) for Space Force, Army, NRO, and NASA missions.',
  contact: {
    address: import.meta.env.RESUME_ADDRESS,
    phone: import.meta.env.RESUME_PHONE,
    email: 'josh.mondragon@outlook.com',
    linkedin: 'linkedin.com/in/joshmondragon',
    website: 'joshmondragon.com',
  } satisfies Contact,
  impacts: [
    { value: 'Over 25 years', label: 'Defense Delivery' },
    { value: '25%', label: 'Annual Cloud Cost Savings' },
    { value: 'Over $2B / Over 800,000', label: 'Inventory Value / Items Managed' },
    { value: '3 FTEs', label: 'Capacity Automated via 3D Simulation' },
  ] satisfies ImpactMetric[],
  experience: [
    {
      title: 'Director, Software Engineering',
      organization: 'SIGMATECH, INC.',
      period: 'March 2023 – Present',
      highlights: [
        'Lead, mentor, and contribute to architecture and production code alongside a cross-functional team of 15 software engineers, platform engineers, cybersecurity specialists, and IT staff across more than six concurrent defense software contracts for the U.S. Army, Space Systems Command (SSC), Space Operations Command (SpOC), and National Security Space Institute (NSSI).',
        'Developed cloud migration strategies transitioning legacy defense platforms to Cloud One (AWS / Azure IL-6), achieving 25% annual cloud cost savings through PaaS integration and service right-sizing. Standardized automated GitLab CI/CD and Docker pipelines with embedded security scanning to streamline RMF accreditations across IL-4 through IL-6 environments.',
        'Built a Space Operations Command application tracking weapon system progression through multi-step operational integration and fielding workflows, then secured its SIPR (IL-6) accreditation—consolidating OPR/OCR task dependencies into automated executive readiness dashboards for senior leader briefings.',
        'Co-developed self-contained, air-gap-capable AI student assistants powered by locally hosted LLMs and custom retrieval pipelines—delivering real-time course Q&A and native-language translation for international partner-nation training, engineered to scale from unclassified classrooms into collateral networks.',
        'Guided design and core development of a Cesium-based Common Operating Picture (COP) operating in a closed, air-gapped network for national security space capstone exercises—featuring MIL-STD-2525 symbology, threat/coverage overlays, and real-time event injects that automated scenario orchestration and eliminated 3 FTEs of manual overhead.',
        'Led the replacement of fragmented Access databases and Excel spreadsheets with a centralized relational database ingesting over 2 million records across authoritative Army systems of record—normalizing historical workload and FTE metrics to power predictive modeling for Foreign Military Sales (FMS) funding advocacy.',
        'Directed scaling of a 90-day MVP into a multi-warehouse inventory platform managing over $2B in assets and over 800,000 items across approximately 150 Army programs (Apache, Black Hawk, UAS), integrating Zebra RFID printing, handheld scanners, single-sweep Tower Inventory Systems, digital signatures, and automated DD Form 1149 / COSIS workflows.',
        'Created a centralized data hub and interactive Business Intelligence dashboard suite (Metabase) for senior defense academic leadership, unifying custom Student Management Systems demographics with Qualtrics survey telemetry across all courses to inform curriculum and resource decisions.',
      ],
      tags: [],
    },
    {
      title: 'Senior Software Engineer & Information System Security Manager (ISSM)',
      organization: 'SIGMATECH, INC.',
      period: 'June 2003 – March 2023',
      highlights: [
        'Led more than 20 years of continuous development and modernization for the Launch Information Support Network (LISN)—the single authoritative U.S. Space Force platform for defense, civil, and commercial launch scheduling, forecasting, and historical tracking across a space launch budget of over $1.2B.',
        'Delivered mission-critical data pipelines and full-stack workflows (.NET Core, React, SQL) relied upon daily by DoD, NASA, NRO, NOAA, MDA, and commercial launch partners (SpaceX, ULA, Blue Origin, RocketLab).',
        'Served as primary technical and cybersecurity lead to author security packages, remediate vulnerabilities, enforce DISA STIGs, and secure consecutive Authorities to Operate (ATOs) across two generational frameworks—transitioning the enterprise platform from DIACAP to RMF compliance.',
      ],
      tags: [],
    },
    {
      title: 'Spacelift Analyst',
      organization: 'SPACE SYSTEMS COMMAND',
      period: 'June 2003 – March 2023',
      highlights: [
        'Served as contract lead for the HQ AFSPC Launch Services Office, executing OpGAP Monte Carlo simulations for satellite constellation health to build the National Launch Forecast and 3-year Spacelift Manifest.',
        'Briefed General Officer-level Current Launch Schedule Review Boards (CLSRB) alongside leadership from DoD, FAA, NASA, NOAA, NRO, SpaceX, and ULA.',
      ],
      tags: [],
    },
    {
      title: 'Director, Information Technology',
      organization: 'PIPEWORKS STUDIO / METATEQ',
      period: 'April 2020 – 2021',
      highlights: [
        'Implemented and deployed Zero Trust security controls enabling seamless, secure remote development for more than 30 producers, designers, artists, and engineers during COVID-19 while enforcing 100% DISA STIG compliance across corporate and cloud assets.',
      ],
      tags: [],
    },
    {
      title: 'Software & Cybersecurity Consultant (ISSO)',
      organization: 'INDEPENDENT CONSULTANT',
      period: 'March 2016 – 2020',
      highlights: [
        'Developed and maintained custom full-stack web and mobile applications for a diverse portfolio of commercial clients, managing end-to-end delivery from requirements through production support.',
        'Provided specialized Information System Security Officer (ISSO) consulting to defense contractors and commercial clients, defining defense-in-depth access controls, performing continuous monitoring, and mitigating operational risks aligned with DoD compliance frameworks.',
      ],
      tags: [],
    },
    {
      title: 'Staff Consultant',
      organization: 'DSOFT TECHNOLOGY',
      period: 'October 1998 – December 2002',
      highlights: [
        'Designed and built client-server and web applications in C# and the .NET Framework for defense and commercial clients.',
      ],
      tags: [],
    },
  ] satisfies Experience[],
  skills: [
    {
      title: 'Leadership & Delivery',
      skills: ['Technical Directorship', 'Systems Architecture', 'DevSecOps', 'Agile/Scrum', 'RMF Accreditation (IL-4 to IL-6)', 'Cloud Cost Optimization'],
    },
    {
      title: 'Languages & Frameworks',
      skills: ['C#', 'Python', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Angular', 'Node.js', '.NET Core', 'RESTful APIs'],
    },
    {
      title: 'AI & Data Engineering',
      skills: ['Local/Air-Gapped LLMs', 'RAG Pipelines', 'Multilingual NLP', 'ETL Data Warehousing', 'Metabase BI', 'Cesium 3D Geospatial'],
    },
    {
      title: 'Cloud & DevOps',
      skills: ['AWS', 'Azure (IL-6)', 'Cloud One', 'Docker', 'Kubernetes', 'OpenShift', 'GitLab CI/CD', 'Jenkins', 'VMware vSphere', 'Proxmox'],
    },
    {
      title: 'Databases',
      skills: ['PostgreSQL', 'MSSQL', 'MySQL', 'SQLite', 'MongoDB', 'CouchDB'],
    },
    {
      title: 'Cybersecurity & Compliance',
      skills: ['ISSM/ISSO Leadership', 'DISA STIG Enforcement', 'Zero Trust Architecture', 'DIACAP / RMF', 'RBAC'],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      title: 'Colorado Technical University',
      detail: 'Computer Science Studies (2003 – 2007)',
    },
    {
      title: 'Northwestern State University of Louisiana',
      detail: 'Computer Science Studies (1991 – 1992)',
    },
  ],
};
