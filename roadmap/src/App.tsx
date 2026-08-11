import { useState, useEffect, type SVGProps, type ReactElement, type ReactNode, type PropsWithChildren, type CSSProperties } from 'react';

type IconProps = SVGProps<SVGSVGElement>;
type IconComponent = (props: IconProps) => ReactElement;
type ProgressState = Record<string, boolean>;

interface RoadmapTrack {
  title: string;
  desc: string;
  color: string;
  borderColor: string;
}

interface Topic {
  id: string;
  name: string;
  items: string[];
  tag: string;
}

interface ProjectItem {
  id: string;
  text: string;
}

interface ExitCriterion {
  id: string;
  text: string;
}

interface MonthData {
  month: number;
  title: string;
  goal: string;
  tags: string[];
  workload: string;
  dsaTarget: string;
  csFundamentals: string;
  topics: Topic[];
  projects: ProjectItem[];
  exitCriteria: ExitCriterion[];
}

interface HabitTrack {
  icon: ReactNode;
  title: string;
  desc: string;
}

type FilterLabel = 'All' | 'SE' | 'DSA' | 'Projects' | 'Cloud' | 'AI';

interface FilterConfig {
  label: FilterLabel;
  icon: ReactNode;
  color: string;
}

interface CardProps extends PropsWithChildren {
  className?: string;
  style?: CSSProperties;
}

interface FilterButtonProps {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
  colorClass: string;
}

interface MonthAccordionProps {
  data: MonthData;
  isOpen: boolean;
  onClick: () => void;
  activeFilter: FilterLabel;
  progress: ProgressState;
  toggleProgress: (id: string) => void;
}

const Icons: Record<string, IconComponent> = {
  Sun: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>,
  Moon: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>,
  Monitor: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>,
  Rocket: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 3.82-13.04 1 1 0 0 1 1.05-.33l6.09 1.74a1 1 0 0 1 .6 1.63l-4.5 4.5 1.5 1.5-4.5 4.5a1 1 0 0 1-1.63-.6l-1.74-6.09a1 1 0 0 1 .33-1.05A22 22 0 0 1 12 15z"/></svg>,
  Target: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  Code: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  Database: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>,
  Cloud: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>,
  Terminal: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>,
  Brain: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/></svg>,
  CheckCircle: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  XCircle: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><line x1="15" x2="9" y1="9" y2="15"/><line x1="9" x2="15" y1="9" y2="15"/></svg>,
  Briefcase: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  Layout: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>,
  ChevronDown: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m6 9 6 6 6-6"/></svg>,
  Star: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  AlertTriangle: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>,
  BookOpen: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  Clock: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Calendar: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>,
  List: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>,
  Printer: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>,
  Shield: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Filter: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
};

const ROADMAP_TRACKS: RoadmapTrack[] = [
  {
    title: 'TRACK 1 — SOFTWARE ENG.',
    desc: 'Java → PostgreSQL → Spring Boot → React → Flagship Evolution → Docker → CI/CD → AWS Deploy → Scale',
    color: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500'
  },
  {
    title: 'TRACK 2 — INTERVIEW PREP',
    desc: 'Continuous DSA (150-250 Qs) → OOP → DBMS → CN → OS → System Design → Behavioral → Mock Interviews',
    color: 'from-purple-500 to-pink-500',
    borderColor: 'border-purple-500'
  },
  {
    title: 'TRACK 3 — BUILDING & PORTFOLIO',
    desc: 'Learning Projects (M1-M4) → Start Flagship (M5) → Evolve Flagship (M6-M10) → Docs → Applications (M11-M12)',
    color: 'from-orange-500 to-red-500',
    borderColor: 'border-orange-500'
  }
];

