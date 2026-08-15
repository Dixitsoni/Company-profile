import { CompanyProfile } from '../types';

export const COMPANY_PRESETS: Record<string, CompanyProfile> = {
  apex_solutions: {
    id: 'apex_solutions',
    name: 'Apex Global Solutions',
    legalName: 'Apex Global Solutions Inc.',
    industry: 'Enterprise Technology & Cloud Services',
    tagline: 'Reliable Technology Solutions for Growing Enterprises',
    heroHeadline: 'Delivering Enterprise-Grade Solutions with Precision & Integrity',
    heroSubheadline: 'We partner with forward-thinking organizations to design, deploy, and support mission-critical technology, cloud architectures, and operational systems that scale seamlessly.',
    foundedYear: '2016',
    registrationNumber: 'REG-849204-US',
    taxId: 'XX-XXXX4821',
    domain: 'apexsolutions.com',
    primaryEmail: 'info@apexsolutions.com',
    supportEmail: 'support@apexsolutions.com',
    inquiryEmail: 'inquiries@apexsolutions.com',
    phone: '+1 (800) 555-0199',
    tollFreePhone: '+1 (888) 492-2739',
    themeColor: 'blue',
    overview: 'Founded in 2016, Apex Global Solutions has established itself as a premier provider of enterprise technology solutions and strategic systems consulting. We help mid-market enterprises and global corporations modernize legacy systems, secure infrastructure, and execute high-impact digital initiatives on time and within budget.',
    mission: 'To empower organizations with transparent, resilient, and future-proof digital solutions that foster sustainable commercial growth and operational security.',
    vision: 'To be the most trusted strategic technology partner for ambitious enterprises worldwide, recognized for uncompromised delivery standards and client loyalty.',
    values: [
      {
        title: 'Client-Centric Accountability',
        description: 'We take total ownership of outcomes, treating our clients’ objectives with the same rigor and dedication as our own.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'Technical Excellence',
        description: 'We uphold rigorous engineering benchmarks, peer-reviewed architectures, and zero-compromise security protocols.',
        iconName: 'Cpu'
      },
      {
        title: 'Transparent Communication',
        description: 'No technical obfuscation. We provide clear milestone reporting, honest timelines, and predictable cost structures.',
        iconName: 'MessageSquare'
      },
      {
        title: 'Sustainable Scalability',
        description: 'Every architecture we build is engineered for long-term maintainability, high availability, and effortless scaling.',
        iconName: 'TrendingUp'
      }
    ],
    stats: [
      { value: '98.8%', label: 'On-Time Project Delivery', subtext: 'Measured across 240+ enterprise deployments' },
      { value: '250+', label: 'Corporate Clients Served', subtext: 'Spanning 14 industries across North America & Europe' },
      { value: '9+ Years', label: 'Industry Track Record', subtext: 'Continuous operational growth since 2016' },
      { value: '99.95%', label: 'Infrastructure Uptime SLA', subtext: 'Managed systems stability guarantee' }
    ],
    milestones: [
      { year: '2016', title: 'Company Inception', description: 'Established headquarters with an initial core team of 8 senior infrastructure engineers.' },
      { year: '2019', title: 'Cloud Modernization Practice', description: 'Expanded service offerings to include enterprise AWS, Azure & hybrid cloud migration.' },
      { year: '2022', title: 'SOC 2 & ISO 27001 Compliance', description: 'Attained top-tier corporate cybersecurity and data governance accreditations.' },
      { year: '2025', title: 'Global Operations Expansion', description: 'Inaugurated dedicated European delivery center to support cross-border corporate clients.' }
    ],
    services: [
      {
        id: 'enterprise-cloud',
        title: 'Cloud Infrastructure & Migration',
        shortDescription: 'Seamless migration, modernization, and continuous management of secure multi-cloud environments.',
        fullDescription: 'We architect, execute, and manage enterprise cloud environments built on AWS, Microsoft Azure, and private cloud infrastructure. From initial readiness assessment to automated container orchestration, we eliminate downtime and optimize cost performance.',
        iconName: 'Cloud',
        category: 'Infrastructure',
        features: [
          'Zero-downtime database and workload migration',
          'Kubernetes container orchestration & microservices architecture',
          'Cost governance and FinOps resource optimization',
          '24/7 proactive infrastructure health monitoring & incident triage'
        ],
        deliverables: [
          'Detailed Cloud Architecture Blueprint & Security Matrix',
          'Migration Execution Plan with Rollback Checkpoints',
          'Automated CI/CD Deployment Pipelines',
          'Post-Cutover Performance Benchmarking Report'
        ],
        estimatedTimeline: '4 to 12 Weeks',
        idealFor: 'Mid-to-large organizations seeking scalable, fault-tolerant infrastructure with reduced operational overhead.'
      },
      {
        id: 'cybersecurity-compliance',
        title: 'Cybersecurity & Compliance Auditing',
        shortDescription: 'Comprehensive vulnerability assessments, zero-trust framework implementation, and compliance readiness.',
        fullDescription: 'Protecting your corporate assets against sophisticated threats. Our certified security specialists conduct penetration testing, architect zero-trust network perimeters, and prepare your organization for SOC 2, HIPAA, and ISO 27001 audits.',
        iconName: 'Shield',
        category: 'Security',
        features: [
          'External and internal threat vector penetration testing',
          'Zero-trust access architecture & Identity Management (IAM)',
          'Endpoint detection & response (EDR) implementation',
          'Compliance gap analysis and remediation roadmaps'
        ],
        deliverables: [
          'Executive Security Risk & Vulnerability Matrix',
          'Remediation Action Plan with Prioritized Fixes',
          'Certified Security Compliance Readiness Dossier',
          'Staff Cyber Hygiene Training & Phishing Simulation Module'
        ],
        estimatedTimeline: '2 to 6 Weeks',
        idealFor: 'Companies handling sensitive customer data, financial records, or regulatory compliance mandates.'
      },
      {
        id: 'custom-software',
        title: 'Custom Enterprise Software Engineering',
        shortDescription: 'Bespoke web applications, workflow automation, and internal toolkits designed for high-performance operations.',
        fullDescription: 'Off-the-shelf software often fails to meet unique operational workflows. We develop tailored, enterprise-grade web platforms, API integrations, and data processing pipelines designed for exceptional reliability and user productivity.',
        iconName: 'Code2',
        category: 'Software Development',
        features: [
          'Modern React, TypeScript, Node.js & Go architecture',
          'Custom CRM, ERP, and inventory management portals',
          'Enterprise API integrations & webhook automation',
          'Automated regression testing & continuous delivery'
        ],
        deliverables: [
          'Interactive UI/UX Prototypes and Design System',
          'Fully Tested Source Code Repository with Complete Ownership',
          'Comprehensive API Documentation & Integration Guides',
          'Comprehensive Administrator and User Training Manuals'
        ],
        estimatedTimeline: '6 to 16 Weeks',
        idealFor: 'Businesses needing purpose-built digital tools to streamline internal workflows and customer-facing operations.'
      },
      {
        id: 'managed-it',
        title: 'Managed IT Operations & Support',
        shortDescription: 'Proactive 24/7 systems administration, corporate email setup, network maintenance, and dedicated helpdesk.',
        fullDescription: 'Your outsourced Chief Information Officer and dedicated technical team. We maintain your network stability, manage user access, configure corporate email services (Google Workspace / Microsoft 365), and ensure uninterrupted business continuity.',
        iconName: 'Headphones',
        category: 'IT Support',
        features: [
          'Guaranteed 15-minute response SLA for critical tickets',
          'Corporate email & domain DNS management (MX, SPF, DKIM)',
          'Automated daily encrypted backup & disaster recovery verification',
          'Hardware fleet provisioning and remote management'
        ],
        deliverables: [
          'Monthly Operational Health & Ticket Resolution Reports',
          'Standardized IT Onboarding/Offboarding Checklists',
          'Disaster Recovery Runbook & Backup Verification Log',
          'Dedicated Client Account Manager & Tier-3 Escalation Contact'
        ],
        estimatedTimeline: 'Ongoing Contract / 12-Month Engagements',
        idealFor: 'Growing enterprises looking for complete peace of mind without maintaining a costly in-house IT department.'
      },
      {
        id: 'data-analytics',
        title: 'Business Intelligence & Data Pipelines',
        shortDescription: 'Consolidate disparate data sources into clear, actionable executive dashboards and predictive reporting.',
        fullDescription: 'Transform raw corporate data into strategic competitive advantages. We build centralized data warehouses, automated ETL pipelines, and executive dashboards that provide real-time visibility into revenue, operations, and customer behavior.',
        iconName: 'BarChart3',
        category: 'Data & Analytics',
        features: [
          'Automated data ingestion from ERP, CRM, and accounting tools',
          'Data warehouse design (Snowflake, BigQuery, PostgreSQL)',
          'Interactive executive KPI dashboards (PowerBI, Tableau, Custom)',
          'Data cleanliness, validation, and governance protocols'
        ],
        deliverables: [
          'Executive KPI Command Center with Role-Based Access',
          'Automated Daily/Weekly Executive Summary Digests',
          'Documented Data Dictionary & Data Flow Architecture',
          'Data Engineering Team Handover & Query Guide'
        ],
        estimatedTimeline: '4 to 8 Weeks',
        idealFor: 'Executive leadership seeking accurate, consolidated numbers to guide strategic capital allocation.'
      },
      {
        id: 'digital-consulting',
        title: 'Strategic IT Advisory & Digital Roadmap',
        shortDescription: 'Fractional CTO consulting, vendor evaluations, and long-term technology roadmaps tailored to company goals.',
        fullDescription: 'Bridge the gap between business strategy and technological execution. We evaluate vendor contracts, assess legacy tech debt, and design practical 1–3 year technology roadmaps that de-risk future capital investments.',
        iconName: 'Compass',
        category: 'Consulting',
        features: [
          'Technology stack debt and cost-benefit analysis',
          'Third-party vendor evaluation and RFP management',
          'Budget forecasting for IT modernization initiatives',
          'Board-level presentation materials and executive summaries'
        ],
        deliverables: [
          '3-Year Enterprise Technology Strategic Roadmap',
          'Vendor Comparison Matrix & Contract Negotiation Recommendations',
          'Executive Risk Assessment & Capital Expenditure Forecast',
          'Quarterly Strategic Review & Roadmap Calibration Sessions'
        ],
        estimatedTimeline: '3 to 6 Weeks',
        idealFor: 'CEOs, CFOs, and Board Directors planning major organizational expansion or technology modernization.'
      }
    ],
    team: [
      {
        id: 'lead-1',
        name: 'David Vance',
        role: 'Chief Executive Officer & Co-Founder',
        bio: 'Over 18 years of experience leading technology teams across enterprise software and cloud infrastructure. Former VP of Engineering at Horizon Systems.',
        photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
        specialty: 'Enterprise Strategy & Strategic Partnerships',
        email: 'd.vance@apexsolutions.com',
        linkedin: 'https://linkedin.com'
      },
      {
        id: 'lead-2',
        name: 'Elena Rostova',
        role: 'Chief Technology Officer',
        bio: 'Specialist in distributed cloud architectures, zero-trust cybersecurity, and high-load backend systems with a master’s in Computer Systems from MIT.',
        photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
        specialty: 'Cloud Architecture & Cybersecurity',
        email: 'e.rostova@apexsolutions.com',
        linkedin: 'https://linkedin.com'
      },
      {
        id: 'lead-3',
        name: 'Marcus Sterling',
        role: 'Head of Client Solutions & Delivery',
        bio: 'PMP certified leader with 14 years overseeing cross-functional software delivery, enterprise SaaS implementations, and stakeholder communication.',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
        specialty: 'Project Governance & Operational SLA',
        email: 'm.sterling@apexsolutions.com',
        linkedin: 'https://linkedin.com'
      },
      {
        id: 'lead-4',
        name: 'Sophia Chen',
        role: 'Principal Security Architect',
        bio: 'CISSP & CISM certified expert in regulatory compliance frameworks (SOC 2, ISO 27001), threat modeling, and defensive infrastructure engineering.',
        photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=80',
        specialty: 'Governance, Risk & Compliance (GRC)',
        email: 's.chen@apexsolutions.com',
        linkedin: 'https://linkedin.com'
      }
    ],
    offices: [
      {
        id: 'hq-ny',
        city: 'New York',
        country: 'United States',
        label: 'Global Corporate Headquarters',
        address: '450 Lexington Avenue, Suite 2400, New York, NY 10017',
        phone: '+1 (212) 555-0188',
        email: 'ny-office@apexsolutions.com',
        hours: 'Mon – Fri: 08:30 AM – 06:00 PM EST',
        isHQ: true,
        coordinates: { lat: 40.7527, lng: -73.9772 }
      },
      {
        id: 'office-sf',
        city: 'San Francisco',
        country: 'United States',
        label: 'West Coast Technology Center',
        address: '555 California Street, 32nd Floor, San Francisco, CA 94104',
        phone: '+1 (415) 555-0144',
        email: 'sf-office@apexsolutions.com',
        hours: 'Mon – Fri: 08:30 AM – 06:00 PM PST',
        isHQ: false,
        coordinates: { lat: 37.7925, lng: -122.4042 }
      },
      {
        id: 'office-lon',
        city: 'London',
        country: 'United Kingdom',
        label: 'EMEA Operations Hub',
        address: '30 St Mary Axe, City of London, London EC3A 8EP',
        phone: '+44 20 7946 0912',
        email: 'london-office@apexsolutions.com',
        hours: 'Mon – Fri: 09:00 AM – 05:30 PM GMT',
        isHQ: false,
        coordinates: { lat: 51.5144, lng: -0.0803 }
      }
    ],
    testimonials: [
      {
        id: 'test-1',
        quote: 'Apex Global Solutions delivered our multi-region AWS cloud migration four weeks ahead of schedule with literally zero user downtime. Their technical transparency and discipline are unmatched.',
        author: 'Robert Harrison',
        role: 'Chief Information Officer',
        company: 'Vanguard Financial Group',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        rating: 5,
        projectScope: 'Cloud Migration & SOC 2 Security Compliance'
      },
      {
        id: 'test-2',
        quote: 'Working with the Apex team felt like having an elite in-house engineering unit. They simplified our complex data pipelines and provided executive dashboards our board relies on daily.',
        author: 'Sarah Jenkins',
        role: 'VP of Operations',
        company: 'Meridian Health Logistics',
        avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        rating: 5,
        projectScope: 'Custom Data Analytics & Workflow Automation'
      },
      {
        id: 'test-3',
        quote: 'Their proactive IT management and structured domain/email setup eliminated recurring email spoofing attacks and streamlined company-wide communications across our 300+ staff.',
        author: 'Michael Alva',
        role: 'Managing Partner',
        company: 'Alva & Sterling LLP',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
        rating: 5,
        projectScope: 'Enterprise Email Security & Managed Support'
      }
    ],
    caseStudies: [
      {
        id: 'case-1',
        title: 'Zero-Downtime Multi-Cloud Migration for Regional FinTech',
        client: 'Pacific Trust Holdings',
        industry: 'Banking & Financial Services',
        challenge: 'Legacy on-premise infrastructure was experiencing peak-load slowdowns and failing stringent audit standards.',
        solution: 'Designed and deployed an automated AWS containerized environment with real-time replication and automated failover.',
        result: 'Achieved 99.99% availability, lowered monthly compute costs by 34%, and passed SOC 2 Type II audit with zero findings.',
        metrics: [
          { label: 'Compute Cost Reduction', value: '34%' },
          { label: 'Uptime SLA Achieved', value: '99.99%' },
          { label: 'Migration Downtime', value: '0 Mins' }
        ]
      },
      {
        id: 'case-2',
        title: 'Centralized Supply Chain Analytics & Executive Portal',
        client: 'OmniTrade Global Logistics',
        industry: 'Supply Chain & Distribution',
        challenge: 'Disjointed spreadsheets and legacy ERP led to delayed reporting and shipment tracking discrepancies.',
        solution: 'Constructed an automated BigQuery data pipeline and custom React web dashboard with real-time fleet telematics.',
        result: 'Reduced monthly reporting turnaround from 5 days to 2 minutes, improving dispatch speed by 28%.',
        metrics: [
          { label: 'Reporting Speedup', value: '140x' },
          { label: 'Dispatch Efficiency', value: '+28%' },
          { label: 'Data Accuracy', value: '99.8%' }
        ]
      }
    ],
    certifications: [
      'ISO/IEC 27001:2022 Certified',
      'SOC 2 Type II Audited & Compliant',
      'AWS Advanced Tier Services Partner',
      'Microsoft Solutions Partner (Azure & Modern Work)',
      'GDPR & CCPA Data Privacy Certified'
    ]
  },
  vanguard_consulting: {
    id: 'vanguard_consulting',
    name: 'Vanguard Advisory Group',
    legalName: 'Vanguard Management Consultants LLC',
    industry: 'Strategic Advisory & Corporate Finance',
    tagline: 'Strategic Clarity and Capital Advisory for Market Leaders',
    heroHeadline: 'Navigating Complex Business Horizons with Decisive Strategic Advisory',
    heroSubheadline: 'We guide executive boards, private equity firms, and established corporations through mergers & acquisitions, organizational restructuring, and high-impact operational transformations.',
    foundedYear: '2012',
    registrationNumber: 'CORP-39102-DE',
    taxId: 'XX-XXXX8819',
    domain: 'vanguardadvisory.com',
    primaryEmail: 'contact@vanguardadvisory.com',
    supportEmail: 'clientdesk@vanguardadvisory.com',
    inquiryEmail: 'inquiries@vanguardadvisory.com',
    phone: '+1 (800) 849-0120',
    tollFreePhone: '+1 (877) 220-4911',
    themeColor: 'indigo',
    overview: 'Vanguard Advisory Group is an independent management and financial consultancy serving mid-market corporations and investment funds across North America and Europe. We provide clear, data-grounded guidance to de-risk high-stakes decisions.',
    mission: 'To deliver objective, rigorous strategic advisory that maximizes enterprise shareholder value and ensures resilient corporate governance.',
    vision: 'To be the premier trusted advisor for executive leaders facing critical transition, transaction, and restructuring milestones.',
    values: [
      {
        title: 'Fiduciary Integrity',
        description: 'Unwavering independence and confidentiality in every client engagement and financial analysis.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'Analytical Rigor',
        description: 'Decisions backed by thorough empirical data, market modeling, and deep sector intelligence.',
        iconName: 'BarChart3'
      },
      {
        title: 'Actionable Execution',
        description: 'We do not produce shelf-ware reports; we deliver structured, actionable implementation blueprints.',
        iconName: 'TrendingUp'
      },
      {
        title: 'Collaborative Governance',
        description: 'Working side-by-side with executive leadership and board directors to achieve alignment.',
        iconName: 'MessageSquare'
      }
    ],
    stats: [
      { value: '$4.2B+', label: 'Transaction Value Advised', subtext: 'In successful M&A and restructuring transactions' },
      { value: '180+', label: 'Executive Engagements', subtext: 'Serving Fortune 1000 & high-growth private firms' },
      { value: '14 Years', label: 'Continuous Excellence', subtext: 'Established reputation in corporate advisory' },
      { value: '96%', label: 'Repeat Client Mandates', subtext: 'Long-term client relationship retention rate' }
    ],
    milestones: [
      { year: '2012', title: 'Founding in Chicago', description: 'Established by former senior partners from top-tier global strategy consultancies.' },
      { year: '2016', title: 'M&A Due Diligence Unit', description: 'Formed dedicated financial due diligence and transaction advisory practice.' },
      { year: '2020', title: 'Cross-Border Expansion', description: 'Advised on first pan-European corporate restructuring portfolio.' },
      { year: '2024', title: 'ESG & Governance Advisory', description: 'Launched corporate governance and sustainability risk assessment frameworks.' }
    ],
    services: [
      {
        id: 'ma-advisory',
        title: 'Mergers, Acquisitions & Due Diligence',
        shortDescription: 'Comprehensive financial, commercial, and operational due diligence for corporate buyouts and strategic acquisitions.',
        fullDescription: 'We assist acquirers and target companies in assessing market synergies, verifying balance sheet integrity, evaluating operational risks, and structuring value-maximizing transaction terms.',
        iconName: 'TrendingUp',
        category: 'Financial Advisory',
        features: [
          'Quality of Earnings (QoE) and cash flow verification',
          'Commercial synergy and customer retention analysis',
          'Post-merger integration (PMI) roadmap architecture',
          'Purchase price allocation and negotiation advisory'
        ],
        deliverables: [
          'Confidential Due Diligence Information Memorandum',
          'Financial Sensitivity & Synergy Model',
          '100-Day Post-Acquisition Integration Plan',
          'Board-Ready Risk & Valuation Dossier'
        ],
        estimatedTimeline: '4 to 10 Weeks',
        idealFor: 'Private equity firms and corporate executives executing major acquisitions or divestitures.'
      },
      {
        id: 'operational-transformation',
        title: 'Corporate Restructuring & Performance Turnaround',
        shortDescription: 'Streamlining cost structures, optimizing working capital, and restructuring underperforming business units.',
        fullDescription: 'When companies face margin compression or operational inertia, our turnaround specialists step in to identify cost leaks, renegotiate supply contracts, and re-engineer core processes for sustainable profitability.',
        iconName: 'Cpu',
        category: 'Operations',
        features: [
          'Working capital optimization and cash runway modeling',
          'Overhead reduction and organizational right-sizing',
          'Supply chain contract renegotiation and supplier consolidation',
          'Milestone-driven turnaround management office (TMO)'
        ],
        deliverables: [
          'Comprehensive Profit & Loss Diagnostic',
          'Cost Reduction Action Plan with Quantified Targets',
          'Operational Dashboard for Weekly Working Capital Tracking',
          'Executive Change Management Playbook'
        ],
        estimatedTimeline: '6 to 14 Weeks',
        idealFor: 'Underperforming divisions or mid-market companies seeking swift EBITDA improvement.'
      },
      {
        id: 'growth-strategy',
        title: 'Market Entry & Commercial Growth Strategy',
        shortDescription: 'GTM strategy, pricing optimization, and expansion frameworks into new international markets.',
        fullDescription: 'We conduct comprehensive market attractiveness studies, competitive benchmarking, and customer willingness-to-pay research to architect high-confidence growth plans for new markets and products.',
        iconName: 'Compass',
        category: 'Strategy',
        features: [
          'Total Addressable Market (TAM/SAM) empirical modeling',
          'Value-based pricing elasticity studies',
          'Distribution channel partner identification & vetting',
          'Competitive moat analysis and differentiation strategy'
        ],
        deliverables: [
          'Comprehensive Market Entry Strategic Report',
          'Commercial Go-To-Market Playbook & Sales KPI Model',
          'Pricing Tier Sensitivity Framework',
          'Quarterly Milestone Implementation Tracker'
        ],
        estimatedTimeline: '4 to 8 Weeks',
        idealFor: 'Companies expanding into new geographic territories or launching new B2B product lines.'
      },
      {
        id: 'board-governance',
        title: 'Board Advisory & Executive Succession',
        shortDescription: 'Boardroom governance frameworks, leadership succession planning, and executive compensation alignment.',
        fullDescription: 'Independent counsel for board of directors and nominating committees to ensure governance standards, manage CEO succession transitions, and align executive incentives with long-term shareholder value.',
        iconName: 'Shield',
        category: 'Governance',
        features: [
          'Board performance audits and committee structuring',
          'Executive leadership competency modeling',
          'Incentive compensation alignment against peer indices',
          'Crisis governance and shareholder communication protocols'
        ],
        deliverables: [
          'Board Governance Charter & Committee Protocols',
          'Executive Succession Risk Matrix',
          'Executive Compensation Benchmark Study',
          'Annual Board Effectiveness Evaluation Report'
        ],
        estimatedTimeline: '3 to 6 Weeks',
        idealFor: 'Board Chairs, Lead Independent Directors, and Family Office trustees.'
      }
    ],
    team: [
      {
        id: 'vang-1',
        name: 'Arthur Sterling',
        role: 'Senior Managing Director',
        bio: 'Former senior advisor at global institutional funds with 22 years specializing in industrial M&A and capital restructuring.',
        photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=80',
        specialty: 'M&A Strategy & Capital Structuring',
        email: 'a.sterling@vanguardadvisory.com',
        linkedin: 'https://linkedin.com'
      },
      {
        id: 'vang-2',
        name: 'Claire Dupont',
        role: 'Partner, Head of Commercial Advisory',
        bio: 'Expert in commercial market assessment and international GTM strategies with prior executive leadership in European consulting practices.',
        photoUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&auto=format&fit=crop&q=80',
        specialty: 'Go-to-Market Strategy & Pricing Architecture',
        email: 'c.dupont@vanguardadvisory.com',
        linkedin: 'https://linkedin.com'
      }
    ],
    offices: [
      {
        id: 'hq-chi',
        city: 'Chicago',
        country: 'United States',
        label: 'Global Corporate Office',
        address: '110 North Wacker Drive, Suite 3800, Chicago, IL 60606',
        phone: '+1 (312) 555-0192',
        email: 'chicago@vanguardadvisory.com',
        hours: 'Mon – Fri: 08:00 AM – 06:00 PM CST',
        isHQ: true,
        coordinates: { lat: 41.8837, lng: -87.6371 }
      },
      {
        id: 'office-fra',
        city: 'Frankfurt',
        country: 'Germany',
        label: 'European Advisory Desk',
        address: 'Mainzer Landstraße 46, 60325 Frankfurt am Main',
        phone: '+49 69 5050 3100',
        email: 'frankfurt@vanguardadvisory.com',
        hours: 'Mon – Fri: 09:00 AM – 06:00 PM CET',
        isHQ: false,
        coordinates: { lat: 50.1121, lng: 8.6652 }
      }
    ],
    testimonials: [
      {
        id: 'v-test-1',
        quote: 'Vanguard guided our board through a $120M acquisition. Their Quality of Earnings analysis uncovered critical balance sheet adjustments that saved our investors millions.',
        author: 'Julian Mercer',
        role: 'Managing Partner',
        company: 'Beacon Crest Capital',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        rating: 5,
        projectScope: 'M&A Advisory and QoE Verification'
      }
    ],
    caseStudies: [
      {
        id: 'v-case-1',
        title: 'Turnaround and EBITDA Optimization for Specialized Manufacturer',
        client: 'Nordic Precision Components',
        industry: 'Precision Manufacturing',
        challenge: 'Escalating material costs and fragmented supplier network eroded operating margins from 18% down to 4%.',
        solution: 'Consolidated supplier contracts, re-negotiated volume terms, and eliminated three low-margin product lines.',
        result: 'Restored operating EBITDA to 16.5% within 9 months, creating $18M in annualized enterprise value.',
        metrics: [
          { label: 'EBITDA Margin Improvement', value: '+12.5%' },
          { label: 'Annualized Cost Savings', value: '$18M' },
          { label: 'Working Capital Recovery', value: '45 Days' }
        ]
      }
    ],
    certifications: [
      'Institute of Management Consultants (IMC) Certified',
      'Association for Corporate Growth (ACG) Member Firm',
      'FINRA Compliant Advisory Practices',
      'Confidentiality & Data Protection Protocol Accredited'
    ]
  }
};
