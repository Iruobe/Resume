import React, { useEffect, useState } from 'react';
import './App.css';
import { RouterProvider, useRouter, Layout, Link } from './Layout';
import { Icon, GitHubIcon, LinkedInIcon } from './Icons';
import PlantItScreen from './PlantItScreen';
import {
  PROFILE,
  SKILLS,
  EXPERIENCE,
  EDUCATION,
  PROGRAMS,
  PROJECTS,
  CATEGORIES,
} from './data';

/* ═══════════════════════════════════════════════════════════════════
   SHARED PIECES
   ═══════════════════════════════════════════════════════════════════ */
function useTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

function SectionBadge({ icon = 'sparkles', children }) {
  return (
    <span className="section-badge">
      <Icon name={icon} size={12} />
      {children}
    </span>
  );
}

function PageHeader({ badge, icon, title, lead }) {
  return (
    <header className="page-header container">
      <SectionBadge icon={icon}>{badge}</SectionBadge>
      <h1 className="page-title">{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
    </header>
  );
}

function Avatar() {
  return (
    <div className="avatar">
      {PROFILE.headshot ? (
        <img src={PROFILE.headshot} alt={PROFILE.name} />
      ) : (
        <span className="avatar-initials" aria-hidden="true">
          {PROFILE.initials}
        </span>
      )}
    </div>
  );
}

function SkillCard({ category }) {
  return (
    <div className="card skill-card">
      <div className="card-title-row">
        <span className={`icon-tile tone-${category.tone}`}>
          <Icon name={category.icon} size={22} />
        </span>
        <h3 className="card-title">{category.name}</h3>
      </div>
      <div className="chip-row">
        {category.skills.map((s) => (
          <span key={s} className={`chip tone-${category.tone}`}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectLinks({ links }) {
  const items = [];
  if (links.live) items.push({ href: links.live, label: 'Live site', icon: 'externalLink' });
  if (links.code) items.push({ href: links.code, label: 'Code', icon: 'code' });
  if (links.playStore) items.push({ href: links.playStore, label: 'Google Play', icon: 'play' });
  if (links.privacy) items.push({ href: links.privacy, label: 'Privacy policy', icon: 'shield', internal: true });
  if (!items.length) return null;

  return (
    <div className="project-links">
      {items.map((l) =>
        l.internal ? (
          <Link key={l.label} to={l.href} className="btn btn-ghost btn-sm">
            <Icon name={l.icon} size={14} /> {l.label}
          </Link>
        ) : (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
            <Icon name={l.icon} size={14} /> {l.label}
          </a>
        )
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  const primary = project.links.live || project.links.code || project.links.playStore;

  return (
    <article className="card project-card">
      <div className="project-card-glow" aria-hidden="true" />
      <div className="badge-row">
        <span className="badge badge-secondary">{project.category}</span>
        {project.featured && <span className="badge badge-primary">Featured</span>}
      </div>

      <h3 className="project-title">
        {primary ? (
          <a href={primary} target="_blank" rel="noreferrer">
            {project.title}
            <Icon name="externalLink" size={15} className="muted-icon" />
          </a>
        ) : (
          project.title
        )}
      </h3>
      <p className="project-context">{project.context}</p>
      <p className="project-desc">{project.description}</p>

      {project.role && (
        <p className="project-role">
          <strong>My role:</strong> {project.role}
        </p>
      )}

      {project.highlights.length > 0 && (
        <ul className="highlights">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}

      <div className="tag-row">
        {project.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>

      <ProjectLinks links={project.links} />
    </article>
  );
}

function TimelineList({ items }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.org + item.time} className="timeline-item">
          <span className="timeline-dot" aria-hidden="true" />
          <div className="timeline-head">
            <h3 className="timeline-org">{item.org}</h3>
            <time className="timeline-time">{item.time}</time>
          </div>
          <p className="timeline-role">{item.role}</p>
          <p className="timeline-desc">{item.desc}</p>
        </li>
      ))}
    </ol>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   HOME
   ═══════════════════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <Avatar />
        <h1 className="hero-title">Hi, I'm {PROFILE.name}</h1>
        <p className="hero-tagline">{PROFILE.heroTagline}</p>
        <div className="btn-row">
          <Link to="/contact" className="btn btn-primary btn-lg">
            Get in touch
          </Link>
          <Link to="/projects" className="btn btn-outline btn-lg">
            View projects
          </Link>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section section-tinted" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-head">
          <SectionBadge>About me</SectionBadge>
          <h2 id="about-heading" className="section-title">
            Machine learning, data and <span className="accent">cloud engineering</span>
          </h2>
          <p className="section-lead">{PROFILE.aboutLead}</p>
        </div>

        <div className="about-grid">
          <div className="card background-card">
            <div className="card-title-row">
              <span className="icon-tile tone-neutral">
                <Icon name="graduationCap" size={22} />
              </span>
              <h3 className="card-title card-title-lg">Background</h3>
            </div>
            <p className="muted-text">{PROFILE.aboutBody}</p>
          </div>

          <div className="skills-grid">
            {SKILLS.map((c) => (
              <SkillCard key={c.name} category={c} />
            ))}
          </div>
        </div>

        <div className="center">
          <Link to="/about" className="btn btn-primary btn-lg">
            More about me <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const featured = PROJECTS.filter((p) => p.featured);
  return (
    <section className="section" aria-labelledby="featured-heading">
      <div className="container">
        <div className="section-head">
          <SectionBadge icon="briefcase">Featured work</SectionBadge>
          <h2 id="featured-heading" className="section-title">
            Featured projects
          </h2>
          <p className="section-lead">
            A recommender system at scale, a serverless AI app and a live client platform.
          </p>
        </div>
        <div className="project-grid">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        <div className="center">
          <Link to="/projects" className="btn btn-outline btn-lg">
            View all projects <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  useTitle(`${PROFILE.name} | ${PROFILE.shortTitle}`);
  return (
    <>
      <Hero />
      <AboutSection />
      <FeaturedProjects />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ABOUT PAGE
   ═══════════════════════════════════════════════════════════════════ */
function AboutPage() {
  useTitle(`About | ${PROFILE.name}`);
  return (
    <>
      <PageHeader badge="About" icon="graduationCap" title="About me" lead={PROFILE.aboutLead} />

      <div className="container about-page">
        <div className="card background-card">
          <p className="muted-text">{PROFILE.aboutBody}</p>
          <p className="meta-line">
            <Icon name="mapPin" size={15} /> {PROFILE.location}
          </p>
        </div>

        <section className="about-block" aria-labelledby="exp-heading">
          <h2 id="exp-heading" className="block-title">
            <Icon name="briefcase" size={20} /> Experience
          </h2>
          <TimelineList items={EXPERIENCE} />
        </section>

        <section className="about-block" aria-labelledby="edu-heading">
          <h2 id="edu-heading" className="block-title">
            <Icon name="graduationCap" size={20} /> Education
          </h2>
          <TimelineList items={EDUCATION} />
        </section>

        <section className="about-block" aria-labelledby="prog-heading">
          <h2 id="prog-heading" className="block-title">
            <Icon name="award" size={20} /> Programs
          </h2>
          <TimelineList items={PROGRAMS} />
        </section>

        <section className="about-block" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="block-title">
            <Icon name="code" size={20} /> Skills
          </h2>
          <div className="skills-grid">
            {SKILLS.map((c) => (
              <SkillCard key={c.name} category={c} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PROJECTS PAGE
   ═══════════════════════════════════════════════════════════════════ */
function ProjectsPage() {
  useTitle(`Projects | ${PROFILE.name}`);
  const [filter, setFilter] = useState('All');
  const filters = ['All', ...CATEGORIES];
  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <PageHeader
        badge="Projects"
        icon="briefcase"
        title="Projects"
        lead="Machine learning, data systems, cloud backends and the testing behind them. Team projects say which part was mine."
      />
      <div className="container">
        <div className="filter-row" role="group" aria-label="Filter projects by category">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`filter-chip ${filter === f ? 'active' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className="filter-count">
                {f === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length}
              </span>
            </button>
          ))}
        </div>
        <div className="project-grid page-bottom">
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   CONTACT PAGE — the form opens the visitor's email app (no backend)
   ═══════════════════════════════════════════════════════════════════ */
function ContactPage() {
  useTitle(`Contact | ${PROFILE.name}`);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const update = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address';
    if (!form.message.trim()) next.message = 'Enter a message';
    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(`${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHeader
        badge="Contact"
        icon="mail"
        title="Get in touch"
        lead="I'm looking for machine learning, data and cloud engineering roles. Send me a message and I'll get back to you."
      />
      <div className="container contact-grid page-bottom">
        <div className="contact-cards">
          <a className="card contact-card" href={`mailto:${PROFILE.email}`}>
            <span className="icon-tile tone-neutral"><Icon name="mail" size={20} /></span>
            <span>
              <span className="contact-label">Email</span>
              <span className="contact-value">{PROFILE.email}</span>
            </span>
          </a>
          <a className="card contact-card" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <span className="icon-tile tone-neutral"><LinkedInIcon size={20} /></span>
            <span>
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">{PROFILE.name}</span>
            </span>
          </a>
          <a className="card contact-card" href={PROFILE.github} target="_blank" rel="noreferrer">
            <span className="icon-tile tone-neutral"><GitHubIcon size={20} /></span>
            <span>
              <span className="contact-label">GitHub</span>
              <span className="contact-value">github.com/Iruobe</span>
            </span>
          </a>
          <div className="card contact-card">
            <span className="icon-tile tone-neutral"><Icon name="mapPin" size={20} /></span>
            <span>
              <span className="contact-label">Location</span>
              <span className="contact-value">{PROFILE.location}</span>
            </span>
          </div>
        </div>

        <form className="card contact-form" onSubmit={submit} noValidate>
          <h2 className="card-title card-title-lg">Send a message</h2>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" value={form.name} onChange={update('name')} placeholder="Jane Smith" aria-invalid={!!errors.name} />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={update('email')} placeholder="jane@company.com" aria-invalid={!!errors.email} />
            {errors.email && <p className="field-error">{errors.email}</p>}
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows={5} value={form.message} onChange={update('message')} placeholder="Tell me about the role or project" aria-invalid={!!errors.message} />
            {errors.message && <p className="field-error">{errors.message}</p>}
          </div>
          <button type="submit" className="btn btn-primary btn-lg btn-block">
            <Icon name="send" size={16} /> Send message
          </button>
          <p className="form-note">This opens your email app with the message filled in.</p>
        </form>
      </div>
    </>
  );
}

function NotFoundPage() {
  useTitle(`Page not found | ${PROFILE.name}`);
  return (
    <div className="container not-found">
      <h1 className="page-title">Page not found</h1>
      <p className="page-lead">That page doesn't exist.</p>
      <Link to="/" className="btn btn-primary btn-lg">
        Back to home
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   APP ROOT
   ═══════════════════════════════════════════════════════════════════ */
const ROUTES = {
  '/': HomePage,
  '/about': AboutPage,
  '/projects': ProjectsPage,
  '/contact': ContactPage,
  '/plant-it': PlantItScreen,
};

function Routes() {
  const { path } = useRouter();
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const Page = ROUTES[clean] || NotFoundPage;
  return (
    <Layout>
      <Page />
    </Layout>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Routes />
    </RouterProvider>
  );
}
