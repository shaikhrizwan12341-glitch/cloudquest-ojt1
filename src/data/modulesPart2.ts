import type { CloudModule } from '../types/assessment';

export const MODULES_PART_2: CloudModule[] = [
  {
    id: 10,
    code: 'MOD-10',
    nosCode: 'SSC/N8307',
    title: 'Security Risk Mitigation',
    domain: 'Cloud Security',
    questions: [
      {
        id: 'm10-q01',
        number: 1,
        prompt:
          'A hospital\'s cloud billing system crashes due to a regional outage. Management mandates: "Systems must be back online within 2 hours, and we cannot lose more than 15 minutes of transaction data." What are the RTO and RPO?',
        options: [
          'RTO = 15 minutes, RPO = 2 hours',
          'RTO = 2 hours, RPO = 15 minutes',
          'Both are 2 hours',
          'Both are 15 minutes',
        ],
        correctIndex: 1,
      },
      {
        id: 'm10-q02',
        number: 2,
        prompt:
          'In Identity and Access Management (IAM), what distinguishes Authentication from Authorization?',
        options: [
          'Authentication checks what permissions you have; Authorization creates your username',
          'Authentication verifies who you are (passwords, MFA, biometrics); Authorization controls what resources you are allowed to access',
          'Both mean encrypting disk storage',
          'Authorization only applies to physical building doors',
        ],
        correctIndex: 1,
      },
      {
        id: 'm10-q03',
        number: 3,
        prompt:
          "A junior intern's cloud account is compromised via phishing, and the attacker deletes the entire production database because the intern had full administrator rights. Which core security principle was violated?",
        options: [
          'Rapid Elasticity',
          'Least Privilege Principle',
          'Broad Network Access',
          'Eventual Consistency',
        ],
        correctIndex: 1,
      },
      {
        id: 'm10-q04',
        number: 4,
        prompt:
          "Before signing a contract with a new CSP, your security team requests independent third-party audit reports and checks the provider's publicly validated security assessment on a global cloud registry. Which program hosts this registry?",
        options: [
          'CSA STAR (Security, Trust & Assurance Registry)',
          'Ansoff Registry',
          'HTML Validator',
          'TinyURL Directory',
        ],
        correctIndex: 0,
      },
      {
        id: 'm10-q05',
        number: 5,
        prompt:
          'Which category of tools is explicitly cited in Unit 10.1.2 for Continuous Monitoring to detect and correlate security threats in real time?',
        options: [
          'ERP Systems',
          'SIEM (Security Information and Event Management) tools',
          'CAD Software',
          'CMS Portals',
        ],
        correctIndex: 1,
      },
      {
        id: 'm10-q06',
        number: 6,
        prompt:
          'A company installs biometric scanners, CCTV cameras, and RFID badge doors at its server room, while enforcing MFA and RBAC on its cloud console. How are these controls classified?',
        options: [
          'Both Logical Controls',
          'Biometrics/CCTV/Badges = Physical Access Controls; MFA/RBAC = Logical Access Controls',
          'Both Physical Controls',
          'Network Bandwidth Controls',
        ],
        correctIndex: 1,
      },
      {
        id: 'm10-q07',
        number: 7,
        prompt: 'What does Threat Modeling (Unit 10.1.2) systematically accomplish?',
        options: [
          'Calculates cloud storage invoices',
          'Identifies potential threats and attack vectors based on system architecture and data flows',
          'Designs user interface buttons',
          'Replaces all data backups',
        ],
        correctIndex: 1,
      },
      {
        id: 'm10-q08',
        number: 8,
        prompt:
          'A disaster recovery plan was written 3 years ago and never tested; during a ransomware outage, nobody knows who has failover authority. Which essential DRP elements from Unit 10.1.8 were neglected?',
        options: [
          'Regular Testing/Drills, Defined Roles & Responsibilities, and Periodic Review/Revision',
          'Logo branding and marketing emails',
          'Increasing password expiry to 10 years',
          'Disabling offsite backups',
        ],
        correctIndex: 0,
      },
      {
        id: 'm10-q09',
        number: 9,
        prompt:
          'When negotiating Security SLAs with a Cloud Service Provider, what must be clearly specified?',
        options: [
          'Office cafeteria menus',
          'Security responsibilities, performance metrics, incident notification timelines, and recourse mechanisms for breaches',
          'Developer programming language choices',
          'Employee vacation schedules',
        ],
        correctIndex: 1,
      },
      {
        id: 'm10-q10',
        number: 10,
        prompt:
          'Which risk-mitigation control protects the confidentiality of sensitive cloud data even if an attacker successfully exfiltrates raw storage volumes?',
        options: [
          'Encryption at rest and in transit',
          'Plaintext logging',
          'Public IP assignment',
          'Removing firewalls',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 11,
    code: 'MOD-11',
    nosCode: 'SSC/N8308',
    title: 'Security Architecture',
    domain: 'Defense & Testing',
    questions: [
      {
        id: 'm11-q01',
        number: 1,
        prompt:
          'Rather than relying on a single perimeter firewall, an architect combines WAFs, network segmentation, MFA, TLS encryption, and real-time SIEM alerts. What core security architecture principle is this?',
        options: [
          'Single Point of Failure',
          'Defense-in-Depth (Layered Security)',
          'Security by Obscurity',
          'Open Access Architecture',
        ],
        correctIndex: 1,
      },
      {
        id: 'm11-q02',
        number: 2,
        prompt:
          'The NIST Cybersecurity Framework organizes risk management into which five sequential core functions?',
        options: [
          'Code, Build, Test, Ship, Bill',
          'Identify, Protect, Detect, Respond, Recover',
          'Plan, Buy, Install, Ignore, Replace',
          'Encrypt, Compress, Archive, Delete, Audit',
        ],
        correctIndex: 1,
      },
      {
        id: 'm11-q03',
        number: 3,
        prompt:
          'An attacker breaches a public-facing web server, but cannot reach the internal database tier because traffic between zones is strictly isolated by firewalls and Access Control Lists. Which network safeguard contained the blast radius?',
        options: [
          'Network Segmentation',
          'Phishing Simulation',
          'Static Caching',
          'Horizontal Scaling',
        ],
        correctIndex: 0,
      },
      {
        id: 'm11-q04',
        number: 4,
        prompt:
          'A fintech hires ethical hackers to simulate real-world cyberattacks against its production-like cloud staging environment to uncover exploitable flaws. Which security test from Unit 11.1.6 is this?',
        options: [
          'Automated Patching',
          'Penetration Testing',
          'Load Balancing',
          'Compliance Filing',
        ],
        correctIndex: 1,
      },
      {
        id: 'm11-q05',
        number: 5,
        prompt:
          'How does an IDPS (Intrusion Detection and Prevention System) go beyond passive monitoring?',
        options: [
          'It only prints monthly PDF summaries',
          'It monitors network traffic for suspicious activity, alerts admins, AND actively takes preventive blocking actions',
          'It replaces SSL/TLS certificates automatically',
          'It manages user HR payroll',
        ],
        correctIndex: 1,
      },
      {
        id: 'm11-q06',
        number: 6,
        prompt:
          'Your company wants to verify that employees cannot accidentally email or upload unencrypted credit card numbers outside the cloud perimeter. Which security test validates these controls?',
        options: [
          'DoS Testing',
          'Data Loss Prevention (DLP) Testing',
          'Unit Testing',
          'UI Responsiveness Testing',
        ],
        correctIndex: 1,
      },
      {
        id: 'm11-q07',
        number: 7,
        prompt:
          'Which network protocol suite is standard for encrypting sensitive data in transit across public networks (Unit 11.1.5)?',
        options: ['HTTP Plaintext', 'SSL / TLS', 'FTP', 'Telnet'],
        correctIndex: 1,
      },
      {
        id: 'm11-q08',
        number: 8,
        prompt:
          'Remote engineers need encrypted access to internal corporate cloud subnets while working from public café Wi-Fi. Which safeguard from Unit 11.1.5 establishes this encrypted tunnel?',
        options: [
          'Virtual Private Network (VPN)',
          'Public DNS',
          'Unfiltered Broadcast',
          'Local Browser Cache',
        ],
        correctIndex: 0,
      },
      {
        id: 'm11-q09',
        number: 9,
        prompt:
          'What is the purpose of integrating Threat Intelligence feeds when upgrading security architecture (Unit 11.1.7)?',
        options: [
          'To slow down cloud routers',
          'To stay proactively informed about emerging attack vectors and cybersecurity trends to harden defenses early',
          'To delete audit trails',
          'To bypass patch management',
        ],
        correctIndex: 1,
      },
      {
        id: 'm11-q10',
        number: 10,
        prompt:
          'To verify employee resilience against social engineering without risking real breaches, which practice from Unit 11.1.6 should the security team run?',
        options: [
          'Simulated phishing attacks and security awareness training',
          'Disabling all corporate email',
          'Sharing root passwords on Slack',
          'Turning off firewalls for 24 hours',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 12,
    code: 'MOD-12',
    nosCode: 'SSC/N8309',
    title: 'Scalability, Resilience, and Fault-Tolerance',
    domain: 'Containers & Resilience',
    questions: [
      {
        id: 'm12-q01',
        number: 1,
        visualId: 'docker',
        prompt:
          'Identify the industry-leading containerization platform (Unit 12.1.8) that packages applications and dependencies into lightweight, portable containers.',
        options: ['Zabbix', 'Docker', 'Splunk', 'Nagios'],
        correctIndex: 1,
      },
      {
        id: 'm12-q02',
        number: 2,
        visualId: 'kubernetes',
        prompt:
          'Identify the open-source container orchestration platform (Unit 12.1.7 & 12.1.8) used to automate container deployment, scaling, and self-healing.',
        options: ['Podman', 'Kubernetes', 'Spring Boot', 'Datadog'],
        correctIndex: 1,
      },
      {
        id: 'm12-q03',
        number: 3,
        quote: 'Everything fails, all the time.',
        prompt:
          "Which Amazon CTO coined this legendary cloud resilience philosophy, teaching engineers to design fault-tolerant, self-healing architectures rather than assuming hardware won't break?",
        options: [
          'Werner Vogels',
          'Sundar Pichai',
          'Mark Zuckerberg',
          'Jensen Huang',
        ],
        correctIndex: 0,
      },
      {
        id: 'm12-q04',
        number: 4,
        prompt:
          'A security-strict Linux operations team wants a container engine compatible with Docker images that runs daemonless and rootless to reduce privilege risks. Which tool from Unit 12.1.8 matches this exact specification?',
        options: ['Podman', 'Nagios', 'Envoy', 'Splunk'],
        correctIndex: 0,
      },
      {
        id: 'm12-q05',
        number: 5,
        prompt:
          'An enterprise needs to upgrade its mission-critical payment API to v2.0 with near-zero downtime and an instant one-click rollback if errors spike. Which deployment strategy from Unit 12.1.14 is ideal?',
        options: [
          'Shutting down all servers for 6 hours',
          'Blue-Green Deployment (or Rolling Updates)',
          'Editing production files manually via SSH',
          'Deleting backups before deploying',
        ],
        correctIndex: 1,
      },
      {
        id: 'm12-q06',
        number: 6,
        prompt:
          'Which analytical tool from Unit 12.1.2 specializes in searching, analyzing, and visualizing massive volumes of machine-generated log data across systems and security logs?',
        options: ['Splunk', 'Helm', 'rkt', 'Podman'],
        correctIndex: 0,
      },
      {
        id: 'm12-q07',
        number: 7,
        prompt:
          'A global gaming backend wants to minimize round-trip latency for players by caching frequent leaderboard queries, serving assets via CDN, and running logic near users. Which trio of Unit 12.1.6 techniques are they applying?',
        options: [
          'Caching, CDNs, and Edge Computing',
          'Vertical downsizing, Tape backup, and Cold storage',
          'Manual patching, Paper logs, and Monoliths',
          'Single-region hosting only',
        ],
        correctIndex: 0,
      },
      {
        id: 'm12-q08',
        number: 8,
        prompt:
          'Which international standard (Unit 12.1.13) specifically governs Business Continuity Management Systems (BCMS), including disaster recovery and mitigation?',
        options: ['ISO 22301:2019', 'ISO/IEC 27018', 'COPPA', 'FERPA'],
        correctIndex: 0,
      },
      {
        id: 'm12-q09',
        number: 9,
        prompt:
          'How does Infrastructure as Code (IaC) improve the adaptability and portability of a cloud architecture (Unit 12.1.12)?',
        options: [
          'It locks configurations into manual mouse clicks',
          'It automates repeatable infrastructure provisioning, making multi-environment and cross-cloud deployment fast and consistent',
          'It eliminates the need for network security',
          'It slows down scaling',
        ],
        correctIndex: 1,
      },
      {
        id: 'm12-q10',
        number: 10,
        prompt:
          'What are the managed Kubernetes services offered by AWS and Google Cloud Platform respectively (Unit 12.1.8)?',
        options: [
          'AWS Lambda and Cloud Run',
          'Amazon EKS and Google GKE',
          'Amazon S3 and Cloud SQL',
          'AWS EC2 and BigQuery',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 13,
    code: 'MOD-13',
    nosCode: 'SSC/N8310',
    title: 'Cloud Monitoring',
    domain: 'Observability & SRE',
    questions: [
      {
        id: 'm13-q01',
        number: 1,
        prompt:
          'Your production VM monitoring dashboard shows CPU at 92%, Memory at 88%, and Response Time at 950 ms. According to the optimum threshold benchmarks in Unit 13.1.9, what is the status?',
        options: [
          'Fully optimal across all metrics',
          'Breaching healthy thresholds (CPU/Memory should stay below 70–80%; Response Time below 500 ms)',
          'Only CPU is slightly high; 950 ms response time is optimal',
          'Safe as long as disk space is above 1%',
        ],
        correctIndex: 1,
      },
      {
        id: 'm13-q02',
        number: 2,
        prompt:
          'According to Unit 13.1.9, what are the optimum target thresholds for Network Latency and Application Error Rate?',
        options: [
          'Latency below 1,000 ms; Error Rate below 10%',
          'Latency below 100 milliseconds; Error Rate below 1–2%',
          'Latency below 5 seconds; Error Rate below 5%',
          'Latency below 500 milliseconds; Error Rate below 8%',
        ],
        correctIndex: 1,
      },
      {
        id: 'm13-q03',
        number: 3,
        prompt:
          'A SaaS analytics vendor charges customers a fixed monthly subscription tier per seat, while an IaaS vendor bills per hour of VM compute and GB of bandwidth consumed. Which Unit 13.1.3 concept does this contrast?',
        options: [
          'Resource Consumption Billing across Cloud Delivery Models',
          'Physical Access Controls',
          'Threat Intelligence',
          'Data Residency',
        ],
        correctIndex: 0,
      },
      {
        id: 'm13-q04',
        number: 4,
        prompt:
          'Your team wants to design a brand-new KPI to monitor checkout database reliability. What is the correct order of steps from Unit 13.1.7?',
        options: [
          'Set Thresholds → Buy Tools → Guess Objectives',
          'Identify Objectives → Define Metrics → Establish Baselines → Set Thresholds → Implement Monitoring → Review & Refine',
          'Implement Alerts → Skip Baselines → Delete Logs',
          'Wait for an outage → Calculate losses',
        ],
        correctIndex: 1,
      },
      {
        id: 'm13-q05',
        number: 5,
        prompt:
          'Why is Multi-Tenant Architecture (Unit 13.1.1) cost-efficient, and what mandatory engineering safeguard does it require?',
        options: [
          'Dedicated hardware per app; requires zero isolation',
          'Shared infrastructure optimizes utilization; requires robust logical isolation mechanisms between tenants',
          'Zero internet access; requires physical floppy disks',
          'Fixed non-scalable servers; requires manual reboots',
        ],
        correctIndex: 1,
      },
      {
        id: 'm13-q06',
        number: 6,
        prompt:
          'Before committing to a paid enterprise observability platform like Datadog across 400 servers, you run a 2-week test deployment on one non-critical service to validate integration and cost. Which tool-selection step (Unit 13.1.8) is this?',
        options: [
          'Proof of Concept (POC)',
          'Penetration Test',
          'Disaster Recovery Failover',
          'Final Production Rollout',
        ],
        correctIndex: 0,
      },
      {
        id: 'm13-q07',
        number: 7,
        prompt:
          'When monitoring cloud applications (Unit 13.1.10), which stakeholder team is specifically responsible for instrumenting application code for metrics collection and responding to code-level performance bugs?',
        options: [
          'Finance Department',
          'Development Teams',
          'Legal Counsel',
          'Facilities Management',
        ],
        correctIndex: 1,
      },
      {
        id: 'm13-q08',
        number: 8,
        prompt:
          'An alert dashboard dumps 10,000 raw CSV numbers to the CFO every Monday morning, causing confusion. Which reporting best practice from Unit 13.1.2 is missing?',
        options: [
          'Removing accuracy validation',
          'Providing context, visual dashboards, trends, and actionable insights tailored to stakeholders',
          'Stopping automated data collection',
          'Switching to handwritten reports',
        ],
        correctIndex: 1,
      },
      {
        id: 'm13-q09',
        number: 9,
        prompt:
          'Which six core cloud components are highlighted in Unit 13.1.4 as requiring dedicated monitoring?',
        options: [
          'Printers, Keyboards, Scanners, Desks, Routers, Cables',
          'Virtual Machines, Databases, Virtual Networks, Storage, Containers, Applications',
          'Invoices, Contracts, Emails, Slides, Videos, Chats',
          'Only CPU and Mouse clicks',
        ],
        correctIndex: 1,
      },
      {
        id: 'm13-q10',
        number: 10,
        prompt:
          'An e-commerce checkout container begins crashing intermittently every evening. Which monitoring method captures detailed event records and exception stack traces for root-cause troubleshooting?',
        options: [
          'Logging and Auditing',
          'Static DNS Caching',
          'Market Segmentation',
          'Brand Positioning',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 14,
    code: 'MOD-14',
    nosCode: 'SSC/N8311',
    title: 'Validation of Project Plan',
    domain: 'Migration & Delivery',
    questions: [
      {
        id: 'm14-q01',
        number: 1,
        prompt:
          'According to the Cloud Migration Project Plan diagram (Fig. 14.1.1), what are the four core phases in exact order?',
        options: [
          'Buy → Code → Sell → Retire',
          'Assess → Strategize → Migration → Optimize',
          'Encrypt → Test → Launch → Cancel',
          'Plan → Ignore → Patch → Audit',
        ],
        correctIndex: 1,
      },
      {
        id: 'm14-q02',
        number: 2,
        prompt:
          'To limit financial liability from a potential regional cloud outage, a company purchases cyber-insurance and signs strict penalty-backed SLAs with its cloud vendor. Which risk management strategy (Unit 14.1.7) is this?',
        options: [
          'Risk Avoidance',
          'Risk Transfer',
          'Risk Acceptance',
          'Risk Ignorance',
        ],
        correctIndex: 1,
      },
      {
        id: 'm14-q03',
        number: 3,
        prompt:
          'A cloud architect decides not to use an unproven, beta open-source database engine for a banking ledger and chooses a proven managed database instead. Which risk strategy is this?',
        options: [
          'Risk Avoidance',
          'Risk Transfer',
          'Risk Acceptance',
          'Risk Escalation',
        ],
        correctIndex: 0,
      },
      {
        id: 'm14-q04',
        number: 4,
        prompt:
          'Implementing AES-256 encryption, regular automated backups, and vulnerability scanning to lower the probability and severity of a breach represents which risk management strategy?',
        options: [
          'Risk Avoidance',
          'Risk Transfer',
          'Risk Reduction',
          'Risk Acceptance',
        ],
        correctIndex: 2,
      },
      {
        id: 'm14-q05',
        number: 5,
        quote: 'There is no compression algorithm for experience.',
        prompt:
          'Which Amazon CEO (and former AWS CEO) famously said this while explaining why real-world operational maturity matters when evaluating cloud platforms and migration plans?',
        options: ['Andy Jassy', 'Sundar Pichai', 'Reed Hastings', 'Jack Dorsey'],
        correctIndex: 0,
      },
      {
        id: 'm14-q06',
        number: 6,
        prompt:
          'Which visual project management tool is recommended in Unit 14.1.3 to represent task sequences, dependencies, milestones, and deadlines clearly?',
        options: ['Gantt Chart', 'ER Diagram', 'Scatter Plot', 'Pie Chart'],
        correctIndex: 0,
      },
      {
        id: 'm14-q07',
        number: 7,
        prompt:
          'Your cloud migration budget adds an extra 15% buffer specifically to cover unexpected egress fees, scope changes, or migration delays. What is this budgeting practice called (Unit 14.1.5)?',
        options: [
          'Factoring in Contingencies',
          'Scope Creep',
          'Vendor Lock-in',
          'Sunk Cost Fallacy',
        ],
        correctIndex: 0,
      },
      {
        id: 'm14-q08',
        number: 8,
        prompt:
          'During project plan validation (Unit 14.1.9), which stakeholder group is responsible for validating ROI projections, budget allocations, and cloud cost models?',
        options: [
          'End Users',
          'Finance Department',
          'Network Engineers',
          'QA Testers',
        ],
        correctIndex: 1,
      },
      {
        id: 'm14-q09',
        number: 9,
        prompt:
          'Which SLA dimension (Unit 14.1.8) guarantees the exact percentage of uptime (e.g., 99.99%) a cloud platform must deliver to maintain business continuity?',
        options: ['Support', 'Availability', 'Scalability', 'Usability'],
        correctIndex: 1,
      },
      {
        id: 'm14-q10',
        number: 10,
        prompt:
          'A minor low-impact UI glitch in an internal admin tool costs Rs. 5 Lakh to fix immediately, so management formally documents the risk tolerance threshold and keeps a simple manual workaround ready. Which risk strategy is this?',
        options: [
          'Risk Transfer',
          'Risk Avoidance',
          'Risk Acceptance',
          'Risk Reduction',
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 15,
    code: 'MOD-15',
    nosCode: 'SSC/N8312',
    title: 'Cost Models & Customer Proposals',
    domain: 'FinOps & Proposals',
    questions: [
      {
        id: 'm15-q01',
        number: 1,
        prompt:
          'A company shifts from buying Rs. 50 Lakh of physical servers upfront every 4 years to paying monthly for cloud compute based on actual consumption. What financial model shift is this?',
        options: [
          'OpEx to CapEx',
          'CapEx (Capital Expenditure) to OpEx (Operational Expenditure)',
          'Fixed Debt to Equity',
          'Depreciation to Amortization',
        ],
        correctIndex: 1,
      },
      {
        id: 'm15-q02',
        number: 2,
        prompt:
          'Your analytics cluster runs 24/7 with steady, predictable baseline compute load for the next 3 years. Which cloud pricing model delivers the deepest predictable discount (up to 60–72%)?',
        options: [
          'On-Demand / Pay-as-you-go',
          'Reserved Instances / Savings Plans',
          'Premium Support Add-on',
          'Standard Retail Hardware',
        ],
        correctIndex: 1,
      },
      {
        id: 'm15-q03',
        number: 3,
        prompt:
          'A biotech lab runs fault-tolerant, interruptible batch simulations that can pause and resume anytime if a server is reclaimed. Which pricing option cuts compute cost by up to 80–90%?',
        options: [
          'Dedicated Physical Hosts',
          'Spot / Preemptible Instances',
          'Enterprise Unlimited SaaS',
          'Multi-Year Leased Lines',
        ],
        correctIndex: 1,
      },
      {
        id: 'm15-q04',
        number: 4,
        quote:
          "When the tap isn't on, not only are you saving water, but you aren't paying for resources you don't currently need.",
        prompt:
          'Which former U.S. Federal CIO used this utility analogy to explain cloud pay-as-you-go economics?',
        options: ['Vivek Kundra', 'Linus Torvalds', 'Tim Cook', 'Vitalik Buterin'],
        correctIndex: 0,
      },
      {
        id: 'm15-q05',
        number: 5,
        prompt:
          'A startup migrates 50 TB of video files to public cloud storage cheaply, then receives a shocking monthly bill when users stream terabytes out to the public internet. Which often-overlooked cost factor caused this?',
        options: [
          'Data Ingress Fees',
          'Data Egress (Outbound Transfer) Fees',
          'IAM User Creation Fees',
          'Free Tier Allocation',
        ],
        correctIndex: 1,
      },
      {
        id: 'm15-q06',
        number: 6,
        prompt:
          'What does TCO (Total Cost of Ownership) measure in a cloud customer proposal?',
        options: [
          "Only the first month's VM hourly rate",
          "All direct and indirect costs over a solution's lifecycle (compute, storage, licensing, migration, training, maintenance, support)",
          'Only employee salaries',
          'Only internet router prices',
        ],
        correctIndex: 1,
      },
      {
        id: 'm15-q07',
        number: 7,
        prompt:
          'Monitoring reveals 12 cloud VMs averaging 8% CPU utilization all month. Downsizing them to smaller instance types to eliminate waste is known as what FinOps practice?',
        options: [
          'Over-provisioning',
          'Rightsizing',
          'Horizontal Bloat',
          'Cold Booting',
        ],
        correctIndex: 1,
      },
      {
        id: 'm15-q08',
        number: 8,
        prompt:
          'In cloud cost governance, what is the difference between Showback and Chargeback?',
        options: [
          "Showback gives departments visibility into their cloud spend without billing them; Chargeback directly bills each department's budget",
          'Showback deletes unused VMs; Chargeback encrypts them',
          'Chargeback is only for free-tier accounts',
          'They are unrelated to cloud budgets',
        ],
        correctIndex: 0,
      },
      {
        id: 'm15-q09',
        number: 9,
        prompt:
          'When drafting a winning Customer Cloud Proposal in response to an RFP, which section summarizes business value, high-level architecture, timeline, and ROI for non-technical executives?',
        options: [
          'Raw Terraform JSON',
          'Executive Summary',
          'Firewall Port Table',
          'Server Serial Numbers',
        ],
        correctIndex: 1,
      },
      {
        id: 'm15-q10',
        number: 10,
        prompt:
          'Which official tools should a Cloud Engineer use to generate transparent, itemized monthly cost estimates before presenting a customer proposal?',
        options: [
          'Cloud Provider Pricing Calculators (AWS Pricing Calculator, Azure Calculator, GCP Calculator)',
          'Local Notepad guesses',
          'Antivirus scanners',
          'DNS lookup tools',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 16,
    code: 'MOD-16',
    nosCode: 'SSC/N8304',
    title: 'Vendor Assessment',
    domain: 'Procurement & SLAs',
    questions: [
      {
        id: 'm16-q01',
        number: 1,
        prompt:
          'A bank screens three cloud vendors. Vendor A offers the lowest price but has no Indian data center region, violating RBI data localization rules. Which vendor assessment criterion disqualifies Vendor A?',
        options: [
          'UI Aesthetics',
          'Data Residency and Regulatory Compliance',
          'Marketing Budget',
          'Social Media Followers',
        ],
        correctIndex: 1,
      },
      {
        id: 'm16-q02',
        number: 2,
        prompt:
          'What is the standard procurement sequence when screening and selecting a cloud vendor?',
        options: [
          'Contract Signing → RFI → Evaluation',
          'RFI (Request for Information) → RFP (Request for Proposal) → POC & Evaluation → SLA Negotiation',
          'Billing → RFP → Vendor Deletion',
          'Migration → RFI → Testing',
        ],
        correctIndex: 1,
      },
      {
        id: 'm16-q03',
        number: 3,
        prompt:
          'Under the Shared Responsibility Model in an IaaS cloud, a customer leaves a storage bucket publicly readable and loses customer records. Who is legally and operationally responsible for that misconfiguration?',
        options: [
          'The Cloud Service Provider',
          'The Customer (Cloud User Organization)',
          'The Internet Service Provider',
          'The Hardware Manufacturer',
        ],
        correctIndex: 1,
      },
      {
        id: 'm16-q04',
        number: 4,
        prompt:
          'Before locking into a 5-year vendor deal, a Cloud Engineer checks how easily terabytes of data can be exported in open formats without prohibitive fees or proprietary lock-in. What is being evaluated?',
        options: [
          'Exit Strategy and Data Portability',
          'Office Proximity',
          'Brand Color Compatibility',
          'Keyboard Shortcuts',
        ],
        correctIndex: 0,
      },
      {
        id: 'm16-q05',
        number: 5,
        prompt:
          "Which independent audit report specifically verifies that a cloud vendor's security controls operated effectively over a sustained period of time (not just a single snapshot day)?",
        options: [
          'SOC 2 Type II Report',
          'Internal Marketing Flyer',
          'Self-Signed SSL Certificate',
          'Draft Email',
        ],
        correctIndex: 0,
      },
      {
        id: 'm16-q06',
        number: 6,
        prompt:
          'A vendor advertises a 99.99% ("four nines") uptime SLA, while another offers 99.9%. Approximately how much maximum unplanned downtime per year does 99.99% allow?',
        options: [
          '~8.76 hours per year',
          '~52.6 minutes per year',
          '~3.65 days per year',
          'Zero milliseconds ever',
        ],
        correctIndex: 1,
      },
      {
        id: 'm16-q07',
        number: 7,
        prompt:
          "Why must a Cloud Engineer assess a vendor's fourth-party / sub-processor dependencies during screening?",
        options: [
          'To find cheaper office supplies',
          "Because vulnerabilities or outages in the vendor's underlying subcontractors directly expose your data and uptime",
          'Sub-processors have zero security impact',
          'Only to check employee headcount',
        ],
        correctIndex: 1,
      },
      {
        id: 'm16-q08',
        number: 8,
        prompt:
          'Two shortlisted cloud providers look identical on paper. How should your engineering team objectively verify real-world latency, support responsiveness, and migration fit before signing?',
        options: [
          'Flip a coin',
          'Run a time-boxed Proof of Concept (PoC) with real workload benchmarks',
          'Pick the logo with brighter colors',
          'Skip SLA review',
        ],
        correctIndex: 1,
      },
      {
        id: 'm16-q09',
        number: 9,
        prompt:
          'Which vendor criterion evaluates whether a cloud provider has the long-term capital, market share, and roadmap stability to avoid sudden bankruptcy or service shutdown?',
        options: [
          'Financial Viability and Market Stability',
          'Font Typography',
          'Free T-shirt Availability',
          'Single-Region Limitation',
        ],
        correctIndex: 0,
      },
      {
        id: 'm16-q10',
        number: 10,
        prompt:
          'During vendor SLA negotiation, what critical detail should you verify regarding Incident Notification?',
        options: [
          'That the vendor notifies you within a strict defined timeframe (e.g., 24–72 hours) upon discovering a data breach',
          'That the vendor only notifies you once a year',
          'That breach notifications are optional',
          'That only marketing teams are alerted',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 17,
    code: 'MOD-17',
    nosCode: 'SSC/N9014',
    title: 'Inclusive & Environmentally Sustainable Workplaces',
    domain: 'Green IT & Inclusion',
    questions: [
      {
        id: 'm17-q01',
        number: 1,
        prompt:
          "Which metric measures a data center's energy efficiency by dividing Total Facility Energy by IT Equipment Energy (where closer to 1.0 is greener)?",
        options: [
          'ROI',
          'PUE (Power Usage Effectiveness)',
          'RTO',
          'CPU Clock Rate',
        ],
        correctIndex: 1,
      },
      {
        id: 'm17-q02',
        number: 2,
        prompt:
          'A Cloud Engineer consolidates 25 lightly loaded physical servers onto 4 virtualized cloud instances and schedules dev environments to auto-shutdown every night. What sustainability goal does this achieve?',
        options: [
          'Higher e-waste generation',
          'Lower power consumption and reduced carbon footprint (Green IT)',
          'Slower application security',
          'Increased cooling load',
        ],
        correctIndex: 1,
      },
      {
        id: 'm17-q03',
        number: 3,
        prompt:
          'What are the 3 Rs of workplace waste management in order of environmental priority?',
        options: [
          'Run, Reboot, Restart',
          'Reduce, Reuse, Recycle',
          'Read, Record, Report',
          'Rent, Replace, Retire',
        ],
        correctIndex: 1,
      },
      {
        id: 'm17-q04',
        number: 4,
        prompt:
          'Your IT office retires 30 broken laptops, lithium batteries, and dead network switches. What is the legally and environmentally compliant disposal method?',
        options: [
          'Throwing them in regular municipal dry-waste bins',
          'Handing them over to an authorized, certified e-waste recycler',
          'Burning plastics in the parking lot',
          'Dumping them in a local river',
        ],
        correctIndex: 1,
      },
      {
        id: 'm17-q05',
        number: 5,
        prompt:
          'A talented Cloud Engineer with a visual impairment joins your team. Providing screen-reader-compatible dashboards, high-contrast UI, and accessible documentation is an example of what DEI principle?',
        options: [
          'Reasonable Accommodation and Accessibility',
          'Unconscious Bias',
          'Exclusive Gatekeeping',
          'Rigid Uniformity',
        ],
        correctIndex: 0,
      },
      {
        id: 'm17-q06',
        number: 6,
        prompt: 'What is Unconscious Bias in a tech workplace?',
        options: [
          'Deliberate server sabotage',
          'Automatic, unintended mental stereotypes that affect hiring, promotions, or daily collaboration without conscious awareness',
          'A Python compiler warning',
          'A network routing loop',
        ],
        correctIndex: 1,
      },
      {
        id: 'm17-q07',
        number: 7,
        prompt:
          'During a technical design meeting, a teammate repeatedly interrupts and talks over a junior female engineer while crediting her exact architecture idea to a senior male peer. What should an inclusive team lead do?',
        options: [
          'Ignore it to avoid awkwardness',
          'Intervene respectfully, give the floor back, and attribute the idea accurately to its original contributor',
          'Remove the junior engineer from future meetings',
          'Laugh along',
        ],
        correctIndex: 1,
      },
      {
        id: 'm17-q08',
        number: 8,
        prompt:
          'In India, which workplace law mandates an Internal Complaints Committee (ICC) and zero tolerance against workplace sexual harassment to ensure a safe, inclusive environment?',
        options: [
          'COPPA',
          'POSH Act (Prevention of Sexual Harassment at Workplace Act, 2013)',
          'HIPAA',
          'FedRAMP',
        ],
        correctIndex: 1,
      },
      {
        id: 'm17-q09',
        number: 9,
        prompt: 'How does Equity differ from Equality in workplace inclusion?',
        options: [
          'Equality gives everyone identical resources; Equity provides tailored support based on individual needs so everyone has fair access to succeed',
          'Equity means ignoring accessibility needs',
          'Both mean identical pay regardless of role',
          'Equity applies only to stock options',
        ],
        correctIndex: 0,
      },
      {
        id: 'm17-q10',
        number: 10,
        prompt:
          'An office replaces single-use plastic cups with reusable mugs, enables duplex (double-sided) printing defaults, and installs motion-sensor LED lighting. Which unit outcome does this demonstrate?',
        options: [
          'Sustainable Resource Conservation Practices in the Workplace',
          'Cloud Vendor Lock-in',
          'Threat Modeling',
          'Disaster Recovery Failover',
        ],
        correctIndex: 0,
      },
    ],
  },
];
