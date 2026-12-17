export type ResumeHighlight = {
  title: string;
  description: string;
};

export type ResumeEducation = {
  institution: string;
  location: string;
  program: string;
  timeframe: string;
  details: string[];
};

export type ResumeExperience = {
  role: string;
  company: string;
  location: string;
  timeframe: string;
  achievements: string[];
};

export type ResumeCommunity = {
  role: string;
  organization: string;
  location: string;
  timeframe: string;
  contributions: string[];
};

export const resumeData = {
  name: 'Cameron Hill',
  headline: 'Full Stack Developer & IT Specialist',
  contact: {
    location: 'Calgary, Alberta',
    phone: '403-376-5213',
    email: 'cameron13@live.ca',
  },
  summary:
    'Computer science graduate with experience in IT troubleshooting, Python automation, and web development. At Alta E-Solutions I built tools for audit reporting and Windows enrollment checks. At the CRA I review reassessment requests and supporting documents.',
  highlights: [
    {
      title: 'Multi-platform Technologist',
      description:
        'Highly proficient across Windows, macOS, iOS, Android, and Linux environments with experience installing operating systems, migrating data, and tailoring device configurations.',
    },
    {
      title: 'Network Troubleshooting',
      description:
        'Skilled at analyzing and resolving networking issues while optimizing connectivity for residential and business use cases.',
    },
    {
      title: 'Software Development',
      description:
        'Experience with C++, Java, JavaScript, and Python through university projects, workplace automation, and web development.',
    },
    {
      title: 'Driven Collaborator',
      description:
        'Accustomed to balancing academic and professional commitments, continuously pursuing growth opportunities in every role undertaken.',
    },
  ] satisfies ResumeHighlight[],
  education: [
    {
      institution: 'Mount Royal University',
      location: 'Calgary, AB',
      program: 'Bachelor of Science, Major in Computer Science • Cognate in Physics',
      timeframe: 'Sept 2018 — Apr 2025',
      details: [
        'Coursework emphasizes software architecture, data structures, and applied physics.',
        'Collaborated with peers to deliver research driven software projects and comprehensive systems documentation.',
      ],
    },
  ] satisfies ResumeEducation[],
  technicalProjects: [
    'Built a Python and DuckDB tool that combines audit and inventory CSVs into standardized reports at Alta E-Solutions.',
    'Worked in university teams on hotel management software and a distributed Java crossword application.',
    'Designed and built the DevTech Solutions website to showcase web development services and capabilities.',
  ],
  certifications: [
    { name: 'Cloud Fundamentals', status: 'Nov 27, 2025' },
    { name: 'AWS Cloud Practitioner', status: 'In progress' },
  ],
  experience: [
    {
      role: 'SP-03 Reassessment Processing Clerk',
      company: 'Canada Revenue Agency',
      location: 'Calgary, AB',
      timeframe: 'Sept 2026 – Present',
      achievements: [
        'Review reassessment requests and supporting documents to determine the appropriate processing action under established procedures.',
        'Process reassessments across internal systems, verify taxpayer information, and maintain confidentiality and accuracy.',
        'Identify discrepancies, refer cases to the appropriate department, and prepare written correspondence when needed.',
      ],
    },
    {
      role: 'SP-04 Taxpayer Services Agent',
      company: 'Canada Revenue Agency',
      location: 'Calgary, AB',
      timeframe: 'Feb 2026 – Sept 2026',
      achievements: [
        'Answered taxpayer enquiries about taxes, benefits, and account matters and explained the next steps.',
        'Researched accounts across internal systems, verified information, and applied current policies and procedures.',
        'Handled a high volume of enquiries and used active listening and problem solving to address concerns.',
      ],
    },
    {
      role: 'Computer Technician',
      company: 'ALTA E-Solutions',
      location: 'Calgary, AB',
      timeframe: 'Aug 2025 – Feb 2026',
      achievements: [
        'Audited and prepared IT equipment for data wiping and refurbishment, including setup, diagnostics, and reporting on device condition.',
        'Managed electronic inventory records for incoming and outgoing devices.',
        'Built a Python/DuckDB pipeline to merge audit and inventory CSVs into automated, standardized reports, reducing manual processing time.',
        'Built a reusable USB based Windows OOBE environment that auto resets Autopilot state, speeding up the current enrollment check process by removing the need to reimage systems.',
        'Deployed a self hosted Snipe-IT system via Docker for secure, on prem asset tracking and audit management.'
      ],
    },
    {
      role: 'General Labourer',
      company: 'DIRTT Environmental Solutions',
      location: 'Calgary, AB',
      timeframe: 'Sept 2020 — Sept 2021',
      achievements: [
        'Analyzed factory order discrepancies and production efficiency to propose process improvements.',
        'Led a team of 4–5 to streamline inventory management practices, improving turnaround for shipping and receiving.',
      ],
    },
    {
      role: 'Independent Contractor',
      company: 'TIPS Personnel',
      location: 'Calgary, AB',
      timeframe: 'Apr 2020 — Sept 2020',
      achievements: [
        'Supported multiple construction projects, stepping into varied roles to meet tight deadlines.',
        'Built strong relationships with clients by proactively identifying needs and taking ownership of additional tasks.',
      ],
    },
  ] satisfies ResumeExperience[],
  downloadHref: '/assets/cameron-hill-resume.pdf',
};

export type ResumeData = typeof resumeData;
