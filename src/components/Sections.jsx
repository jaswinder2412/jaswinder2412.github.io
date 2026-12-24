import { useState } from "react";
import emailjs from "@emailjs/browser";
import { logo, menu, close } from "../assets";
import { navLinks, services, skillGroups, education, certifications, experiences, testimonials, projects } from "../constants";

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a href="#top" className="brand">
        <img src={logo} alt="" /> Jaswinder Singh
      </a>
      <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <img src={open ? close : menu} alt="" />
      </button>
      <nav className={open ? "open" : ""}>
        {navLinks.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>
            {l.title}
          </a>
        ))}
      </nav>
    </header>
  );
}

export const Hero = () => (
  <section id="top" className="hero" data-shape="0" data-x="2.1">
    <h1>
      <span>Jaswinder</span>
      <span>Singh</span>
    </h1>
    <p>Full-stack developer in Montréal with 9 years of experience. I build web applications, REST APIs, payment integrations and cloud solutions. Canadian permanent resident — open to roles anywhere in Canada.</p>
    <div className="actions">
      <a className="button" href="#projects">See projects</a>
      <a className="button ghost" href="#contact">Get in touch</a>
    </div>
  </section>
);

export const About = () => (
  <section id="about" data-shape="1" data-x="2.2">
    <div className="column reveal">
      <h2>Overview</h2>
      <p className="lead">
        Full-stack developer with 9 years of experience building scalable web applications, REST APIs, payment
        integrations and cloud-based solutions with PHP, Laravel, React, Node.js, Express.js, MySQL, MongoDB and
        AWS. Experienced in client collaboration, application deployment, third-party API integrations and Agile
        development. IELTS General Training overall score: 8.0.
      </p>
      <ul className="services">
        {services.map((s) => (
          <li key={s.title}>
            <img src={s.icon} alt="" />
            {s.title}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const Experience = () => (
  <section id="work" data-shape="2" data-x="2.4">
    <div className="column">
      <h2 className="reveal">Work experience</h2>
      <ol className="timeline">
        {experiences.map((e) => (
          <li key={e.company_name} className="reveal">
            <h3>{e.title}</h3>
            <p>{e.company_name}</p>
            <p className="date">{e.date}</p>
            <ul>
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const Skills = () => (
  <section id="tech" data-shape="4" data-x="-2.4">
    <div className="column right reveal">
      <h2>Skills</h2>
      <dl className="skills">
        {skillGroups.map((g) => (
          <div key={g.name}>
            <dt>{g.name}</dt>
            <dd>{g.items.map((i) => <span key={i}>{i}</span>)}</dd>
          </div>
        ))}
      </dl>
      <h3 className="sub">Education</h3>
      {education.map((e) => (
        <p key={e.title} className="school">
          <strong>{e.title}</strong>
          {e.school}<br />{e.date}
        </p>
      ))}
      <h3 className="sub">Certifications</h3>
      <ul className="certs">
        {certifications.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </div>
  </section>
);

const tilt = (e) => {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - b.left) / b.width - 0.5) * 10}deg`);
  e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - b.top) / b.height) * 10}deg`);
};
const untilt = (e) => {
  e.currentTarget.style.setProperty("--ry", "0deg");
  e.currentTarget.style.setProperty("--rx", "0deg");
};

export const Projects = () => (
  <section id="projects" className="gallery" data-shape="3" data-x="0">
    <div className="stage">
      <h2>Projects</h2>
      <div className="track">
        {projects.map((p) => (
          <article key={p.name} className="card" onPointerMove={tilt} onPointerLeave={untilt}>
            <img src={p.image} alt={`Screenshot of ${p.name}`} />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p className="tags">{p.tags.map((t) => t.name).join(", ")}</p>
            {p.source_code_link !== "https://github.com/" && (
              <a href={p.source_code_link} target="_blank" rel="noreferrer">{p.link_label || "Visit site"}</a>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const Xavertise = () => (
  <section id="xavertise" data-shape="0" data-x="-2.2" className="xavertise">
    <div className="column reveal">
      <p className="eyebrow">My company</p>
      <h2>Xavertise</h2>
      <p className="lead">
        I founded Xavertise, an AI-first web design and development studio in Montréal: websites and
        e-commerce, agentic AI and LLM work, SEO, social media marketing and branding — one-time USD
        packages from $250. Our CRM and ERP will be publicly free, with XAVCOUNTING for your books.
      </p>
      <ul className="services">
        <li>Websites &amp; e-commerce</li>
        <li>Agentic AI &amp; LLM</li>
        <li>SEO &amp; SMM</li>
        <li>Branding &amp; logo</li>
      </ul>
      <div className="actions" style={{ marginTop: 28 }}>
        <a className="button" href="https://xavertise.com" target="_blank" rel="noreferrer">Visit xavertise.com</a>
        <a className="button ghost" href="https://www.linkedin.com/company/xavertise" target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="button ghost" href="https://www.instagram.com/xavertise/" target="_blank" rel="noreferrer">Instagram</a>
        <a className="button ghost" href="https://youtu.be/yG3CtL8CJ_w" target="_blank" rel="noreferrer">DevOps Ep. 1</a>
      </div>
      <p className="contacts" style={{ marginTop: 22 }}>
        <a href="mailto:info@xavertise.com">info@xavertise.com</a>
        <a href="tel:+18195131646">+1 819-513-1646</a>
      </p>
    </div>
  </section>
);

export const Praise = () => (
  <section data-shape="0" data-x="0" className="praise">
    <h2 className="reveal">What others say</h2>
    <div className="quotes">
      {testimonials.map((t) => (
        <figure key={t.name} className="reveal">
          <blockquote>{t.testimonial}</blockquote>
          <figcaption>{t.name}, {t.designation} of {t.company}</figcaption>
        </figure>
      ))}
    </div>
  </section>
);

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const send = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .send(
        "service_r0jcplm",
        "template_1t76uxq",
        {
          form_name: form.name,
          to_name: "Jaswinder",
          from_email: form.email,
          to_email: "maanjaswinder2404@gmail.com",
          message: form.message,
        },
        "Jqq9AvwIuSjoMiA5c"
      )
      .then(
        () => {
          setForm({ name: "", email: "", message: "" });
          setStatus("Message sent. I will get back to you soon.");
        },
        () => setStatus("The message was not sent. Please try again.")
      );
  };

  return (
    <section id="contact" data-shape="4" data-x="2.2">
      <form className="column reveal" onSubmit={send}>
        <h2>Get in touch</h2>
        <p className="contacts">
          <a href="mailto:maanjaswinder2404@gmail.com">maanjaswinder2404@gmail.com</a>
          <a href="tel:+14389792412">+1 438-979-2412</a>
          <a href="https://github.com/jaswinder2412" target="_blank" rel="noreferrer">github.com/jaswinder2412</a>
          <span>Montréal, Québec</span>
        </p>
        <label>Your name<input name="name" required value={form.name} onChange={change} /></label>
        <label>Your email<input name="email" type="email" required value={form.email} onChange={change} /></label>
        <label>Your message<textarea name="message" rows="5" required value={form.message} onChange={change} /></label>
        <button className="button" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send message"}
        </button>
        <p role="status">{status !== "sending" && status}</p>
      </form>
    </section>
  );
}
