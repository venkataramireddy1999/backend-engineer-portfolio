import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, Moon, Sun, X } from 'lucide-react';
import './index.css';

const GH = 'https://github.com/venkataramireddy1999';
const LINKEDIN = 'https://www.linkedin.com/in/venkataramireddy-bobbala/';
const EMAIL = 'venkataramireddy1999@gmail.com';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const projects = [
  {
    name: 'Patient Management Platform', type: 'Distributed systems', group: 'Backend', repo: 'Patient-Management',
    desc: 'Five-service healthcare backend with a single secure API gateway, service-to-service gRPC billing, Kafka-powered analytics, and isolated PostgreSQL databases.',
    flow: ['API Gateway', 'Auth · Patient', 'gRPC / Kafka', 'Billing · Analytics'],
    tags: ['Java 17', 'Spring Boot', 'Kafka', 'gRPC', 'JWT', 'Docker'],
    learn: 'Separates synchronous business operations from asynchronous analytics events.',
  },
  {
    name: 'FilePilot AI', type: 'Agentic AI · MCP', group: 'AI & MCP', repo: 'filepilot-ai',
    desc: 'Natural-language file operations through a Spring AI client and a filesystem MCP server. Includes conversational memory and a directory-scoped Docker setup.',
    flow: ['User Request', 'Spring AI Client', 'MCP Tools', 'Scoped Filesystem'],
    tags: ['Java 21', 'Spring AI', 'MCP', 'OpenAI', 'Docker'],
    learn: 'MCP tool boundaries and scoped file access. A local-first prototype, not a hosted multi-user service.',
  },
  {
    name: 'AI Agents — Tool Calling', type: 'Spring AI', group: 'AI & MCP', repo: 'AI-agents',
    desc: 'Conversational backend orchestrating five domain-specific tool sets across travel and e-commerce, with sliding-window chat memory and a single chat endpoint.',
    flow: ['Chat Request', 'ChatClient', 'Tool Selection', 'Domain Action'],
    tags: ['Spring Boot', 'Spring AI', 'OpenAI', '@Tool', 'ChatMemory'],
    learn: 'Demonstrates LLM-driven orchestration using mocked domain data.',
  },
  {
    name: 'Polling Outbox Pattern', type: 'Reliable messaging', group: 'Backend', repo: 'outbox-pattern-demo',
    desc: 'A focused Spring Boot demonstration of the transactional outbox: save business data and events together, then reliably poll and publish to Kafka.',
    tags: ['Spring Boot', 'PostgreSQL', 'Kafka', 'Transactions'],
    learn: 'Explores the dual-write problem, at-least-once delivery, and idempotent consumer design.',
  },
  {
    name: 'Enterprise Semantic Search', type: 'AI-powered search', group: 'AI & MCP', repo: 'enterprise-search-service',
    desc: 'JWT-authenticated document upload and semantic similarity search using Spring AI embeddings with PostgreSQL and pgvector.',
    tags: ['Spring AI', 'pgvector', 'PostgreSQL', 'JWT'],
    learn: 'Prototype with a documented access-control gap in cross-document search.',
  },
  {
    name: 'E-commerce Microservices', type: 'Backend architecture', group: 'Backend', repo: 'Ecommerce-Microservices-application',
    desc: 'Multi-module application organized into API gateway, product, order, and inventory services. A practical exploration of service boundaries.',
    tags: ['Spring Boot', 'Microservices', 'API Gateway'],
    learn: 'Organizing independent backend responsibilities in a commerce domain.',
  },
];

const trace = [
  { from: 'Client', to: 'API Gateway', msg: 'Request with JWT', kind: 'sync' },
  { from: 'API Gateway', to: 'Auth · Patient', msg: 'Authenticate and route', kind: 'sync' },
  { from: 'Patient', to: 'Billing', msg: 'gRPC call', kind: 'sync' },
  { from: 'Patient', to: 'Kafka', msg: 'Publish event', kind: 'async' },
  { from: 'Kafka', to: 'Analytics', msg: 'Consume independently', kind: 'async' },
];