const TIMELINE_DATA: MonthData[] = [
  {
    month: 1,
    title: 'Programming Foundations + Git',
    goal: 'Build strong fundamental programming habits, master Java syntax, and learn version control basics.',
    tags: ['SE', 'DSA'],
    workload: '15-20 hours/week',
    dsaTarget: '20-25 quality problems (Arrays, Strings, Hashing, Two Pointers)',
    csFundamentals: 'OOP Basics',
    topics: [
      { id: 'm1-t1', name: 'Java (LTS 21+)', items: ['Syntax, Variables, Types, Control Flow', 'Methods, Arrays, Strings, Exceptions', 'Basic Debugging (IDE breakpoints, stack traces)'], tag: 'SE' },
      { id: 'm1-t2', name: 'Object-Oriented Programming', items: ['Classes, Objects, Encapsulation', 'Inheritance, Polymorphism', 'Interfaces, Abstract Classes'], tag: 'CS' },
      { id: 'm1-t3', name: 'Java Collections Framework', items: ['ArrayList, LinkedList', 'HashMap, HashSet', 'Queue, PriorityQueue'], tag: 'SE' },
      { id: 'm1-t4', name: 'Developer Tools', items: ['Git CLI basics, Branching, Meaningful Commits', 'Basic Linux terminal navigation', 'Responsible AI-assisted learning (explaining concepts)'], tag: 'DevOps' }
    ],
    projects: [
      { id: 'm1-p1', text: 'CLI Expense Tracker (Java + Collections)' },
      { id: 'm1-p2', text: 'GitHub Profile Setup & README writing' }
    ],
    exitCriteria: [
      { id: 'm1-e1', text: 'Can write Java programs without copying syntax.' },
      { id: 'm1-e2', text: 'Can use a debugger to step through logic.' },
      { id: 'm1-e3', text: 'Can push code to GitHub with descriptive commits.' }
    ]
  },
  {
    month: 2,
    title: 'Relational DBs + SQL + Web Basics',
    goal: 'Understand data persistence, write complex SQL queries, and learn how the web communicates.',
    tags: ['SE', 'DSA', 'CS'],
    workload: '15-20 hours/week',
    dsaTarget: '20-30 quality problems (Sliding Window, LinkedList, Stack, Queue, Binary Search)',
    csFundamentals: 'DBMS (ACID, Normalization, Isolation)',
    topics: [
      { id: 'm2-t1', name: 'SQL & PostgreSQL', items: ['DDL/DML, Primary/Foreign Keys, Constraints', 'Joins, GROUP BY, HAVING, Subqueries', 'CTEs, Window Functions (RANK, ROW_NUMBER)'], tag: 'SE' },
      { id: 'm2-t2', name: 'Database Fundamentals', items: ['ER Diagrams, Normalization (1NF-3NF), Denormalization', 'ACID Properties, Transactions, Isolation Levels', 'Basic Indexing, EXPLAIN query reading'], tag: 'CS' },
      { id: 'm2-t3', name: 'Web Fundamentals', items: ['Client/Server Architecture, DNS, TCP basics', 'HTTP/HTTPS, Methods, Status Codes, Headers', 'JSON, REST concepts, Cookies, Sessions'], tag: 'SE' }
    ],
    projects: [
      { id: 'm2-p1', text: 'SQL Analytics Database (Schema design + Complex reporting queries)' }
    ],
    exitCriteria: [
      { id: 'm2-e1', text: 'Can design a normalized 3-4 table schema.' },
      { id: 'm2-e2', text: 'Can write JOINs and aggregations without relying on an ORM.' },
      { id: 'm2-e3', text: 'Can explain the difference between GET, POST, PUT, DELETE.' }
    ]
  },
  {
    month: 3,
    title: 'Backend Engineering with Spring Boot',
    goal: 'Build well-structured, RESTful APIs using Spring Boot and connect them to PostgreSQL.',
    tags: ['SE', 'DSA', 'CS'],
    workload: '15-20 hours/week',
    dsaTarget: '20-30 quality problems (Trees, BST, Heap, Priority Queue)',
    csFundamentals: 'Advanced OOP (Interfaces vs Abstract, Composition)',
    topics: [
      { id: 'm3-t1', name: 'Spring Fundamentals', items: ['Inversion of Control (IoC), Dependency Injection', 'Beans, Components, Services, Repositories', 'Application properties, Profiles'], tag: 'SE' },
      { id: 'm3-t2', name: 'Spring Boot REST APIs', items: ['Controllers, Request/Response mapping', 'DTOs, Validation (jakarta.validation)', 'Global Exception Handling (@ControllerAdvice)'], tag: 'SE' },
      { id: 'm3-t3', name: 'Persistence & Testing', items: ['Spring Data JPA, Entities, Relationships (@OneToMany, etc.)', 'JUnit 5, Mockito for Unit Testing', 'Integration Testing basics (Testcontainers intro)'], tag: 'SE' }
    ],
    projects: [
      { id: 'm3-p1', text: 'Production-style REST API (CRUD, PostgreSQL, Validation, Pagination, Swagger)' }
    ],
    exitCriteria: [
      { id: 'm3-e1', text: 'Can build a REST API without following a tutorial.' },
      { id: 'm3-e2', text: 'Understand the difference between Entity and DTO.' },
      { id: 'm3-e3', text: 'Can write a basic unit test mocking a repository.' }
    ]
  },
  {
    month: 4,
    title: 'Frontend Engineering: TypeScript & React',
    goal: 'Learn modern JavaScript/TypeScript and build interactive, responsive user interfaces.',
    tags: ['SE', 'DSA', 'CS'],
    workload: '15-20 hours/week',
    dsaTarget: '20-25 quality problems (Recursion, Backtracking, Greedy)',
    csFundamentals: 'Computer Networks (OSI, TCP/IP basics)',
    topics: [
      { id: 'm4-t1', name: 'Modern JS & TypeScript', items: ['ES6+, Promises, async/await, fetch, Event Loop', 'TS: Types, Interfaces, Generics, Union/Intersection', 'Strict typing for API responses'], tag: 'SE' },
      { id: 'm4-t2', name: 'React (via Vite)', items: ['Components, JSX, Props, State (useState, useEffect)', 'Routing (React Router), Custom Hooks', 'Controlled Forms, React Hook Form'], tag: 'SE' },
      { id: 'm4-t3', name: 'Frontend Engineering', items: ['Responsive UI (Tailwind CSS), Accessibility basics', 'Modern Data Fetching (TanStack Query)', 'Handling Loading, Error, and Empty states'], tag: 'SE' }
    ],
    projects: [
      { id: 'm4-p1', text: 'React + TS Frontend connecting to Month 3 Spring Boot API' }
    ],
    exitCriteria: [
      { id: 'm4-e1', text: 'Can fetch data from an API and display it with loading states.' },
      { id: 'm4-e2', text: 'Understand component lifecycle and when useEffect runs.' },
      { id: 'm4-e3', text: 'Can type a complex API response in TypeScript.' }
    ]
  },
  {
    month: 5,
    title: 'Full-Stack Integration & Security',
    goal: 'Stop collecting tech. Start the Flagship Project. Implement auth and secure the application.',
    tags: ['SE', 'DSA', 'Projects'],
    workload: '15-20 hours/week',
    dsaTarget: '20-25 quality problems (Graphs, BFS, DFS)',
    csFundamentals: 'DBMS Revision (Transactions, Locks)',
    topics: [
      { id: 'm5-t1', name: 'Security Fundamentals', items: ['Authentication vs Authorization, Password Hashing', 'JWT, Sessions, Role-Based Access Control (RBAC)', 'Basic OWASP (CORS, SQLi, XSS, Input Validation)'], tag: 'SE' },
      { id: 'm5-t2', name: 'Full-Stack Architecture', items: ['Connecting Frontend Auth Flow to Backend', 'Secure Secrets Management (Env variables)', 'Rate Limiting Concepts'], tag: 'SE' },
      { id: 'm5-t3', name: 'Flagship Project Kickoff', items: ['Define Real Problem & Requirements', 'Design Database Schema & API Contracts', 'Setup Monorepo or Multi-repo structure'], tag: 'Projects' }
    ],
    projects: [
      { id: 'm5-p1', text: 'Start Evolving Flagship Project (e.g., Campus Intel, Dev Career Hub, Operations Portal)' },
      { id: 'm5-p2', text: 'Implement Auth & Core CRUD for Flagship' }
    ],
    exitCriteria: [
      { id: 'm5-e1', text: 'Can explain how JWT/Sessions securely identify a user.' },
      { id: 'm5-e2', text: 'Flagship project has working Auth and protected routes.' },
      { id: 'm5-e3', text: 'Environment variables are used, no secrets committed.' }
    ]
  },
  {
    month: 6,
    title: 'Linux, Docker & CI/CD Pipelines',
    goal: 'Containerize the Flagship Project and automate testing and builds via CI/CD.',
    tags: ['SE', 'DevOps', 'DSA'],
    workload: '15-20 hours/week',
    dsaTarget: '15-20 quality problems (Graph Algorithms)',
    csFundamentals: 'Operating Systems (Processes, Threads, Scheduling)',
    topics: [
      { id: 'm6-t1', name: 'Linux for Backend', items: ['Filesystem, Permissions (chmod, chown), Processes (ps, top, kill)', 'SSH, Logs (tail, grep), Environment variables', 'Networking basics (curl, ping, netstat)'], tag: 'DevOps' },
      { id: 'm6-t2', name: 'Docker', items: ['Containers vs VMs, Images, Dockerfiles', 'Volumes, Networking, Port mapping', 'Docker Compose (Running React + Spring + Postgres together)'], tag: 'DevOps' },
      { id: 'm6-t3', name: 'CI/CD (GitHub Actions)', items: ['Build Pipelines, Automated Linting & Testing', 'Docker Build & Push workflow', 'Secrets injection in CI'], tag: 'DevOps' }
    ],
    projects: [
      { id: 'm6-p1', text: 'Write Dockerfiles for Flagship Frontend and Backend' },
      { id: 'm6-p2', text: 'Setup GitHub Actions CI pipeline testing code on every Push/PR' }
    ],
    exitCriteria: [
      { id: 'm6-e1', text: 'Can spin up the entire Flagship app using one `docker-compose up` command.' },
      { id: 'm6-e2', text: 'Tests run automatically in GitHub Actions on push.' },
      { id: 'm6-e3', text: 'Can comfortably navigate and search logs in a Linux terminal.' }
    ]
  },
  {
    month: 7,
    title: 'AWS Cloud & Practical Deployment',
    goal: 'Deploy the Flagship Project to the internet securely and cost-effectively.',
    tags: ['SE', 'Cloud', 'DSA'],
    workload: '15-20 hours/week',
    dsaTarget: '15-20 quality problems (Dynamic Programming fundamentals)',
    csFundamentals: 'Operating Systems (Virtual Memory, Deadlocks)',
    topics: [
      { id: 'm7-t1', name: 'Cloud Fundamentals & Safety', items: ['Compute, Storage, Networking, DBs (Conceptual)', 'AWS Billing Alerts, Budgets, Least Privilege IAM', 'Public vs Private Resources, Security Groups'], tag: 'Cloud' },
      { id: 'm7-t2', name: 'Example Deployment Architecture', items: ['Frontend: AWS S3 + CloudFront (or Vercel/Netlify for learning)', 'Backend: AWS EC2 (Basic Linux setup + Docker)', 'Database: AWS RDS (PostgreSQL)'], tag: 'Cloud' },
      { id: 'm7-t3', name: 'Web Operations', items: ['Domain setup, DNS routing (Route 53)', 'HTTPS / TLS / SSL setup', 'Reverse Proxy basics (Nginx)'], tag: 'Cloud' }
    ],
    projects: [
      { id: 'm7-p1', text: 'Deploy Flagship Project Live to the Internet' },
      { id: 'm7-p2', text: 'Setup HTTPS and a custom domain name' }
    ],
    exitCriteria: [
      { id: 'm7-e1', text: 'Flagship is accessible via a public HTTPS URL.' },
      { id: 'm7-e2', text: 'AWS Billing alerts are strictly configured.' },
      { id: 'm7-e3', text: 'Understand how a Reverse Proxy sits in front of the backend.' }
    ]
  },
  {
    month: 8,
    title: 'System Design, Perf. & Observability',
    goal: 'Learn how real systems scale, monitor the live app, and optimize performance.',
    tags: ['SE', 'System Design', 'DSA'],
    workload: '15-20 hours/week',
    dsaTarget: '15-20 problems (DP Patterns, Graph Revision)',
    csFundamentals: 'System Design Fundamentals (Client-Server, Scalability)',
    topics: [
      { id: 'm8-t1', name: 'System Design Fundamentals', items: ['Load Balancers, Caching (Redis concepts), CDNs', 'Horizontal vs Vertical Scaling, Stateless Services', 'Message Queues, Eventual Consistency basics'], tag: 'System Design' },
      { id: 'm8-t2', name: 'Database Performance', items: ['Connection Pooling (HikariCP)', 'Solving the N+1 problem in JPA', 'Index selection and Query Optimization'], tag: 'SE' },
      { id: 'm8-t3', name: 'Observability & Open Source', items: ['Structured Logging, Health Checks, Basic Metrics', 'CloudWatch basics for EC2/RDS', 'Find & explore a beginner-friendly Open Source repository'], tag: 'SE' }
    ],
    projects: [
      { id: 'm8-p1', text: 'Optimize Flagship DB queries and implement connection pooling' },
      { id: 'm8-p2', text: 'System Design Exercises (URL Shortener, Chat App)' }
    ],
    exitCriteria: [
      { id: 'm8-e1', text: 'Can explain the N+1 problem and how to fix it.' },
      { id: 'm8-e2', text: 'Can explain where caching is appropriate vs dangerous.' },
      { id: 'm8-e3', text: 'Can view server logs of the live deployed application.' }
    ]
  },
  {
    month: 9,
    title: 'AI Engineering & Advanced Features',
    goal: 'Integrate responsible AI features and understand modern LLM architectures.',
    tags: ['SE', 'AI', 'DSA'],
    workload: '15-20 hours/week',
    dsaTarget: '15-20 problems (Mixed Practice, Contests)',
    csFundamentals: 'System Design (Microservices vs Monolith trade-offs)',
    topics: [
      { id: 'm9-t1', name: 'AI Application Engineering', items: ['LLM APIs (OpenAI/Anthropic/Gemini), Structured Outputs', 'Embeddings, Vector Search (pgvector)', 'Retrieval-Augmented Generation (RAG) concepts', 'Tool calling / Basic agents'], tag: 'AI' },
      { id: 'm9-t2', name: 'AI Evaluation & Safety', items: ['Testing for Hallucinations and Groundedness', 'Handling AI Latency and Cost', 'Prompt injection awareness'], tag: 'AI' },
      { id: 'm9-t3', name: 'AI-Assisted Development (Review)', items: ['Golden Rule: If AI writes it, you must be able to review/explain it', 'Using AI for advanced debugging and refactoring'], tag: 'SE' }
    ],
    projects: [
      { id: 'm9-p1', text: 'Add a MEANINGFUL AI feature to Flagship (e.g., Semantic search, resume parser, automated summarization)' }
    ],
    exitCriteria: [
      { id: 'm9-e1', text: 'Can write an API route that securely calls an LLM.' },
      { id: 'm9-e2', text: 'Understand the difference between generation and retrieval (RAG).' },
      { id: 'm9-e3', text: 'AI feature gracefully handles timeouts and rate limits.' }
    ]
  },
  {
    month: 10,
    title: 'Flagship Hardening & Documentation',
    goal: 'Do NOT start a new project. Perfect the Flagship to act as your resume centerpiece.',
    tags: ['SE', 'Projects', 'DSA'],
    workload: '15-20 hours/week',
    dsaTarget: '15-20 problems (Mixed Practice, Contests)',
    csFundamentals: 'Revision: OS / CN / DBMS core concepts',
    topics: [
      { id: 'm10-t1', name: 'Application Hardening', items: ['Thorough security review (Auth, Inputs, Permissions)', 'Improve UX, Loading States, Mobile Responsiveness', 'Refactor messy code, improve test coverage'], tag: 'SE' },
      { id: 'm10-t2', name: 'Advanced Engineering (Optional)', items: ['Add Redis caching ONLY if justified', 'Add Background jobs/Queues ONLY if justified', 'S3 File Uploads'], tag: 'SE' },
      { id: 'm10-t3', name: 'Professional Documentation', items: ['High-quality README (Problem, Arch Diagram, Setup)', 'API Documentation (Swagger/Postman collection)', 'Document trade-offs and future improvements'], tag: 'Projects' }
    ],
    projects: [
      { id: 'm10-p1', text: 'Final Polish of Flagship Project' },
      { id: 'm10-p2', text: 'Create System Architecture Diagram for README' }
    ],
    exitCriteria: [
      { id: 'm10-e1', text: 'Project is visually impressive, bug-free, and handles bad user input.' },
      { id: 'm10-e2', text: 'README clearly explains the engineering decisions and trade-offs.' },
      { id: 'm10-e3', text: 'No tech is used "just to look cool"—all tools solve a real problem.' }
    ]
  },
  {
    month: 11,
    title: 'Interview Prep: Defense & CS Revision',
    goal: 'Shift heavy focus to technical interviews, project defense, and theoretical fundamentals.',
    tags: ['Interview', 'CS', 'DSA'],
    workload: '15-20 hours/week (Shift to 70% Interview / 30% Dev)',
    dsaTarget: '20-30 interview-focused problems (Blind 75 / Neetcode 150)',
    csFundamentals: 'Intense Revision: OS, DBMS, CN, OOP',
    topics: [
      { id: 'm11-t1', name: 'Project Defense', items: ['Why Spring Boot/React? Why PostgreSQL?', 'What happens when traffic spikes? Where does it fail?', 'Which indexes did you create and why?', 'What part did YOU personally struggle with?'], tag: 'Interview' },
      { id: 'm11-t2', name: 'CS Fundamentals Drill', items: ['OS: Deadlocks, Virtual Memory, Scheduling', 'DBMS: ACID, Isolation levels, Normalization, Joins', 'CN: TCP vs UDP, DNS, HTTP/S handshake'], tag: 'CS' },
      { id: 'm11-t3', name: 'Behavioral Prep', items: ['STAR Method (Situation, Task, Action, Result)', 'Stories for: Leadership, Conflict, Failure, Initiative', 'Mock interviews with peers/mentors'], tag: 'Interview' }
    ],
    projects: [
      { id: 'm11-p1', text: 'Weekly Mock Technical & Behavioral Interviews' },
      { id: 'm11-p2', text: 'Technical Explanations (Explain one concept aloud daily for 5 mins)' }
    ],
    exitCriteria: [
      { id: 'm11-e1', text: 'Can confidently defend every tech choice in the Flagship project.' },
      { id: 'm11-e2', text: 'Can clearly explain complex CS topics (e.g., MVCC, TCP handshake) on a whiteboard.' },
      { id: 'm11-e3', text: 'Have 4-5 STAR stories prepared and rehearsed.' }
    ]
  },
  {
    month: 12,
    title: 'Applications, Portfolio & Placements',
    goal: 'Finalize your professional presence and actively apply to target roles.',
    tags: ['Interview', 'Projects'],
    workload: 'As much time as possible (Active application phase)',
    dsaTarget: 'Maintenance & Mock Interviews (3-5 problems/week)',
    csFundamentals: 'Final Polish based on interview feedback',
    topics: [
      { id: 'm12-t1', name: 'Resume Strategy', items: ['One Page, ATS-friendly, Impact-focused bullets', 'Action + Tech + Scale/Impact format', 'NO tech dumping (List only what you can defend)'], tag: 'Interview' },
      { id: 'm12-t2', name: 'Portfolio & GitHub Polish', items: ['Clean up GitHub (Pin 3-4 best repos, clean commit histories)', 'Ensure Live Links are working and load fast', 'Update LinkedIn profile with project demos'], tag: 'Projects' },
      { id: 'm12-t3', name: 'Application Pipeline', items: ['Campus Placements', 'Company Career Pages & Referrals', 'LinkedIn networking & Developer Communities'], tag: 'Interview' }
    ],
    projects: [
      { id: 'm12-p1', text: 'Launch Portfolio Website' },
      { id: 'm12-p2', text: 'Execute daily application strategy (Quality > Quantity)' }
    ],
    exitCriteria: [
      { id: 'm12-e1', text: 'Resume is strictly one page and highlights engineering impact.' },
      { id: 'm12-e2', text: 'GitHub profile looks professional to a hiring manager.' },
      { id: 'm12-e3', text: 'Actively interviewing and iterating based on feedback.' }
    ]
  }
];

