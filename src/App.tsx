import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Cpu, Download, Mail } from 'lucide-react';
import { Loader } from './components/Loader';
import { achievements, certifications, profile, projects, stack } from './data';

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(pointer: fine)').matches;

function Cursor() {
  useEffect(() => {
    if (reducedMotion() || !finePointer()) return;
    const dot = document.getElementById('cursor-dot');
    if (!dot) return;
    const xTo = gsap.quickTo(dot, 'x', { duration: 0.25, ease: 'power3' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.25, ease: 'power3' });
    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: Event) => {
      const target = e.target as HTMLElement;
      dot.dataset.active = String(Boolean(target.closest('a, button, [data-hover]')));
    };
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
    };
  }, []);

  return <div id="cursor-dot" className="cursor-dot pointer-events-none fixed left-0 top-0 z-[90] hidden" aria-hidden="true" />;
}

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-offwhite/10 bg-charcoal/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Main">
        <a href="#home" className="flex items-center gap-2 font-semibold tracking-tight text-offwhite">
          <Cpu className="h-5 w-5 text-accent" aria-hidden="true" />
          Sanjay.dev
        </a>
        <ul className="hidden gap-6 text-sm text-offwhite/70 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="transition-colors hover:text-accent">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="rounded-full border border-accent/60 px-4 py-1.5 text-sm text-accent transition hover:bg-accent hover:text-charcoal">
          Say hello
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      <div className="hero-glow pointer-events-none absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 py-10 lg:grid-cols-[1fr_20rem]">
        <div>
          <p data-reveal className="font-mono text-sm uppercase tracking-[0.25em] text-accent">
            Hello, I am
          </p>
          <h1 data-reveal className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-offwhite sm:text-7xl">
            {profile.name}
          </h1>
          <p data-reveal className="mt-6 text-xl text-offwhite/80 sm:text-2xl">
            {profile.role}
          </p>
          <p data-reveal className="mt-6 max-w-2xl text-base leading-relaxed text-offwhite/60">
            {profile.bio}
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              data-magnetic
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-charcoal"
            >
              View projects <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              data-magnetic
              className="inline-flex items-center gap-2 rounded-full border border-offwhite/30 px-6 py-3 text-sm font-medium text-offwhite transition hover:border-accent hover:text-accent"
            >
              Get in touch <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div data-reveal data-hover className="photo-frame w-full max-w-xs justify-self-center">
          <img src="profile.jpg" alt={profile.name} width={720} height={900} className="block h-auto w-full" />
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <h2 data-reveal className="text-4xl font-semibold tracking-tight text-offwhite sm:text-5xl">
        Projects
      </h2>
      <div className="mt-14 grid grid-cols-1 gap-10">
        {projects.map((project) => (
          <article key={project.title} data-reveal className="project-card group rounded-3xl border border-offwhite/10 bg-offwhite/[0.03] p-6 transition duration-500 hover:border-accent/50 hover:bg-offwhite/[0.06] sm:p-10">
            <h3 className="text-2xl font-semibold text-offwhite sm:text-3xl">{project.title}</h3>
            {project.banner && (
              <figure className="mt-6">
                <img
                  src={project.banner.src}
                  alt={project.banner.alt}
                  width={project.banner.width}
                  height={project.banner.height}
                  loading="lazy"
                  className="h-auto w-full rounded-xl border border-offwhite/10"
                />
                <figcaption className="mt-2 text-xs text-offwhite/40">{project.banner.caption}</figcaption>
              </figure>
            )}
            <p className="mt-4 max-w-3xl text-offwhite/70">{project.summary}</p>
            <ul className="mt-6 grid gap-2 text-sm text-offwhite/60">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full border border-offwhite/15 px-3 py-1 text-xs text-offwhite/70">
                  {t}
                </span>
              ))}
            </div>
            {project.image && (
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                loading="lazy"
                className="mt-8 h-auto w-full rounded-xl border border-offwhite/10"
              />
            )}
            {project.diagram && (
              <a href={project.diagram.src} target="_blank" rel="noopener noreferrer" data-hover className="mt-8 block overflow-x-auto rounded-xl border border-offwhite/10">
                <img
                  src={project.diagram.src}
                  alt={project.diagram.alt}
                  width={project.diagram.width}
                  height={project.diagram.height}
                  loading="lazy"
                  className="h-auto w-full min-w-[40rem]"
                />
              </a>
            )}
            {project.flows && (
              <div className="mt-8 grid gap-6 rounded-xl border border-offwhite/10 bg-charcoal/40 p-6">
                {project.flows.map((flow) => (
                  <div key={flow.label}>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-offwhite/50">{flow.label}</p>
                    <ol className="mt-4 flex flex-wrap items-center gap-3">
                      {flow.steps.map((step, i) => (
                        <li key={step} className="flex items-center gap-3">
                          <span className="rounded-lg border border-offwhite/15 bg-charcoal/40 px-4 py-2 text-sm text-offwhite/80">{step}</span>
                          {i < flow.steps.length - 1 && <span className="text-accent" aria-hidden="true">&rarr;</span>}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            )}
            {project.metrics && (
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-offwhite/10 bg-charcoal/40 p-4">
                    <div className="text-2xl font-semibold text-accent sm:text-3xl">{m.value}</div>
                    <div className="mt-1 text-xs uppercase tracking-wide text-offwhite/50">{m.label}</div>
                  </div>
                ))}
              </div>
            )}
            {project.comparison && (
              <div className="mt-8 rounded-xl border border-offwhite/10 bg-charcoal/40 p-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-offwhite/50">{project.comparison.caption}</p>
                <div className="mt-5 grid gap-4">
                  {project.comparison.models.map((model) => (
                    <div key={model.name}>
                      <div className="mb-1.5 flex items-baseline justify-between text-sm">
                        <span className="text-offwhite/80">{model.name}</span>
                        <span className="font-mono text-accent">{model.display}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-offwhite/10">
                        <div className="model-bar h-full rounded-full bg-accent" style={{ width: `${model.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {project.pipeline && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {project.pipeline.map((step, i) => (
                  <div key={step} className="flex items-center gap-3">
                    <span className="rounded-lg border border-offwhite/15 bg-charcoal/40 px-4 py-2 text-sm text-offwhite/80">{step}</span>
                    {i < project.pipeline!.length - 1 && <span className="text-accent" aria-hidden="true">&rarr;</span>}
                  </div>
                ))}
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                >
                  Visit website <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
              >
                View on GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-28">
      <h2 data-reveal className="text-4xl font-semibold tracking-tight text-offwhite sm:text-5xl">
        Tech stack
      </h2>
      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group) => (
          <div key={group.category} data-reveal className="rounded-2xl border border-offwhite/10 p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{group.category}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-full bg-offwhite/[0.06] px-3 py-1.5 text-sm text-offwhite/80">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-6 py-28">
      <h2 data-reveal className="text-4xl font-semibold tracking-tight text-offwhite sm:text-5xl">
        Certifications
      </h2>
      <ul className="mt-12 divide-y divide-offwhite/10 border-y border-offwhite/10">
        {certifications.map((c) => (
          <li key={c.name} data-reveal className="flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-lg text-offwhite">{c.name}</span>
            <span className="font-mono text-sm text-offwhite/50">{c.date}</span>
          </li>
        ))}
      </ul>
      <div data-reveal className="mt-12">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Achievements</h3>
        <ul className="mt-4 grid gap-3 text-offwhite/70">
          {achievements.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-6 py-28">
      <div data-reveal className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-accent/30 bg-accent/[0.05] p-10 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-semibold text-offwhite sm:text-4xl">Resume</h2>
          <p className="mt-3 max-w-xl text-offwhite/70">My education, skills, projects and certificates on one page.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <a
            href="Sanjay_Srivastav_Resume.pdf"
            download
            data-magnetic
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-charcoal"
          >
            Download resume <Download className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="Sanjay_Srivastav_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className="inline-flex items-center gap-2 rounded-full border border-offwhite/30 px-6 py-3 text-sm font-medium text-offwhite transition hover:border-accent hover:text-accent"
          >
            View <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-28 pt-20">
      <h2 data-reveal className="text-4xl font-semibold tracking-tight text-offwhite sm:text-6xl">
        Let us build something.
      </h2>
      <a
        data-reveal
        data-magnetic
        href={`mailto:${profile.email}`}
        className="mt-8 inline-flex items-center gap-3 text-xl text-accent hover:underline sm:text-2xl"
      >
        <Mail className="h-6 w-6" aria-hidden="true" />
        {profile.email}
      </a>
      <ul data-reveal className="mt-12 flex flex-wrap gap-6 text-offwhite/70">
        {profile.links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" data-hover className="transition hover:text-accent">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <footer className="mt-24 border-t border-offwhite/10 pt-8 text-sm text-offwhite/40">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const onDone = useCallback(() => setLoaded(true), []);

  useLayoutEffect(() => {
    if (!loaded) return;
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
      });
      gsap.fromTo('.hero-glow', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 2, ease: 'power2.out' });
      gsap.utils.toArray<HTMLElement>('.model-bar').forEach((bar) => {
        gsap.from(bar, {
          scaleX: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: bar, start: 'top 92%', once: true },
        });
      });
    });
    return () => ctx.revert();
  }, [loaded]);

  useEffect(() => {
    if (!loaded || reducedMotion() || !finePointer()) return;
    const cleanups: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.25);
        yTo((e.clientY - r.top - r.height / 2) * 0.25);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', leave);
      cleanups.push(() => {
        el.removeEventListener('mousemove', move);
        el.removeEventListener('mouseleave', leave);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, [loaded]);

  return (
    <>
      {!loaded && <Loader onDone={onDone} />}
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Stack />
        <Certifications />
        <Resume />
        <Contact />
      </main>
    </>
  );
}