const skills = [
  { name: 'Backend & APIs', list: ['Java 8 / 11 / 17', 'Spring Boot · Spring MVC', 'REST APIs · Spring Data JPA', 'Spring JDBC · SQL'] },
  { name: 'Distributed systems', list: ['Microservices architecture', 'Apache Kafka · gRPC', 'API Gateway · Event-driven systems', 'System design · Rate limiting'] },
  { name: 'Data & security', list: ['PostgreSQL · MySQL', 'Redis · Spring Cache', 'JWT · Spring Security', 'Indexing · Query optimization'] },
  { name: 'AI & delivery', list: ['Spring AI · OpenAI', 'LLM tool calling · MCP projects', 'Docker · Docker Compose', 'Git · Maven · CI/CD'] },
];

const principles = [
  { title: 'System design', text: 'Scalability, service boundaries, load balancing' },
  { title: 'Asynchronous workflows', text: 'Kafka, transactional outbox, delivery semantics' },
  { title: 'Secure APIs', text: 'JWT, role-based access, gateway protection' },
  { title: 'Production thinking', text: 'Latency, logging, root-cause analysis' },
];

const experienceBullets = [
  'Developed Java and Spring Boot microservices and secure REST APIs for enterprise applications.',
  'Integrated Kafka-based asynchronous communication and Redis caching for higher-throughput, lower-latency services.',
  'Improved PostgreSQL/MySQL queries, containerized services with Docker, and investigated production incidents.',
  'Designed JWT authentication and role-based access controls with Spring Security.',
];

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) {}
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function Trace() {
  return (
    <figure className="trace">
      <figcaption className="trace-title">Patient Management, request path</figcaption>
      <ol className="trace-list">
        {trace.map((s, i) => (
          <li key={s.from + s.to} className={`trace-step ${s.kind}`} style={{ '--i': i }}>
            <p className="trace-route"><span>{s.from}</span> to <span>{s.to}</span></p>
            <p className="trace-msg">
              {s.msg}
              <span className="trace-kind">{s.kind}</span>
            </p>
          </li>
        ))}
      </ol>
      <p className="trace-key">
        <span className="key" /> synchronous
        <span className="key async" /> asynchronous, via Kafka
      </p>
    </figure>
  );
}

function Flow({ steps }) {
  return (
    <ol className="flow" aria-label="Request flow">
      {steps.map((s) => <li key={s}>{s}</li>)}
    </ol>
  );
}

function ProjectRow({ p }) {
  return (
    <article className="project">
      <h3 className="project-name">{p.name}</h3>
      <p className="project-type">{p.type}</p>
      <p className="project-desc">{p.desc}</p>
      {p.flow && <Flow steps={p.flow} />}
      <p className="takeaway"><strong>Takeaway:</strong> {p.learn}</p>
      <p className="tags">{p.tags.join(', ')}</p>
      <a href={`${GH}/${p.repo}`} target="_blank" rel="noreferrer" className="project-link">
        <Github size={15} aria-hidden="true" /> Source code <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </article>
  );
}

