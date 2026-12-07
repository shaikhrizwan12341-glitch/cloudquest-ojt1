import type { CloudModule } from '../types/assessment';

export const MODULES_PART_1: CloudModule[] = [
  {
    id: 1,
    code: 'MOD-01',
    nosCode: 'SSC/Q8302 • Unit 1',
    title: 'IT-ITeS/BPM Industry — An Introduction',
    domain: 'Industry Foundations',
    questions: [
      {
        id: 'm01-q01',
        number: 1,
        prompt:
          "According to the handbook, what percentage of India's GDP did the IT sector contribute in FY22, and what was its projected share by 2025?",
        options: ['5.2% and 8%', '7.4% and 10%', '9.1% and 12%', '6.0% and 9%'],
        correctIndex: 1,
      },
      {
        id: 'm01-q02',
        number: 2,
        prompt:
          'A global bank outsources its customer support desk, medical coding, and back-office data processing to a Mumbai firm to lower operational costs. Which segment best describes this service?',
        options: [
          'Core Hardware Manufacturing',
          'ITeS / BPM',
          'Embedded Systems Engineering',
          'Semiconductor Design',
        ],
        correctIndex: 1,
      },
      {
        id: 'm01-q03',
        number: 3,
        prompt:
          'How does the output of the IT sector fundamentally differ from the ITeS sector?',
        options: [
          'IT produces intangible services; ITeS produces physical servers',
          'IT produces tangible tech solutions like software; ITeS delivers intangible process optimization services',
          'IT only serves domestic firms; ITeS only serves government bodies',
          'IT requires zero programming; ITeS requires assembly-level coding',
        ],
        correctIndex: 1,
      },
      {
        id: 'm01-q04',
        number: 4,
        prompt:
          'An enterprise wants to modernize a legacy monolithic retail app so teams can release features weekly without full-system downtime. Which evolution trend from Unit 1.2 applies best?',
        options: [
          'Shift to Waterfall and dumb terminals',
          'Microservices architecture with CI/CD pipelines',
          'Static HTML websites without APIs',
          'Manual server provisioning',
        ],
        correctIndex: 1,
      },
      {
        id: 'm01-q05',
        number: 5,
        prompt:
          'Which emerging platform disruption empowers non-developers to build business applications rapidly, reducing dependence on traditional coding?',
        options: [
          'Mainframe Virtualization',
          'Low-Code and No-Code Platforms',
          'Legal Process Outsourcing',
          'Cold Storage Systems',
        ],
        correctIndex: 1,
      },
      {
        id: 'm01-q06',
        number: 6,
        prompt:
          "During a cloud migration, a Cloud Engineer locks every database and workflow into one provider's proprietary APIs without documenting configurations. Which two Don'ts from Unit 1.3.2 were violated?",
        options: [
          'Cost over-optimization and agile testing',
          'Vendor lock-in and neglecting documentation',
          'Over-communicating and continuous learning',
          'Implementing IAM and encrypting backups',
        ],
        correctIndex: 1,
      },
      {
        id: 'm01-q07',
        number: 7,
        prompt:
          'Which career path focuses specifically on automating the software development lifecycle and building CI/CD pipelines to bridge development and operations?',
        options: [
          'Technical Evangelist',
          'DevOps Engineer',
          'LPO Specialist',
          'Data Entry Analyst',
        ],
        correctIndex: 1,
      },
      {
        id: 'm01-q08',
        number: 8,
        prompt:
          'A smart-factory client needs ultra-low latency sensor processing directly on the factory floor instead of sending raw data to a distant cloud region. Which IT-ITeS disruption solves this?',
        options: [
          'Edge Computing',
          'Business Process Outsourcing',
          'Electronic Publishing',
          'Game Process Outsourcing',
        ],
        correctIndex: 0,
      },
      {
        id: 'm01-q09',
        number: 9,
        prompt:
          'Which key attribute enables a Cloud Architect to explain complex cloud failover designs clearly to non-technical C-suite executives?',
        options: [
          'Siloed decision-making',
          "Translating technical concepts into layman's terms",
          'Hardware soldering skills',
          'Avoiding stakeholder feedback',
        ],
        correctIndex: 1,
      },
      {
        id: 'm01-q10',
        number: 10,
        prompt:
          'Which combination represents Progressive Web App (PWA) capabilities highlighted in web/mobile evolution?',
        options: [
          'Kernel-level virtualization and hypervisors',
          'Offline functionality and push notifications in web apps',
          'Proprietary desktop installers only',
          'Dedicated on-premise mainframes',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 2,
    code: 'MOD-02',
    nosCode: 'SSC/Q8302 • Unit 2',
    title: 'Future Skills — An Introduction',
    domain: 'Emerging Technologies',
    questions: [
      {
        id: 'm02-q01',
        number: 1,
        prompt:
          "FutureSkills Prime, India's Technology Skilling Hub, is a collaborative initiative between NASSCOM and which government ministry?",
        options: [
          'Ministry of Finance',
          'MeitY (Ministry of Electronics and Information Technology)',
          'Ministry of Home Affairs',
          'Ministry of Commerce',
        ],
        correctIndex: 1,
      },
      {
        id: 'm02-q02',
        number: 2,
        prompt:
          "Which global consulting firm led the study under NASSCOM's Skills of the Future Workgroup to identify emerging technologies and reskilling needs?",
        options: ['McKinsey', 'Boston Consulting Group (BCG)', 'Deloitte', 'Accenture'],
        correctIndex: 1,
      },
      {
        id: 'm02-q03',
        number: 3,
        prompt:
          'How many emerging technologies, job roles, and skills does the NASSCOM Future Skills initiative span?',
        options: [
          '5 technologies, 20+ roles, 50+ skills',
          '10 technologies, 70+ roles, 155+ skills',
          '15 technologies, 100+ roles, 300+ skills',
          '8 technologies, 40+ roles, 90+ skills',
        ],
        correctIndex: 1,
      },
      {
        id: 'm02-q04',
        number: 4,
        prompt:
          'A finance company has 200 employees spending 4 hours daily copying invoice numbers from PDFs into an ERP portal. Which Future Skills occupation should they hire to automate these repetitive rule-based tasks?',
        options: [
          'AR/VR Developer',
          'RPA (Robotic Process Automation) Specialist',
          'UX Designer',
          'Content Creator',
        ],
        correctIndex: 1,
      },
      {
        id: 'm02-q05',
        number: 5,
        prompt:
          'An e-commerce brand notices users abandon checkout because the mobile interface is confusing. Which Future Skills role is primarily responsible for making digital products intuitive and aligned with user expectations?',
        options: [
          'Blockchain Developer',
          'User Experience (UX) Designer',
          'IoT Specialist',
          'Cloud Architect',
        ],
        correctIndex: 1,
      },
      {
        id: 'm02-q06',
        number: 6,
        prompt:
          'Which of the following is NOT one of the 10 emerging technologies explicitly listed under Future Skills in Unit 2.1.1?',
        options: [
          '3D Printing',
          'Robotic Process Automation',
          'Quantum Cryptography',
          'Virtual Reality',
        ],
        correctIndex: 2,
      },
      {
        id: 'm02-q07',
        number: 7,
        prompt:
          'A logistics startup wants tamper-proof shipment tracking with automated smart contracts across 12 suppliers. Which Future Skills specialist fits this mandate?',
        options: [
          'Blockchain Developer',
          'Digital Marketing Specialist',
          'Data Analyst',
          'Content Manager',
        ],
        correctIndex: 0,
      },
      {
        id: 'm02-q08',
        number: 8,
        prompt:
          'The Rise of the Gig Economy trend in Future Skills primarily requires professionals to develop which non-technical strengths?',
        options: [
          'Strict single-employer loyalty',
          'Entrepreneurial skills, self-management, and adaptability',
          'Manual assembly-line supervision',
          'Mainframe COBOL maintenance',
        ],
        correctIndex: 1,
      },
      {
        id: 'm02-q09',
        number: 9,
        prompt:
          'A city deploys 50,000 connected air-quality sensors streaming real-time data to a central dashboard. Which two Future Skills roles collaborate most directly on device connectivity and insight extraction?',
        options: [
          'IoT Specialist and Data Analyst',
          'AR Developer and Content Creator',
          'UX Designer and Digital Marketer',
          'RPA Specialist and 3D Printing Technician',
        ],
        correctIndex: 0,
      },
      {
        id: 'm02-q10',
        number: 10,
        prompt:
          'Which Future Skills trend directly drives the rising demand for green technologies and eco-friendly software development?',
        options: [
          'Globalization',
          'Sustainable Practices',
          'Virtual Reality Adoption',
          'Human-Centric Design',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 3,
    code: 'MOD-03',
    nosCode: 'SSC/Q8302 • Unit 3',
    title: 'Basics of Cloud Computing & Regulatory Standards',
    domain: 'Cloud Fundamentals',
    questions: [
      {
        id: 'm03-q01',
        number: 1,
        visualId: 'gcp',
        prompt:
          'Look at the cloud platform logo above. Which major public cloud provider (featured in Unit 3.1.10 for BigQuery and Compute Engine) does this icon represent?',
        options: [
          'Amazon Web Services (AWS)',
          'Microsoft Azure',
          'Google Cloud Platform (GCP)',
          'Alibaba Cloud',
        ],
        correctIndex: 2,
      },
      {
        id: 'm03-q02',
        number: 2,
        quote: 'Cloud is about how you do computing, not where you do computing.',
        prompt:
          'Which former VMware CEO said this famous line emphasizing operational agility over physical server location?',
        options: ['Paul Maritz', 'Steve Jobs', 'Larry Page', 'Satya Nadella'],
        correctIndex: 0,
      },
      {
        id: 'm03-q03',
        number: 3,
        prompt:
          "During a Diwali flash sale, an e-commerce site's traffic jumps 15x in 10 minutes, and the cloud automatically provisions extra compute instances—then scales them back down at midnight. Which essential cloud characteristic is this?",
        options: [
          'Broad Network Access',
          'Rapid Elasticity',
          'Data Separation',
          'Multi-tenancy',
        ],
        correctIndex: 1,
      },
      {
        id: 'm03-q04',
        number: 4,
        prompt:
          'A startup wants developers to push Python web code directly without managing OS patches, virtual machines, or runtime middleware. Which cloud service model should they select?',
        options: [
          'IaaS (e.g., AWS EC2)',
          'PaaS (e.g., Google App Engine / Heroku)',
          'SaaS (e.g., Salesforce)',
          'Bare-Metal Colocation',
        ],
        correctIndex: 1,
      },
      {
        id: 'm03-q05',
        number: 5,
        prompt:
          'In what year did Amazon Web Services (AWS) launch, pioneering Infrastructure as a Service (IaaS)?',
        options: ['2001', '2006', '2010', '2014'],
        correctIndex: 1,
      },
      {
        id: 'm03-q06',
        number: 6,
        prompt:
          'A hospital stores sensitive Electronic Health Records (EHR) on an on-premise private cluster for strict regulatory control, while bursting anonymized research analytics to AWS during peak weeks. Which deployment model is this?',
        options: [
          'Pure Public Cloud',
          'Hybrid Cloud',
          'Community SaaS',
          'Single-Tenant Edge',
        ],
        correctIndex: 1,
      },
      {
        id: 'm03-q07',
        number: 7,
        prompt:
          'An EdTech app collects personal profile information from 10-year-old students in the United States. Which federal law strictly requires verifiable parental consent?',
        options: ['SOX', 'HIPAA', 'COPPA', 'PCI DSS'],
        correctIndex: 2,
      },
      {
        id: 'm03-q08',
        number: 8,
        prompt:
          'A European SaaS company wants a cloud-specific international standard focused strictly on protecting Personally Identifiable Information (PII) in public clouds. Which ISO standard targets PII in the cloud?',
        options: ['ISO/IEC 27001', 'ISO/IEC 27017', 'ISO/IEC 27018', 'ISO 9001'],
        correctIndex: 2,
      },
      {
        id: 'm03-q09',
        number: 9,
        prompt:
          'Which U.S. government standard specifies rigorous security requirements specifically for cryptographic modules used to protect sensitive data?',
        options: ['FedRAMP', 'FIPS 140-2', 'ITIL', 'CCPA'],
        correctIndex: 1,
      },
      {
        id: 'm03-q10',
        number: 10,
        prompt:
          'A hotel chain deploys a cloud-based Property Management System (PMS) and analytics engine to dynamically optimize room pricing and maximize RevPAR. Which industry vertical use case is this?',
        options: [
          'Manufacturing (MES)',
          'Hospitality and Travel',
          'Finance and Banking',
          'Government Open Data',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 4,
    code: 'MOD-04',
    nosCode: 'SSC/Q8302 • Unit 4',
    title: 'Principles of Strategy',
    domain: 'Strategic Management',
    questions: [
      {
        id: 'm04-q01',
        number: 1,
        prompt:
          'Only three hyperscalers control over 65% of global public cloud infrastructure spending. Which industry structure concept does this illustrate?',
        options: [
          'Low Market Concentration',
          'High Market Concentration',
          'Decline Stage',
          'Zero Barriers to Entry',
        ],
        correctIndex: 1,
      },
      {
        id: 'm04-q02',
        number: 2,
        prompt:
          'A new cloud startup cannot compete with AWS on global data center scale, so it builds a specialized HIPAA-compliant cloud exclusively for small dental clinics in Maharashtra. Which competitive strategy is this?',
        options: [
          'Cost Leadership',
          'Focus / Niche Targeting',
          'Mass Diversification',
          'Vertical Liquidation',
        ],
        correctIndex: 1,
      },
      {
        id: 'm04-q03',
        number: 3,
        prompt:
          "In Michael Porter's Value Chain, which of the following is classified as a supporting activity rather than a primary activity?",
        options: [
          'Inbound Logistics',
          'Outbound Logistics',
          'Procurement & Technology Development',
          'Marketing and Sales',
        ],
        correctIndex: 2,
      },
      {
        id: 'm04-q04',
        number: 4,
        prompt:
          'An existing cloud backup vendor launches a brand-new AI cybersecurity product targeting an entirely new healthcare market. In the Ansoff Matrix, which growth strategy is this?',
        options: [
          'Market Penetration',
          'Market Development',
          'Product Development',
          'Diversification',
        ],
        correctIndex: 3,
      },
      {
        id: 'm04-q05',
        number: 5,
        prompt:
          'Which four perspectives make up the Balanced Scorecard strategic management framework?',
        options: [
          'Cost, Speed, Quality, Risk',
          'Financial, Customer, Internal Processes, Learning and Growth',
          'Strengths, Weaknesses, Opportunities, Threats',
          'Suppliers, Buyers, Entrants, Substitutes',
        ],
        correctIndex: 1,
      },
      {
        id: 'm04-q06',
        number: 6,
        prompt:
          'Before recommending a multi-cloud strategy, an architect analyzes rivalry among competitors, threat of new entrants, bargaining power of buyers/suppliers, and threat of substitutes. Which framework is being used?',
        options: [
          'Ansoff Matrix',
          "Porter's Five Forces",
          'Zachman Framework',
          'SWOT Analysis',
        ],
        correctIndex: 1,
      },
      {
        id: 'm04-q07',
        number: 7,
        prompt: 'What are the four sequential stages of the Industry Life Cycle?',
        options: [
          'Planning, Execution, Monitoring, Closing',
          'Introduction, Growth, Maturity, Decline',
          'Ideation, Coding, Testing, Deployment',
          'Assess, Strategize, Migrate, Optimize',
        ],
        correctIndex: 1,
      },
      {
        id: 'm04-q08',
        number: 8,
        prompt:
          'A SaaS brand changes its tagline, colors, and core message every two months, confusing enterprise buyers. Which key principle of Positioning Strategy is being violated?',
        options: [
          'High Capital Barrier',
          'Consistency and Continuity',
          'Economies of Scale',
          'Cost Leadership',
        ],
        correctIndex: 1,
      },
      {
        id: 'm04-q09',
        number: 9,
        prompt:
          'What does a Unique Value Proposition (UVP) accomplish in a positioning strategy?',
        options: [
          'Lists employee salaries and office locations',
          "Articulates the unique benefits that set a company's offering apart from competitors",
          'Calculates server depreciation rates',
          'Defines firewall port rules',
        ],
        correctIndex: 1,
      },
      {
        id: 'm04-q10',
        number: 10,
        prompt:
          "An engineer notices a colleague's vendor recommendation secretly favors a friend's company over a safer, cheaper provider. Applying Ethical Decision-Making, what is the first guiding principle required?",
        options: [
          'Clarity, objectivity, and transparency without personal bias',
          'Blind loyalty to teammates',
          'Hiding cost trade-offs from executives',
          'Skipping stakeholder perspectives',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 5,
    code: 'MOD-05',
    nosCode: 'SSC/Q8302 • Unit 5',
    title: 'Basics of Architecture',
    domain: 'Enterprise Architecture',
    questions: [
      {
        id: 'm05-q01',
        number: 1,
        prompt:
          'The Zachman Framework classifies enterprise architecture artifacts across which six interrogative perspectives?',
        options: [
          'Cost, Time, Scope, Quality, Risk, Value',
          'What, How, Where, Who, When, Why',
          'Plan, Build, Run, Monitor, Secure, Retire',
          'People, Process, Cloud, Edge, Data, Network',
        ],
        correctIndex: 1,
      },
      {
        id: 'm05-q02',
        number: 2,
        prompt:
          'An enterprise architect builds Platform-Independent Models (PIMs) of core banking logic and transforms them into Platform-Specific Models (PSMs) for AWS and Azure. Which EA method is this?',
        options: [
          'Agile EA',
          'Model-Driven Architecture (MDA)',
          'DODAF',
          'Waterfall EA',
        ],
        correctIndex: 1,
      },
      {
        id: 'm05-q03',
        number: 3,
        quote:
          'The cloud services companies of all sizes... The cloud is for everyone. The cloud is a democracy.',
        prompt:
          'Which Salesforce founder championed cloud democratization through multi-tenant architecture?',
        options: ['Marc Benioff', 'Elon Musk', 'Linus Torvalds', 'Bill Gates'],
        correctIndex: 0,
      },
      {
        id: 'm05-q04',
        number: 4,
        prompt:
          'Which international standard provides the formal framework and guidelines specifically for Architecture Description of software-intensive systems?',
        options: ['ISO/IEC 27018', 'ISO/IEC/IEEE 42010', 'FIPS 140-2', 'PCI DSS'],
        correctIndex: 1,
      },
      {
        id: 'm05-q05',
        number: 5,
        prompt:
          'A European public-sector cloud project must ensure open standards, reusability, and seamless data exchange across EU government agencies. Which framework directly applies?',
        options: [
          'MODAF',
          'European Interoperability Framework (EIF)',
          'HIPAA',
          'DODAF',
        ],
        correctIndex: 1,
      },
      {
        id: 'm05-q06',
        number: 6,
        prompt:
          'What is the single most critical first success factor for securing organizational momentum in a TOGAF implementation?',
        options: [
          'Buying the most expensive hardware',
          'Executive Sponsorship and buy-in',
          'Eliminating the architecture repository',
          'Skipping stakeholder engagement',
        ],
        correctIndex: 1,
      },
      {
        id: 'm05-q07',
        number: 7,
        prompt:
          'Two cloud designs meet functional needs: Option A is fast to launch but creates severe vendor lock-in; Option B takes 3 extra weeks but uses portable containers with lower 3-year TCO. Which step in Unit 5.1.4 resolves this choice?',
        options: [
          'Ignoring current state architecture',
          'Conducting a structured Trade-off Analysis',
          'Skipping the transition plan',
          'Removing governance reviews',
        ],
        correctIndex: 1,
      },
      {
        id: 'm05-q08',
        number: 8,
        prompt:
          'Which pair of Enterprise Architecture frameworks was created specifically for defense ministries in the US and UK respectively?',
        options: [
          'TOGAF and Zachman',
          'DODAF and MODAF',
          'FEAF and EIF',
          'COBIT and ITIL',
        ],
        correctIndex: 1,
      },
      {
        id: 'm05-q09',
        number: 9,
        prompt: 'How does Agile EA differ from rigid traditional enterprise architecture?',
        options: [
          'It avoids all documentation permanently',
          'It delivers value incrementally through cross-functional teams, frequent feedback, and lightweight governance',
          'It forbids automation tools',
          'It prohibits stakeholder input until final launch',
        ],
        correctIndex: 1,
      },
      {
        id: 'm05-q10',
        number: 10,
        prompt:
          "An architect maps the gap between an organization's Current State Architecture and Target State Architecture. What deliverable must be created next to guide execution?",
        options: [
          'A Transition Plan with milestones, governance, and change management',
          'A marketing brochure',
          'An employee payroll sheet',
          'A static hardware warranty',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 6,
    code: 'MOD-06',
    nosCode: 'SSC/N8305',
    title: 'Business Requirement Analysis',
    domain: 'Requirements Engineering',
    questions: [
      {
        id: 'm06-q01',
        number: 1,
        prompt:
          'Before recommending AWS migration to a mid-sized retail client, you evaluate their compute needs, financial limits, PCI compliance, staff cloud skills, and 5-year expansion plans. What process are you performing?',
        options: [
          'Penetration Testing',
          "Identifying a Client's Profile for Cloud Feasibility",
          'Code Refactoring',
          'Network Packet Sniffing',
        ],
        correctIndex: 1,
      },
      {
        id: 'm06-q02',
        number: 2,
        prompt:
          'Midway through a cloud project, a department head casually emails developers asking for three unapproved analytics dashboards. Which BRD (Business Requirements Document) section prevents this scope creep?',
        options: [
          'Appendices',
          'Scope Definition & Change Control Process',
          'UI Color Palette',
          'Glossary',
        ],
        correctIndex: 1,
      },
      {
        id: 'm06-q03',
        number: 3,
        prompt:
          'In a BRD, "The portal must encrypt all customer records using AES-256 and maintain 99.95% uptime" is an example of what type of requirement?',
        options: [
          'Functional Requirement',
          'Non-Functional Requirement',
          'Business Rule',
          'Assumption',
        ],
        correctIndex: 1,
      },
      {
        id: 'm06-q04',
        number: 4,
        prompt:
          'To decide which on-premise servers must migrate with zero downtime first, a Cloud Engineer assesses how operational disruption of each system impacts revenue and regulatory penalties. Which methodology is this?',
        options: [
          'Business Impact Analysis (BIA)',
          'Unit Testing',
          'Load Balancing',
          'A/B Marketing',
        ],
        correctIndex: 0,
      },
      {
        id: 'm06-q05',
        number: 5,
        prompt:
          'What is the correct sequence of steps in the IT Asset Classification Methodology (Unit 6.1.5)?',
        options: [
          'Documentation → Risk Assessment → Scoring',
          'Risk Assessment → Business Impact Analysis → Criticality Criteria → Scoring & Ranking → Documentation',
          'Purchasing → Deployment → Billing',
          'Coding → Testing → Deletion',
        ],
        correctIndex: 1,
      },
      {
        id: 'm06-q06',
        number: 6,
        prompt:
          "During requirement elicitation, the hospital's Chief Radiologist clarifies strict diagnostic image retention laws that IT staff didn't know. Which stakeholder category does this person represent?",
        options: [
          'Subject Matter Expert (SME)',
          'External Cloud Vendor',
          'End-User Tester Only',
          'Network Admin',
        ],
        correctIndex: 0,
      },
      {
        id: 'm06-q07',
        number: 7,
        prompt: 'What is the purpose of Acceptance Criteria inside a BRD?',
        options: [
          'Listing vendor pricing discounts',
          'Defining measurable benchmarks to validate and test whether the final solution satisfies business requirements',
          'Recording team attendance',
          'Selecting office furniture',
        ],
        correctIndex: 1,
      },
      {
        id: 'm06-q08',
        number: 8,
        prompt:
          'Which of the following is a valid Requirement Elicitation technique listed in Unit 6.1.2?',
        options: [
          'Interviews, surveys, workshops, and observations',
          'DDoS simulation',
          'DNS spoofing',
          'Server decommissioning',
        ],
        correctIndex: 0,
      },
      {
        id: 'm06-q09',
        number: 9,
        prompt:
          'After documenting requirements, you hold a walkthrough with business users to confirm nothing was misunderstood before architecture design begins. Which fundamental element of BRA is this?',
        options: [
          'Requirement Validation',
          'Requirement Disposal',
          'Cost Amortization',
          'Hardware Provisioning',
        ],
        correctIndex: 0,
      },
      {
        id: 'm06-q10',
        number: 10,
        prompt:
          'Which stakeholder group is primarily responsible for providing strategic direction, allocating budget/resources, and making go/no-go investment decisions?',
        options: [
          'Helpdesk Agents',
          'Executives and Decision Makers',
          'QA Interns',
          'Database Administrators',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 7,
    code: 'MOD-07',
    nosCode: 'SSC/N8305',
    title: 'Enterprise Guidelines',
    domain: 'Governance & Compliance',
    questions: [
      {
        id: 'm07-q01',
        number: 1,
        visualId: 'git',
        prompt:
          'Unit 7.1.10 highlights this category of tool as essential for tracking code changes, issues, and contributor collaboration in open-source cloud projects. Which tool/concept does this symbol represent?',
        options: [
          'Apache Kafka',
          'Git (Version Control Branching)',
          'Nagios Alerting',
          'Redis Cache',
        ],
        correctIndex: 1,
      },
      {
        id: 'm07-q02',
        number: 2,
        prompt:
          'A security auditor asks for a visual diagram showing every process, data store, and path through which customer PII travels across your cloud apps to spot bottlenecks. Which methodology should you deliver?',
        options: [
          'Gantt Chart',
          'Data Flow Diagram (DFD)',
          'Organizational Chart',
          'Balance Sheet',
        ],
        correctIndex: 1,
      },
      {
        id: 'm07-q03',
        number: 3,
        prompt:
          'A university migrates student gradebooks and academic transcripts to a cloud portal in the US. Which specific regulatory standard from Unit 7.1.5 governs the privacy of student education records?',
        options: ['HIPAA', 'PCI DSS', 'FERPA', 'SOX'],
        correctIndex: 2,
      },
      {
        id: 'm07-q04',
        number: 4,
        prompt:
          'An enterprise runs a Private Cloud on-premise and assumes it is completely immune to attacks. According to Unit 7.1.3, which threat specifically targets private clouds when privileged employees abuse their rights?',
        options: [
          'Public Multi-tenant Contention',
          'Insider Threats',
          'Cross-CSP Orchestration Drift',
          'Public Internet BGP Hijacking',
        ],
        correctIndex: 1,
      },
      {
        id: 'm07-q05',
        number: 5,
        prompt:
          'Developed by AICPA, SOC 2 evaluates cloud services across which five Trust Services Criteria?',
        options: [
          'Speed, Cost, UI, Storage, Bandwidth',
          'Security, Availability, Processing Integrity, Confidentiality, Privacy',
          'Backup, Failover, Patching, Scaling, Logging',
          'Public, Private, Hybrid, Edge, Multi-cloud',
        ],
        correctIndex: 1,
      },
      {
        id: 'm07-q06',
        number: 6,
        prompt:
          'A developer builds a login form that concatenates raw user input directly into a database query string, risking SQL Injection. Which secure coding practice from Unit 7.1.6 directly prevents this?',
        options: [
          'Disabling logging',
          'Input Validation and Sanitization',
          'Removing RBAC',
          'Disabling encryption',
        ],
        correctIndex: 1,
      },
      {
        id: 'm07-q07',
        number: 7,
        prompt:
          'In the Cloud Transition Strategy Framework (Fig. 7.1.1), what is Step 6, explicitly described as "A continuous activity"?',
        options: [
          'Initial Planning',
          'Gap Analysis',
          'Governance',
          'Migration and Implementation',
        ],
        correctIndex: 2,
      },
      {
        id: 'm07-q08',
        number: 8,
        prompt:
          "A fintech connects its on-premise core ledger to a public cloud analytics engine across two countries with conflicting data residency rules. Which deployment model's unique risk profile is it facing?",
        options: [
          'Single Private Cloud',
          'Hybrid Cloud (Data Integration Risks & Cross-Jurisdiction Compliance)',
          'Local Desktop SaaS',
          'Air-Gapped Mainframe',
        ],
        correctIndex: 1,
      },
      {
        id: 'm07-q09',
        number: 9,
        prompt:
          'How does Resource Allocation differ in a Multi-Cloud model compared to a Public Cloud model?',
        options: [
          'Multi-cloud uses zero automation',
          'Multi-cloud distributes workloads across multiple CSPs to optimize cost/resilience and avoid vendor lock-in',
          'Public cloud is dedicated exclusively to one company',
          'Multi-cloud forbids encryption',
        ],
        correctIndex: 1,
      },
      {
        id: 'm07-q10',
        number: 10,
        prompt:
          "To ensure employees don't accidentally violate cloud compliance policies and to catch configuration drift automatically, which two controls from Unit 7.1.9 work best together?",
        options: [
          'Training & Awareness Programs + Automated Compliance Checks',
          'Removing audit logs + Disabling MFA',
          'Open public S3 buckets + Manual spreadsheets',
          'Skipping SLAs + Unlimited admin privileges',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 8,
    code: 'MOD-08',
    nosCode: 'SSC/N8306',
    title: 'Technical Requirements',
    domain: 'Systems Engineering',
    questions: [
      {
        id: 'm08-q01',
        number: 1,
        prompt:
          'A banking team writes two specs: (1) "Users can download monthly PDF statements" and (2) "API response latency must stay below 200 ms under 5,000 concurrent users." How are these classified?',
        options: [
          'Both Non-Functional',
          '(1) Functional, (2) Non-Functional',
          '(1) Non-Functional, (2) Functional',
          'Both Regulatory Constraints',
        ],
        correctIndex: 1,
      },
      {
        id: 'm08-q02',
        number: 2,
        prompt:
          'Before committing Rs. 2 Crore to a full cloud ERP rollout, an architect builds a small working mockup to test integration and gather end-user feedback via UAT. What methodology is this?',
        options: [
          'Prototyping and Proof of Concept (POC)',
          'Post-Mortem Auditing',
          'Decommissioning',
          'Penetration Testing',
        ],
        correctIndex: 0,
      },
      {
        id: 'm08-q03',
        number: 3,
        prompt:
          'What is the primary purpose of a Requirements Traceability Matrix (Unit 8.1.1)?',
        options: [
          'To encrypt database passwords',
          'To link business requirements directly to design decisions, implementation artifacts, and test cases for accountability',
          'To measure server rack temperatures',
          'To calculate employee overtime',
        ],
        correctIndex: 1,
      },
      {
        id: 'm08-q04',
        number: 4,
        prompt:
          "Your cloud project requires real-time inventory updates from an external shipping carrier's API, and delays from that carrier halt your checkout launch. What type of stakeholder dependency is this?",
        options: [
          'Interdepartmental Relationship',
          'Supplier and Vendor Dependency',
          'Customer Dependency',
          'Internal HR Dependency',
        ],
        correctIndex: 1,
      },
      {
        id: 'm08-q05',
        number: 5,
        prompt:
          'Which document serves as the engineering blueprint detailing system architecture, data schemas, APIs, security controls, SLAs, and deployment environments?',
        options: [
          'Business Case Pitch',
          'Technical Requirement Document (TRD)',
          'Employee Handbook',
          'Invoice Ledger',
        ],
        correctIndex: 1,
      },
      {
        id: 'm08-q06',
        number: 6,
        prompt:
          'When specifying Interface and Processing Requirements (Unit 8.1.5), which combination of details must an engineer define for external system integration?',
        options: [
          'APIs, message schemas, data formats, protocols, and access controls',
          'Office seating layout and meeting snacks',
          'Social media hashtags and ad budgets',
          'Physical courier routes',
        ],
        correctIndex: 0,
      },
      {
        id: 'm08-q07',
        number: 7,
        prompt:
          'Which methodology specifically evaluates whether desired features are viable given current cloud technology limits, resource availability, and legacy compatibility?',
        options: [
          'Technical Feasibility Assessment',
          'Brand Positioning',
          'Market Concentration',
          'Social Engineering',
        ],
        correctIndex: 0,
      },
      {
        id: 'm08-q08',
        number: 8,
        prompt:
          'Engineers skip stakeholder validation of the TRD and build a cloud workflow that fails during month-end accounting exceptions. Which key benefit of stakeholder validation (Unit 8.1.8) did they miss?',
        options: [
          'Identification of edge cases and validation of real-world assumptions',
          'Faster hardware delivery',
          'Lower internet bandwidth fees',
          'Automatic code compilation',
        ],
        correctIndex: 0,
      },
      {
        id: 'm08-q09',
        number: 9,
        prompt:
          'In Unit 8.1.9, what distinct value do external parties (customers, partners, regulatory bodies) bring during requirement validation compared to internal staff?',
        options: [
          'Internal desk preferences',
          'Perspectives on industry standards, market trends, and mandatory compliance guidelines',
          'Payroll verification',
          'Local LAN cabling diagrams',
        ],
        correctIndex: 1,
      },
      {
        id: 'm08-q10',
        number: 10,
        prompt:
          'Which diagram type is recommended during Business Process Analysis (Unit 8.1.1) to visualize responsibilities and handoffs across multiple departments?',
        options: [
          'Swimlane Diagrams and Value Stream Maps',
          'Pie Charts',
          'Scatter Plots',
          'Venn Diagrams',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 9,
    code: 'MOD-09',
    nosCode: 'SSC/N8307',
    title: 'Cloud Architecture Design',
    domain: 'Solution Architecture',
    questions: [
      {
        id: 'm09-q01',
        number: 1,
        visualId: 'lambda',
        prompt:
          'Listed in Unit 9.1.6, this serverless compute service executes code automatically in response to events without managing servers. What is it?',
        options: ['Docker Swarm', 'AWS Lambda', 'Istio Service Mesh', 'Helm Chart'],
        correctIndex: 1,
      },
      {
        id: 'm09-q02',
        number: 2,
        prompt:
          'A microservices platform running on Kubernetes needs traffic routing, mutual TLS security, and deep observability between services without rewriting app code. Which Service Mesh tool from Unit 9.1.6 fits best?',
        options: ['Spring Boot', 'Istio (or Linkerd)', 'Excel', 'VirtualBox'],
        correctIndex: 1,
      },
      {
        id: 'm09-q03',
        number: 3,
        prompt:
          'In cloud-native Kubernetes ecosystems (Unit 9.1.6), what are the exact roles of Helm and Flux?',
        options: [
          'Helm = Database; Flux = Firewall',
          'Helm = Kubernetes package manager (pre-configured charts); Flux = GitOps continuous delivery tool',
          'Helm = Hypervisor; Flux = VPN client',
          'Helm = Billing calculator; Flux = Antivirus',
        ],
        correctIndex: 1,
      },
      {
        id: 'm09-q04',
        number: 4,
        prompt:
          'A team wants to change a core payment database schema in production. Before touching code, the architect maps dependent microservices, estimates effort, and plans risk mitigations. What process is this?',
        options: ['Impact Analysis', 'Cold Backup', 'DNS Propagation', 'Shadow IT'],
        correctIndex: 0,
      },
      {
        id: 'm09-q05',
        number: 5,
        prompt:
          'What does the project management acronym RAID Catalogue stand for (Unit 9.1.10)?',
        options: [
          'Redundant Array of Independent Disks',
          'Risk, Assumption, Issues, and Dependencies',
          'Rapid Application Integration Design',
          'Remote Access Identity Directory',
        ],
        correctIndex: 1,
      },
      {
        id: 'm09-q06',
        number: 6,
        prompt:
          'An international video streaming platform experiences sluggish page loads for users in Tokyo while its origin servers sit in Mumbai. Which architectural optimization from Unit 9.1.12 solves this fastest?',
        options: [
          'Disabling caching',
          'Deploying a Content Delivery Network (CDN)',
          'Moving to a single-node server',
          'Increasing database lock times',
        ],
        correctIndex: 1,
      },
      {
        id: 'm09-q07',
        number: 7,
        quote:
          "I don't need a hard disk in my computer if I can get to the server faster... carrying around these non-connected computers is byzantine by comparison.",
        prompt:
          'Which iconic tech leader predicted thin-client cloud computing back in 1997?',
        options: ['Steve Jobs', 'Tim Berners-Lee', 'Jeff Bezos', 'Mark Zuckerberg'],
        correctIndex: 0,
      },
      {
        id: 'm09-q08',
        number: 8,
        prompt:
          'Which of the following is explicitly listed as a Con (disadvantage) of Cloud-Native Architecture in Unit 9.1.5?',
        options: [
          'Zero scalability',
          'Complexity, potential vendor lock-in, and wider attack surface in distributed systems',
          'Inability to use CI/CD',
          'Fixed upfront server costs',
        ],
        correctIndex: 1,
      },
      {
        id: 'm09-q09',
        number: 9,
        prompt:
          "Two architects edit the same cloud design document simultaneously and overwrite each other's VPC subnet updates. Which practice from Unit 9.1.13 prevents this?",
        options: [
          'Storing architecture artifacts in Version Control (e.g., Git) with Change Management',
          'Emailing unnamed Word attachments',
          'Deleting older architecture records',
          'Avoiding regular architecture reviews',
        ],
        correctIndex: 0,
      },
      {
        id: 'm09-q10',
        number: 10,
        prompt:
          'What is the primary difference between Distributed Solution Architecture and Scalable Solution Architecture?',
        options: [
          'Distributed spreads components across multiple nodes for parallel processing/fault tolerance; Scalable focuses on adjusting resources smoothly to handle growing demand',
          'Distributed only runs on one laptop; Scalable runs on paper',
          'Scalable forbids load balancers; Distributed requires them',
          'There is no architectural concept called distributed computing',
        ],
        correctIndex: 0,
      },
    ],
  },
];
