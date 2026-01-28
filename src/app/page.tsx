"use client";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const headerRef = useRef<HTMLElement | null>(null);
  const heroTitleRef = useRef<HTMLHeadingElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const heroVisualRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const header = headerRef.current;
    let lastScrollTop = 0;
    const onScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      if (!header) return;
      if (scrollTop > 100) {
        header.style.background = "rgba(255, 255, 255, 0.98)";
        header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
      } else {
        header.style.background = "rgba(255, 255, 255, 0.95)";
        header.style.boxShadow = "none";
      }
      if (scrollTop > lastScrollTop && scrollTop > 200) {
        header.style.transform = "translateY(-100%)";
      } else {
        header.style.transform = "translateY(0)";
      }
      lastScrollTop = scrollTop;

      const hero = document.querySelector<HTMLElement>(".hero");
      const heroContent = heroContentRef.current;
      const heroVisual = heroVisualRef.current;
      if (hero && scrollTop < hero.offsetHeight && heroContent && heroVisual) {
        const rate = scrollTop * -0.5;
        heroContent.style.transform = `translateY(${rate}px)`;
        heroVisual.style.transform = `translateY(${rate * 0.8}px)`;
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const heroTitle = heroTitleRef.current;
    if (!heroTitle) return;
    const text = "Bem-vindo ao ";
    const highlightText = "RiCoDe";
    heroTitle.innerHTML = "";
    let i = 0;
    const typeWriter = () => {
      if (!heroTitle) return;
      if (i < text.length) {
        heroTitle.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        heroTitle.innerHTML += `<span class="highlight">${highlightText}</span>`;
      }
    };
    const timer = setTimeout(typeWriter, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }
      });
    }, observerOptions);
    const animatedElements = document.querySelectorAll(
      ".project-card, .section-title, .about-content, .contact-content"
    );
    animatedElements.forEach((el) => {
      const h = el as HTMLElement;
      h.style.opacity = "0";
      h.style.transform = "translateY(30px)";
      h.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });
    const cards = document.querySelectorAll<HTMLElement>(".project-card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, index * 100);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      const onLoad = () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then((registration) => {
            console.log("SW registered: ", registration);
          })
          .catch((err) => {
            console.log("SW registration failed: ", err);
          });
      };
      window.addEventListener("load", onLoad);
      return () => window.removeEventListener("load", onLoad);
    }
  }, []);

  useEffect(() => {
    const grid = document.querySelector(".projects-grid");
    const onClick = (e: Event) => {
      const target = e.target as HTMLElement;
      const card = target.closest(".project-card[data-link]") as HTMLElement | null;
      if (card) {
        const url = card.getAttribute("data-link");
        if (url) window.open(url, "_blank");
      }
    };
    grid?.addEventListener("click", onClick);
    return () => grid?.removeEventListener("click", onClick);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute("href");
    if (!href) return;
    const target = document.querySelector(href) as HTMLElement | null;
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.offsetTop;
      const offsetPosition = elementPosition - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  const projectVisible = (category: string) => {
    return filter === "all" || filter === category;
  };

  const ProjectLink: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement>> = ({
    children,
    ...props
  }) => {
    const [transform, setTransform] = useState("translateY(0) scale(1)");
    return (
      <a
        {...props}
        className={`project-link ${props.className ?? ""}`}
        style={{ transform }}
        onMouseEnter={() => setTransform("translateY(-2px) scale(1.05)")}
        onMouseLeave={() => setTransform("translateY(0) scale(1)")}
      >
        {children}
      </a>
    );
  };

  return (
    <>
      <header className="header" ref={headerRef}>
        <nav className="navbar">
          <div className="nav-brand">
            <h1>RiCoDe</h1>
          </div>
          <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
            <li>
              <a href="#home" className="nav-link" onClick={handleNavClick}>
                Início
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="nav-link"
                onClick={handleNavClick}
              >
                Projetos
              </a>
            </li>
            <li>
              <a href="#about" className="nav-link" onClick={handleNavClick}>
                Sobre
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link" onClick={handleNavClick}>
                Contato
              </a>
            </li>
          </ul>
          <div className="hamburger" onClick={() => setMenuOpen((v) => !v)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content" ref={heroContentRef}>
            <h1 className="hero-title" ref={heroTitleRef}>
              Bem-vindo ao <span className="highlight">RiCoDe</span>
            </h1>
            <p className="hero-subtitle">
              Explore meus projetos e descobra soluções inovadoras em
              desenvolvimento
            </p>
            <a href="#projects" className="cta-button" onClick={handleNavClick}>
              Ver Projetos
            </a>
          </div>
          <div className="hero-visual" ref={heroVisualRef}>
            <div className="code-animation">
              <div className="code-line"></div>
              <div className="code-line"></div>
              <div className="code-line"></div>
            </div>
          </div>
        </section>

        <section id="projects" className="projects">
          <div className="container">
            <h2 className="section-title">Meus Projetos</h2>
            <div className="projects-grid">
              {projectVisible("web") && (
                <div
                  className="project-card"
                  data-category="web"
                  data-project="financeiro"
                  data-link="https://main.d1i576jvxnbi4x.amplifyapp.com/login"
                >
                  <div className="project-image">
                    <i className="fas fa-wallet"></i>
                  </div>
                  <div className="project-content">
                    <h3>Financeiro</h3>
                    <p>Aplicação de gestão financeira com autenticação AWS Amplify.</p>
                    <div className="project-tags">
                      <span className="tag">Web</span>
                      <span className="tag">AWS</span>
                      <span className="tag">Amplify</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="filter-buttons">
              {[
                { label: "Todos", value: "all" },
                { label: "Web", value: "web" },
                { label: "Mobile", value: "mobile" },
                { label: "API", value: "api" },
                { label: "Games", value: "game" },
                { label: "IA", value: "ai" },
              ].map((btn) => (
                <button
                  key={btn.value}
                  className={`filter-btn ${filter === btn.value ? "active" : ""}`}
                  data-filter={btn.value}
                  onClick={() => setFilter(btn.value)}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container">
            <h2 className="section-title">Sobre RiCoDe</h2>
            <div className="about-content">
              <div className="about-text">
                <p>
                  RiCoDe é meu portfólio pessoal onde compartilho projetos
                  inovadores e soluções criativas em desenvolvimento de software.
                  Cada projeto representa uma jornada de aprendizado e crescimento
                  técnico.
                </p>
                <p>
                  Especializo-me em desenvolvimento full-stack, criando
                  aplicações web modernas, APIs robustas e experiências de
                  usuário excepcionais.
                </p>
              </div>
              <div className="skills">
                <h3>Tecnologias</h3>
                <div className="skills-grid">
                  {["JavaScript", "React", "Node.js", "Python", "Vue.js", "MongoDB"].map(
                    (skill) => (
                      <div className="skill-item" key={skill}>
                        {skill}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <h2 className="section-title">Entre em Contato</h2>
            <div className="contact-content">
              <div className="contact-info">
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>emanuelinaciopereira2@gmail.com</span>
                </div>
                <div className="contact-item">
                  <i className="fab fa-github"></i>
                  <a href="https://github.com/emanuelinacio2" target="_blank">
                    GitHub
                  </a>
                </div>
                <div className="contact-item">
                  <i className="fab fa-instagram"></i>
                  <a href="https://instagram.com/emanuelinacio2" target="_blank">
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 RiCoDe. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}