const HABITS_AND_TRACKS: HabitTrack[] = [
  { icon: <Icons.Brain className="w-5 h-5 text-purple-500"/>, title: 'Continuous DSA', desc: 'Runs M1-M12. Aim for 180-230 quality problems total. Focus on pattern recognition over problem count.' },
  { icon: <Icons.Database className="w-5 h-5 text-blue-500"/>, title: 'CS Fundamentals', desc: 'Study alongside dev: OOP (M1-M3) → DBMS (M2-M5) → CN (M4-M7) → OS (M6-M9) → Sys Design (M8-M12).' },
  { icon: <Icons.Shield className="w-5 h-5 text-red-500"/>, title: 'Security & Debugging', desc: 'Secure APIs (RBAC, JWT, Validation). Learn to use IDE debuggers, DevTools, and read stack traces before asking AI.' },
  { icon: <Icons.Monitor className="w-5 h-5 text-emerald-500"/>, title: 'Observability', desc: 'Logs → What happened? Metrics → How is it behaving? Learn to monitor your live AWS deployment.' },
  { icon: <Icons.Code className="w-5 h-5 text-orange-500"/>, title: 'Communication', desc: 'Every week: Explain one technical concept aloud for 3-5 mins (e.g., "How do indexes work?").' }
];

const Card = ({ children, className = '', style }: CardProps) => (
  <div className={`rounded-2xl border transition-all duration-300 ${className}`} style={style}>
    {children}
  </div>
);

