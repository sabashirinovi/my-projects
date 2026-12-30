"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Plus, Quote, ServiceIcon } from "./icons";
import { nav, services, faq, work, site } from "@/lib/content";

/* Blendet alle .reveal-Elemente beim Scrollen weich ein */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* Number that counts up when it becomes visible */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1600;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <span ref={ref}>
      {n.toLocaleString("de-DE")}
      {suffix}
    </span>
  );
}

/* Navigation inside the hero image + mobile menu */
export function HeroNav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="hero-nav" aria-label="Main navigation">
        {nav.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <button
        className={`menu-btn ${open ? "is-open" : ""}`}
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
      <div className={`mobile-menu ${open ? "is-open" : ""}`}>
        {nav.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}

/* Services: accordion with changing image */
export function ServicesAccordion() {
  const [active, setActive] = useState(0);
  return (
    <div className="services-grid">
      <div className="services-media reveal">
        {services.items.map((s, i) => (
          <Image
            key={s.image}
            src={s.image}
            alt={s.title}
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className={i === active ? "is-active" : ""}
          />
        ))}
      </div>
      <div className="services-list">
        {services.items.map((s, i) => {
          const isOpen = i === active;
          return (
            <div key={s.title} className={`service-item ${isOpen ? "is-open" : ""}`}>
              <button
                className="service-head"
                aria-expanded={isOpen}
                onClick={() => setActive(isOpen ? -1 : i)}
              >
                <span className="service-icon">
                  <ServiceIcon name={s.icon} />
                </span>
                <span className="service-title">{s.title}</span>
                <Plus className="toggle" />
              </button>
              <div className="collapse">
                <div>
                  <p>{s.text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Projects: cards that stack on top of each other while scrolling */
export function WorkStack() {
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = refs.current.filter(Boolean) as HTMLElement[];
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        const inner = card.firstElementChild as HTMLElement;
        if (!next) {
          inner.style.transform = "";
          return;
        }
        const top = card.getBoundingClientRect().top;
        const nextTop = next.getBoundingClientRect().top;
        const h = card.offsetHeight;
        const p = Math.min(1, Math.max(0, 1 - (nextTop - top) / h));
        inner.style.transform = `scale(${1 - p * 0.06})`;
        inner.style.filter = `brightness(${1 - p * 0.12})`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="work-stack">
      {work.items.map((w, i) => (
        <article
          key={w.title}
          className="work-sticky"
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <div className={`work-card ${w.dark ? "is-dark" : ""}`}>
            <div className="work-img">
              <Image src={w.image} alt={w.title} fill sizes="(max-width: 900px) 100vw, 40vw" />
            </div>
            <div className="work-body">
              <h3>{w.title}</h3>
              <p className="work-text">{w.text}</p>
              <div className="tags">
                {w.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <blockquote>
                <Quote className="quote-mark" />
                <p>{w.quote}</p>
              </blockquote>
              <div className="person">
                <Image src={w.avatar} alt="" width={64} height={64} />
                <span>{w.author}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* FAQ accordion */
export function FaqList() {
  const [active, setActive] = useState(0);
  return (
    <div className="faq-list">
      {faq.items.map((f, i) => {
        const isOpen = i === active;
        return (
          <div key={f.q} className={`faq-item reveal ${isOpen ? "is-open" : ""}`}>
            <button aria-expanded={isOpen} onClick={() => setActive(isOpen ? -1 : i)}>
              <span>{f.q}</span>
              <Plus className="toggle" />
            </button>
            <div className="collapse">
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* Contact form – opens the email client with a prefilled message */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone") || "-"}\n\n${d.get("message")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      "Enquiry via the website"
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        <span>
          Name<i>*</i>
        </span>
        <input name="name" required placeholder="John Smith" autoComplete="name" />
      </label>
      <label>
        <span>
          Email<i>*</i>
        </span>
        <input name="email" type="email" required placeholder="john@example.com" autoComplete="email" />
      </label>
      <label>
        <span>Phone number</span>
        <input name="phone" type="tel" placeholder="0170 1234567" autoComplete="tel" />
      </label>
      <label>
        <span>
          Message<i>*</i>
        </span>
        <textarea name="message" required rows={6} placeholder="Hello, I am interested in …" />
      </label>
      <button type="submit" className="submit">
        {sent ? "Thank you!" : "Send message"}
      </button>
    </form>
  );
}

export function CtaButton({ href, label, variant = "dark" }: { href: string; label: string; variant?: "dark" | "light" }) {
  return (
    <a href={href} className={`cta cta-${variant}`}>
      <span>{label}</span>
      <span className="cta-circle">
        <ArrowUpRight />
      </span>
    </a>
  );
}