function Section({ id, title, note, children }) {
  return (
    <section id={id} className="wrap section">
      <div className="section-head">
        <h2>{title}</h2>
        {note && <p className="section-note">{note}</p>}
      </div>
      <div>{children}</div>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  const visible = filter === 'All' ? projects : projects.filter((p) => p.group === filter);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      <header className="site-header">
        <div className="wrap header-inner">
          <a href="#top" className="wordmark">Venkata Rami Reddy</a>

          <nav className="nav-desktop" aria-label="Primary">
            {NAV.map((n) => (
              <a key={n.id} className="nav-link" href={`#${n.id}`}>{n.label}</a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              className="icon-btn nav-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="wrap nav-mobile" aria-label="Mobile">
            {NAV.map((n) => (
              <a key={n.id} onClick={closeMenu} href={`#${n.id}`} className="nav-link">{n.label}</a>
            ))}
          </nav>
        )}
      </header>

      <main id="main">
        <div id="top" className="wrap hero">
          <div>
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              Open to Java backend opportunities
            </p>

            <h1>Java backend engineer building APIs and event-driven services.</h1>

            <p className="lead">
              I'm <strong>Venkata Rami Reddy Bobbala</strong>, a Java backend developer with four years of experience.
              I design microservices, secure REST APIs, and asynchronous workflows, and I explore where Spring AI
              fits into production backend systems.
            </p>

            <div className="actions">
              <a className="btn-ink" href="#projects">See the projects</a>
              <a className="text-link" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>

            <dl className="facts">
              <div>
                <dt>Experience</dt>
                <dd>4+ years</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd><MapPin size={14} aria-hidden="true" /> Hyderabad, India</dd>
              </div>
              <div>
                <dt>Projects shown</dt>
                <dd>6</dd>
              </div>
            </dl>
          </div>

          <Trace />
        </div>

        <Section id="about" title="About" note="Backend-first, systems-minded.">
          <div className="prose">
            <p>
              My focus is the whole backend lifecycle: API contracts, authentication, data modeling, asynchronous
              communication, observability, and deployment. I enjoy understanding why a system stays reliable as
              traffic, complexity, and teams grow.
            </p>
            <p>
              My career direction is end-to-end backend engineering, with distributed systems and system design at
              the core, and practical AI integrations as a specialty.
            </p>
          </div>
          <dl className="principles">
            {principles.map((x) => (
              <div key={x.title}>
                <dt>{x.title}</dt>
                <dd>{x.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="experience" title="Experience">
          <div className="exp">
            <div className="exp-meta">
              <p className="exp-company">Tata Consultancy Services</p>
              <p>Java Backend Developer</p>
              <p>Hyderabad, India</p>
              <p>Dec 2021 – Dec 2025</p>
            </div>
            <div>
              <h3>Scalable enterprise backend systems</h3>
              <ul className="bullets">
                {experienceBullets.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <p className="note">
                Experience details are drawn from my résumé. The open-source projects below are separate personal work.
              </p>
            </div>
          </div>
        </Section>

        <Section id="projects" title="Projects" note="Selected work. Each entry links to its repository.">
          <div className="filters" role="group" aria-label="Filter projects">
            {['All', 'Backend', 'AI & MCP'].map((x) => (
              <button key={x} onClick={() => setFilter(x)} aria-pressed={filter === x} className="filter">{x}</button>
            ))}
          </div>

          {visible.map((p) => <ProjectRow key={p.repo} p={p} />)}

          <a className="text-link repos-link" href={`${GH}?tab=repositories`} target="_blank" rel="noreferrer">
            Explore all repositories
          </a>
        </Section>

        <Section id="skills" title="Skills">
          <dl>
            {skills.map((s) => (
              <div key={s.name} className="skill-row">
                <dt>{s.name}</dt>
                <dd>
                  <ul>
                    {s.list.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <div>
            <p className="contact-line">Let's build something that scales.</p>
            <p className="contact-body">
              I'm interested in Java backend engineering, microservices, distributed systems, and teams solving
              meaningful infrastructure problems. I'd be glad to connect.
            </p>
            <div className="contact-links">
              <a href={`mailto:${EMAIL}`} className="btn-ink"><Mail size={16} aria-hidden="true" /> Email me</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="text-link"><Linkedin size={15} aria-hidden="true" /> LinkedIn</a>
              <a href={GH} target="_blank" rel="noreferrer" className="text-link"><Github size={15} aria-hidden="true" /> GitHub</a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p>© {new Date().getFullYear()} Venkata Rami Reddy Bobbala</p>
          <p>Set in Instrument Serif and Instrument Sans · Built with React, Vite, and Tailwind</p>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