const FILTER_ACTIVE_CLASSES: Record<string, string> = {
  slate: 'bg-slate-500 text-white shadow-md shadow-slate-500/30 border-transparent',
  blue: 'bg-blue-500 text-white shadow-md shadow-blue-500/30 border-transparent',
  purple: 'bg-purple-500 text-white shadow-md shadow-purple-500/30 border-transparent',
  orange: 'bg-orange-500 text-white shadow-md shadow-orange-500/30 border-transparent',
  emerald: 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30 border-transparent',
  cyan: 'bg-cyan-500 text-white shadow-md shadow-cyan-500/30 border-transparent',
};

const FilterButton = ({ active, onClick, icon, label, colorClass }: FilterButtonProps) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all print:hidden
      ${active 
        ? (FILTER_ACTIVE_CLASSES[colorClass] ?? FILTER_ACTIVE_CLASSES.slate)
        : `bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700`
      }`}
  >
    {icon} {label}
  </button>
);

const MonthAccordion = ({ data, isOpen, onClick, activeFilter, progress, toggleProgress }: MonthAccordionProps) => {
  // If a filter is active and this month has no matching tags, fade it out slightly
  const isRelevant = activeFilter === 'All' || data.tags.includes(activeFilter);
  
  // Calculate progress percentage
  const allCheckboxIds = [
    ...data.topics.map(t => t.id),
    ...data.projects.map(p => p.id),
    ...data.exitCriteria.map(e => e.id)
  ];
  const completedCount = allCheckboxIds.filter((id) => progress[id]).length;
  const progressPercent = allCheckboxIds.length === 0 ? 0 : Math.round((completedCount / allCheckboxIds.length) * 100);

  return (
    <Card className={`relative overflow-hidden print:!border-slate-300 print:!shadow-none print:!bg-white page-break-inside-avoid ${!isRelevant ? 'opacity-50 grayscale-[0.5]' : 'opacity-100'} ${
      isOpen 
        ? 'border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.15)] dark:bg-slate-800/90 bg-white' 
        : 'border-slate-200 dark:border-slate-700/60 hover:border-blue-400 dark:hover:border-blue-500 dark:bg-slate-800/40 bg-slate-50 cursor-pointer hover:shadow-lg'
    }`}>
      <div 
        className="p-5 md:p-6 flex items-center justify-between cursor-pointer print:!cursor-default"
        onClick={onClick}
      >
        <div className="flex items-center gap-4 md:gap-6 w-full">
          <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl md:text-2xl shadow-lg shadow-blue-500/30 print:!shadow-none">
            {data.month}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
               <h3 className="text-lg md:text-xl font-bold dark:text-white text-slate-900 leading-tight print:!text-black">{data.title}</h3>
               {/* Tags */}
               <div className="hidden sm:flex gap-1.5 print:!hidden">
                  {data.tags.map(tag => (
                     <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">{tag}</span>
                  ))}
               </div>
            </div>
            <p className="text-sm md:text-base dark:text-slate-400 text-slate-600 mt-1 line-clamp-2 md:line-clamp-none pr-4 print:!text-slate-800">{data.goal}</p>
            
            {/* Mini Progress Bar */}
            <div className="mt-3 flex items-center gap-3 max-w-xs print:!hidden">
               <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
               </div>
               <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{progressPercent}%</span>
            </div>
          </div>
        </div>
        <div className={`transform transition-transform duration-300 flex-shrink-0 bg-slate-200/50 dark:bg-slate-700/50 p-2 rounded-full print:hidden ${isOpen ? 'rotate-180 bg-blue-100 dark:bg-blue-900/30 text-blue-500' : ''}`}>
          <Icons.ChevronDown className="w-5 h-5 dark:text-slate-300 text-slate-600" />
        </div>
      </div>

      <div className={`transition-all duration-500 ease-in-out overflow-hidden print:!max-h-none print:!opacity-100 ${isOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-5 md:p-6 pt-0 border-t dark:border-slate-700/50 border-slate-200 mt-2 print:!border-slate-300">
          
          {/* Workload & DSA Meta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-slate-100 dark:bg-slate-900/50 p-4 rounded-xl border dark:border-slate-700/50 border-slate-200 print:!bg-white print:!border-slate-300">
             <div>
               <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Workload</div>
               <div className="text-sm font-medium dark:text-slate-200 text-slate-800 mt-1 flex items-center gap-2"><Icons.Clock className="w-4 h-4 text-blue-500"/> {data.workload}</div>
             </div>
             <div>
               <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">DSA Target</div>
               <div className="text-sm font-medium dark:text-slate-200 text-slate-800 mt-1 flex items-center gap-2"><Icons.Target className="w-4 h-4 text-purple-500"/> {data.dsaTarget}</div>
             </div>
             <div>
               <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">CS Fundamentals</div>
               <div className="text-sm font-medium dark:text-slate-200 text-slate-800 mt-1 flex items-center gap-2"><Icons.BookOpen className="w-4 h-4 text-orange-500"/> {data.csFundamentals}</div>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Topics */}
            <div>
              <h4 className="font-semibold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider print:!text-blue-800">
                <Icons.Briefcase className="w-4 h-4" /> Engineering Topics
              </h4>
              <div className="space-y-4">
                {data.topics.map((topic) => (
                  <div key={topic.id} className="dark:bg-slate-900/60 bg-slate-50 p-4 rounded-xl border dark:border-slate-700/50 border-slate-200 shadow-sm print:!bg-white print:!border-slate-300">
                    <div className="flex items-start gap-3">
                       <input 
                         type="checkbox" 
                         checked={!!progress[topic.id]}
                         onChange={() => toggleProgress(topic.id)}
                         className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer print:hidden"
                       />
                       <div>
                         <h5 className="font-bold dark:text-slate-200 text-slate-800 text-sm mb-2 print:!text-black">{topic.name}</h5>
                         <ul className="space-y-1.5">
                           {topic.items.map((item, i) => (
                             <li key={i} className="text-sm dark:text-slate-400 text-slate-600 flex items-start gap-2 leading-relaxed print:!text-slate-700">
                               <span className="text-blue-500 mt-1 flex-shrink-0 text-[10px]">■</span> {item}
                             </li>
                           ))}
                         </ul>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects & Exit Criteria */}
            <div className="space-y-8">
              <div>
                <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider print:!text-purple-800">
                  <Icons.Code className="w-4 h-4" /> Projects / Execution
                </h4>
                <ul className="space-y-3">
                  {data.projects.map((proj) => (
                    <li key={proj.id} className="text-sm dark:text-slate-200 text-slate-800 bg-purple-50 dark:bg-purple-900/10 border border-purple-200 dark:border-purple-500/30 p-4 rounded-xl flex items-start gap-3 shadow-sm font-medium print:!bg-white print:!border-slate-300">
                       <input 
                         type="checkbox" 
                         checked={!!progress[proj.id]}
                         onChange={() => toggleProgress(proj.id)}
                         className="mt-0.5 w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500 cursor-pointer print:hidden"
                       />
                       <span className="print:!text-black">{proj.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider print:!text-emerald-800">
                  <Icons.CheckCircle className="w-4 h-4" /> Exit Criteria (Ready when...)
                </h4>
                <ul className="grid grid-cols-1 gap-3">
                  {data.exitCriteria.map((crit) => (
                    <li key={crit.id} className="text-sm dark:text-slate-300 text-slate-700 flex items-start gap-3 bg-emerald-50/50 dark:bg-emerald-900/10 p-3.5 rounded-xl border dark:border-emerald-700/30 border-emerald-200/60 print:!bg-white print:!border-slate-300">
                       <input 
                         type="checkbox" 
                         checked={!!progress[crit.id]}
                         onChange={() => toggleProgress(crit.id)}
                         className="mt-0.5 w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer print:hidden"
                       />
                       <span className="leading-tight print:!text-black">{crit.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};


export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(() => {
    const savedTheme = localStorage.getItem('roadmap_theme');
    if (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system') {
      return savedTheme;
    }
    return 'system';
  });
  const [activeTheme, setActiveTheme] = useState<'light' | 'dark'>('light');
  
  const [openMonth, setOpenMonth] = useState<number | null>(() => {
    const saved = localStorage.getItem('roadmap_open_month');
    return saved !== null ? parseInt(saved, 10) : 1;
  });
  
  const [activeFilter, setActiveFilter] = useState<FilterLabel>('All');
  
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem('roadmap_progress') || '{}');
      return parsed && typeof parsed === 'object' ? (parsed as ProgressState) : {};
    } catch (e) {
      console.error("Failed to parse progress", e);
      return {};
    }
  });

  // Handle Theme logic
  useEffect(() => {
    const currentTheme: 'light' | 'dark' =
      theme === 'system'
        ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : theme;

    setActiveTheme(currentTheme);
    localStorage.setItem('roadmap_theme', theme);

    if (currentTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = "#0a0f1a";
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = "#f8fafc";
    }
    
    // Add print styles dynamically
    if (!document.getElementById('print-styles')) {
       const style = document.createElement('style');
       style.id = 'print-styles';
       style.innerHTML = `
         @media print {
            body { background: white !important; color: black !important; -webkit-print-color-adjust: exact; }
            .print\\:hidden { display: none !important; }
            .print\\:\\!border-slate-300 { border-color: #cbd5e1 !important; }
            .page-break-inside-avoid { break-inside: avoid; }
         }
       `;
       document.head.appendChild(style);
    }
  }, [theme]);

  // Toggle Progress
  const toggleProgress = (id: string) => {
    const newProgress = { ...progress, [id]: !progress[id] };
    setProgress(newProgress);
    localStorage.setItem('roadmap_progress', JSON.stringify(newProgress));
  };

  const toggleMonth = (month: number) => {
    const newMonth = openMonth === month ? null : month;
    setOpenMonth(newMonth);
    if (newMonth !== null) {
      localStorage.setItem('roadmap_open_month', newMonth.toString());
    } else {
      localStorage.removeItem('roadmap_open_month');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const filters: FilterConfig[] = [
    { label: 'All', icon: <Icons.Filter className="w-4 h-4"/>, color: 'slate' },
    { label: 'SE', icon: <Icons.Code className="w-4 h-4"/>, color: 'blue' },
    { label: 'DSA', icon: <Icons.Brain className="w-4 h-4"/>, color: 'purple' },
    { label: 'Projects', icon: <Icons.Target className="w-4 h-4"/>, color: 'orange' },
    { label: 'Cloud', icon: <Icons.Cloud className="w-4 h-4"/>, color: 'emerald' },
    { label: 'AI', icon: <Icons.Terminal className="w-4 h-4"/>, color: 'cyan' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${activeTheme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
      
      {/* Navbar - Sticky and Glassmorphic */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-[#0a0f1a]/80 border-b border-slate-200 dark:border-slate-800 transition-colors shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Icons.Rocket className="text-white w-5 h-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tight hidden sm:block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
              B.Tech SE Roadmap
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handlePrint}
              className="px-3 py-2 text-sm font-bold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
              aria-label="Print/PDF"
            >
              <Icons.Printer className="w-4 h-4" /> <span className="hidden sm:inline">Export PDF</span>
            </button>
            <div className="h-6 w-px bg-slate-300 dark:bg-slate-700 mx-1"></div>
            <button onClick={() => setTheme('light')} className={`p-2 rounded-lg transition-colors ${theme === 'light' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500'}`}><Icons.Sun className="w-4 h-4" /></button>
            <button onClick={() => setTheme('dark')} className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500'}`}><Icons.Moon className="w-4 h-4" /></button>
            <button onClick={() => setTheme('system')} className={`p-2 rounded-lg transition-colors ${theme === 'system' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500'}`}><Icons.Monitor className="w-4 h-4" /></button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-24 print:!py-0 print:!space-y-12">
        
        {/* HERO SECTION */}
        <section className="text-center max-w-4xl mx-auto space-y-8 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none print:hidden"></div>
          
          <div className="relative z-10">
            <div className="inline-flex flex-wrap justify-center items-center gap-2 mb-6">
               <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 text-sm font-bold tracking-wide">
                 Target: 3rd-Year B.Tech
               </span>
               <span className="px-4 py-1.5 rounded-full bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20 text-sm font-bold tracking-wide">
                 Roles: SDE / Full-Stack / Backend
               </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 print:!text-black">
              12-Month Software Engineering <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 print:!text-black">
                Placement Roadmap
              </span>
            </h1>
            
            <p className="text-lg md:text-xl dark:text-slate-400 text-slate-600 max-w-3xl mx-auto leading-relaxed print:!text-slate-800">
              Not a list of 20 technologies to memorize. A realistic, project-driven guide to becoming a competent engineer who can design, build, test, deploy, and explain real systems.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
               <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-700/30 p-4 rounded-xl">
                  <h4 className="font-bold text-amber-800 dark:text-amber-400 text-sm flex items-center gap-2 mb-2"><Icons.AlertTriangle className="w-4 h-4"/> Prerequisites</h4>
                  <p className="text-sm text-amber-900/80 dark:text-amber-200/70">Basic programming knowledge, familiarity with one language (C++/Java/Python), basic HTML/CSS, and Git awareness.</p>
               </div>
               <div className="bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-700/30 p-4 rounded-xl">
                  <h4 className="font-bold text-emerald-800 dark:text-emerald-400 text-sm flex items-center gap-2 mb-2"><Icons.Clock className="w-4 h-4"/> Time Commitment</h4>
                  <p className="text-sm text-emerald-900/80 dark:text-emerald-200/70">Designed for a realistic college schedule: <strong>15–20 focused hours/week</strong> during normal weeks.</p>
               </div>
            </div>
          </div>
        </section>

        {/* ROADMAP AT A GLANCE */}
        <section className="space-y-6 page-break-inside-avoid">
           <h2 className="text-2xl font-bold flex items-center gap-2 justify-center print:!text-black"><Icons.Layout className="w-6 h-6 text-blue-500" /> Architecture & Flow</h2>
           
           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 text-center relative">
                 <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Phase 1: M1-M4</div>
                 <h3 className="font-bold text-lg text-blue-600 dark:text-blue-400 mb-2">Foundations</h3>
                 <p className="text-sm text-slate-600 dark:text-slate-400">Java, SQL, Spring Boot API, React UI.</p>
                 <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-slate-300 dark:text-slate-700 print:hidden">→</div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 text-center relative">
                 <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Phase 2: M5-M7</div>
                 <h3 className="font-bold text-lg text-purple-600 dark:text-purple-400 mb-2">Build & Deploy</h3>
                 <p className="text-sm text-slate-600 dark:text-slate-400">Start Flagship project, Auth, Docker, CI/CD, AWS.</p>
                 <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-slate-300 dark:text-slate-700 print:hidden">→</div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 text-center relative">
                 <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Phase 3: M8-M10</div>
                 <h3 className="font-bold text-lg text-orange-600 dark:text-orange-400 mb-2">Scale & Harden</h3>
                 <p className="text-sm text-slate-600 dark:text-slate-400">System Design, Observability, AI features, Docs.</p>
                 <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-slate-300 dark:text-slate-700 print:hidden">→</div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
                 <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Phase 4: M11-M12</div>
                 <h3 className="font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-2">Place</h3>
                 <p className="text-sm text-slate-600 dark:text-slate-400">Heavy Interview prep, CS Revision, Applications.</p>
              </div>
           </div>
        </section>

        {/* PARALLEL TRACKS */}
        <section className="space-y-8 page-break-inside-avoid">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold print:!text-black">Three Parallel Tracks</h2>
            <p className="dark:text-slate-400 text-slate-600 mt-2 text-sm">This is not a linear path. These tracks run simultaneously.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROADMAP_TRACKS.map((track, i) => (
              <Card key={i} className={`p-6 border-t-4 dark:bg-slate-800/40 bg-white shadow-sm dark:border-slate-700/60 border-slate-200 print:!bg-white print:!border-slate-300`} style={{borderTopColor: i === 0 ? '#3b82f6' : i === 1 ? '#a855f7' : '#f97316'}}>
                <h3 className="font-bold text-lg mb-3 dark:text-white text-slate-900 tracking-tight print:!text-black">{track.title}</h3>
                <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed print:!text-slate-800">{track.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* TIMELINE (12 MONTHS) */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-4 border-b border-slate-200 dark:border-slate-800">
             <div>
                <h2 className="text-3xl font-bold tracking-tight print:!text-black">Execution Timeline</h2>
                <p className="dark:text-slate-400 text-slate-600 mt-1 text-sm">Expand months. Track progress. Stick to exit criteria.</p>
             </div>
             
             {/* Filters */}
             <div className="flex flex-wrap justify-center gap-2 print:hidden">
               {filters.map(f => (
                 <FilterButton 
                 key={f.label}
                 active={activeFilter === f.label}
                 onClick={() => {
                   setActiveFilter(f.label);
                   // Auto-expand relevant months if filtering
                   if (f.label !== 'All') {
                     const firstRelevant = TIMELINE_DATA.find(d => d.tags.includes(f.label))?.month;
                     if (firstRelevant) {
                       setOpenMonth(firstRelevant);
                       localStorage.setItem('roadmap_open_month', firstRelevant.toString());
                     }
                   }
                 }}
                 icon={f.icon}
                 label={f.label}
                 colorClass={f.color}
               />
               ))}
             </div>
          </div>
          
          <div className="max-w-5xl mx-auto space-y-4">
            {TIMELINE_DATA.map((data) => (
              <MonthAccordion 
                key={data.month}
                data={data}
                isOpen={openMonth === data.month}
                activeFilter={activeFilter}
                progress={progress}
                toggleProgress={toggleProgress}
                onClick={() => toggleMonth(data.month)}
              />
            ))}
          </div>
        </section>

        {/* CONTINUOUS HABITS & IF BEHIND */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 page-break-inside-avoid">
           
           <div className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-2 print:!text-black">
                 <Icons.Terminal className="w-6 h-6 text-slate-500" /> Continuous Habits
              </h2>
              <div className="space-y-3">
                 {HABITS_AND_TRACKS.map((track, i) => (
                    <Card key={i} className="p-4 dark:bg-slate-800/40 bg-white dark:border-slate-700/60 border-slate-200 shadow-sm flex gap-4 items-start print:!bg-white print:!border-slate-300">
                       <div className="mt-0.5 print:hidden">{track.icon}</div>
                       <div>
                          <h3 className="font-bold text-sm text-slate-900 dark:text-white print:!text-black">{track.title}</h3>
                          <p className="text-sm dark:text-slate-400 text-slate-600 mt-1 leading-relaxed print:!text-slate-700">{track.desc}</p>
                       </div>
                    </Card>
                 ))}
              </div>
           </div>

           <div className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-2 print:!text-black">
                 <Icons.AlertTriangle className="w-6 h-6 text-red-500" /> Falling Behind? Do This.
              </h2>
              <Card className="p-6 h-full dark:bg-slate-800/40 bg-white dark:border-red-900/30 border-red-200 shadow-sm border-t-4 border-t-red-500 flex flex-col justify-between gap-6 print:!bg-white print:!border-slate-300">
                 <p className="dark:text-slate-300 text-slate-700 text-sm font-medium print:!text-black">College gets busy. Exams happen. If you fall behind, use this priority triage:</p>
                 
                 <div>
                    <h4 className="font-bold text-emerald-600 dark:text-emerald-400 text-xs tracking-wider uppercase mb-3">1. NEVER DROP (Core)</h4>
                    <div className="flex flex-wrap gap-2">
                       {['DSA', 'CS Core', 'Java', 'SQL', 'Spring Boot', 'Flagship Project'].map(t => (
                          <span key={t} className="text-xs font-bold px-2 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300 rounded print:!border print:!border-slate-300">{t}</span>
                       ))}
                    </div>
                 </div>

                 <div>
                    <h4 className="font-bold text-amber-600 dark:text-amber-400 text-xs tracking-wider uppercase mb-3">2. REDUCE DEPTH (Learn basics only)</h4>
                    <div className="flex flex-wrap gap-2">
                       {['Advanced React', 'AWS Extras', 'System Design Depth', 'AI Engineering'].map(t => (
                          <span key={t} className="text-xs font-bold px-2 py-1 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300 rounded print:!border print:!border-slate-300">{t}</span>
                       ))}
                    </div>
                 </div>

                 <div>
                    <h4 className="font-bold text-red-600 dark:text-red-400 text-xs tracking-wider uppercase mb-3">3. POSTPONE (Ignore for now)</h4>
                    <div className="flex flex-wrap gap-2">
                       {['Microservices', 'Kubernetes', 'Kafka', 'GraphQL', 'Elasticsearch'].map(t => (
                          <span key={t} className="text-xs font-bold px-2 py-1 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300 rounded print:!border print:!border-slate-300">{t}</span>
                       ))}
                    </div>
                 </div>
              </Card>
           </div>
        </section>

        {/* CORE PHILOSOPHY & AI RULES */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 page-break-inside-avoid">
          
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2 print:!text-black">
              <Icons.Target className="w-6 h-6 text-blue-500" /> Roadmap Philosophy
            </h2>
            <Card className="p-6 dark:bg-slate-800/40 bg-slate-50 dark:border-slate-700/60 border-slate-200 shadow-sm h-full print:!bg-white print:!border-slate-300">
               <ul className="space-y-4">
                 {[
                   { label: "Depth > Breadth", desc: "Understand how Postgres works before adding MongoDB." },
                   { label: "Projects > Tutorials", desc: "Build it yourself. Break it. Fix it." },
                   { label: "One Evolving Project > Ten Clones", desc: "A flagship app that grows (M5-M10) is better than 10 calculators." },
                   { label: "Engineering > Tech Collecting", desc: "Frameworks change. HTTP, Auth, and SQL don't." },
                   { label: "Use Tech Because You Need It", desc: "Don't add Redis unless you have a caching problem." }
                 ].map((item, i) => (
                   <li key={i} className="text-sm dark:text-slate-300 text-slate-700">
                     <span className="font-bold text-blue-600 dark:text-blue-400 print:!text-black">{item.label}</span>
                     <br/><span className="text-slate-500 dark:text-slate-400 text-xs print:!text-slate-700">{item.desc}</span>
                   </li>
                 ))}
               </ul>
            </Card>
          </div>

          <div className="space-y-6 flex flex-col">
            <h2 className="text-2xl font-bold flex items-center gap-2 print:!text-black">
              <Icons.Brain className="w-6 h-6 text-purple-500" /> AI-Assisted Engineering
            </h2>
            <Card className="p-6 dark:bg-purple-900/10 bg-purple-50 border border-purple-200 dark:border-purple-800/50 shadow-sm h-full flex flex-col justify-center print:!bg-white print:!border-slate-300">
               
               <p className="dark:text-purple-200 text-purple-900 mb-6 font-medium text-sm print:!text-black">AI tools accelerate development, but they do not replace fundamentals. Use them responsibly.</p>
               
               <div className="grid grid-cols-2 gap-4 mb-6">
                 <div>
                    <h4 className="font-bold text-emerald-600 dark:text-emerald-400 mb-2 text-xs uppercase">GOOD USES</h4>
                    <ul className="space-y-1.5 text-xs dark:text-slate-300 text-slate-700 print:!text-black">
                      <li>• Explain stack traces</li>
                      <li>• Generate boilerplate tests</li>
                      <li>• Refactor messy functions</li>
                      <li>• Explore API docs</li>
                    </ul>
                 </div>
                 <div>
                    <h4 className="font-bold text-red-600 dark:text-red-400 mb-2 text-xs uppercase">BAD USES</h4>
                    <ul className="space-y-1.5 text-xs dark:text-slate-300 text-slate-700 print:!text-black">
                      <li>• Copying entire apps</li>
                      <li>• Replacing DSA practice</li>
                      <li>• Blindly trusting AI architecture</li>
                    </ul>
                 </div>
               </div>

               <div className="bg-white/60 dark:bg-black/20 p-4 rounded-xl border border-purple-200 dark:border-purple-500/30">
                 <h3 className="font-extrabold text-purple-800 dark:text-purple-300 mb-1 uppercase text-[10px] tracking-wider">The Golden Rule</h3>
                 <p className="text-sm dark:text-purple-100 text-purple-900 italic font-medium">
                   "If AI writes it, you must be able to review it. If you cannot review it, you don't understand it well enough to ship it."
                 </p>
               </div>
            </Card>
          </div>

        </section>

        {/* FINAL OUTCOME */}
        <section className="relative rounded-[2rem] overflow-hidden p-8 md:p-12 text-center border dark:border-white/10 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-[#0d152a] shadow-lg page-break-inside-avoid print:!border-slate-300 print:!shadow-none print:!bg-none print:!bg-white">
           <div className="relative z-10 space-y-6">
              <div className="inline-block p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-2 print:hidden">
                 <Icons.CheckCircle className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight print:!text-black">Target Outcome: Placement Ready</h2>
              
              <div className="max-w-3xl mx-auto bg-white/60 dark:bg-black/20 p-6 rounded-2xl border border-white/20 dark:border-white/5 print:!border-slate-300">
                 <p className="text-lg md:text-xl dark:text-slate-200 text-slate-800 font-bold italic leading-relaxed print:!text-black">
                   "I can take a real problem, understand the requirements, design a solution, choose appropriate tech, build it, test it, secure it, deploy it, monitor it, use AI where it adds value, and explain my engineering decisions in an interview."
                 </p>
              </div>
              
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto font-medium print:!text-slate-700">
                 That is the definition of a competent Junior Software Engineer.
              </p>
           </div>
        </section>
        
      </main>
      
      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 mt-20 py-8 text-center text-slate-500 dark:text-slate-400 text-xs bg-white dark:bg-[#080c14] print:hidden">
        <div className="flex justify-center items-center gap-2 mb-2">
           <Icons.Code className="w-4 h-4" />
           <span className="font-bold tracking-widest uppercase">B.Tech Engineering Roadmap (2026)</span>
        </div>
        <p>12-Month Plan • Designed for Indian Engineering Students • Placements & Core Skills</p>
      </footer>
    </div>
  );
}