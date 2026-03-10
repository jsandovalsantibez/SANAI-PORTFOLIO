import type { CSSProperties, FormEvent } from "react";
import { useEffect } from "react";

type Channel = {
  label: string;
  value: string;
  href: string;
};

const channels: Channel[] = [
  {
    label: "Correo directo",
    value: "contacto@sanai.dev",
    href: "mailto:contacto@sanai.dev",
  },
  {
    label: "Telefono",
    value: "+56 9 9876 5432",
    href: "tel:+56998765432",
  },
  {
    label: "WhatsApp",
    value: "Chat inmediato",
    href: "https://wa.me/56998765432",
  },
  {
    label: "Ciudad base",
    value: "Santiago, Chile",
    href: "#contacto",
  },
];

const pills = ["Brand Systems", "Motion UI", "Launch Ops", "Premium Support"];

const particles = Array.from({ length: 20 }, (_, index) => ({
  top: `${6 + ((index * 17) % 84)}%`,
  left: `${4 + ((index * 23) % 92)}%`,
  size: 28 + (index % 6) * 16,
  delay: `${(index % 8) * 0.55}s`,
  duration: `${10 + (index % 5) * 3}s`,
}));

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      {
        rootMargin: "-10% 0px",
        threshold: 0.2,
      },
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = (formData.get("subject")?.toString() || "Nuevo proyecto Sanai").trim();
    const body = [
      `Nombre: ${formData.get("name")?.toString() || ""}`,
      `Correo: ${formData.get("email")?.toString() || ""}`,
      `Tipo de proyecto: ${formData.get("scope")?.toString() || ""}`,
      "",
      `${formData.get("message")?.toString() || ""}`,
    ].join("\n");

    window.location.href = `mailto:contacto@sanai.dev?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="app-shell">
      <div className="ambient-layer" aria-hidden>
        {particles.map((particle, index) => (
          <span
            key={`particle-${index}`}
            className="particle"
            style={
              {
                top: particle.top,
                left: particle.left,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: particle.delay,
                animationDuration: particle.duration,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <aside className="side-rail reveal">
        <div>
          <p className="brand-mark">S</p>
          <p className="brand-name">Sanai Portafolio</p>
        </div>

        <nav className="rail-nav">
          <a href="#inicio">Inicio</a>
          <a href="#flujo">Flujo</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a className="rail-cta" href="#contacto">
          Agenda una reunion
        </a>
      </aside>

      <main className="waterfall">
        <section id="inicio" className="panel hero reveal">
          <div className="hero-copy-wrap">
            <p className="eyebrow">Contacto premium continuo</p>
            <h1>
              Diseño que cae <span>en cascada</span> y cierra con conversion.
            </h1>
            <p className="hero-copy">
              Una sola vista, cero ruido, y una experiencia fluida inspirada en la referencia.
              Aqui todo conduce al mismo objetivo: iniciar una conversacion de alto nivel.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="mailto:contacto@sanai.dev">
                Escribir ahora
              </a>
              <a className="btn btn-ghost" href="#contacto">
                Ver contacto
              </a>
            </div>

            <div className="pill-row" id="flujo">
              {pills.map((pill) => (
                <span key={pill} className="pill">
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="portrait-frame" aria-label="Retrato principal de portafolio" role="img">
            <div className="portrait-core" />
          </div>
        </section>

        <section id="contacto" className="cascade-grid">
          <article className="cascade-card reveal">
            <p className="card-label">Direccion de proyecto</p>
            <h2>Cuanto mas claro el brief, mas potente el resultado.</h2>
            <p>
              Comparte objetivo, plazo y publico. En una sola llamada se define roadmap,
              entregables y ejecucion.
            </p>
            <ul className="metric-list">
              <li>
                <strong>24h</strong>
                <span>Respuesta inicial</span>
              </li>
              <li>
                <strong>7 dias</strong>
                <span>Primer sprint visual</span>
              </li>
              <li>
                <strong>1 linea</strong>
                <span>Comunicacion directa</span>
              </li>
            </ul>
          </article>

          <article className="cascade-card reveal channels-card">
            <p className="card-label">Canales</p>
            <h2>Abierto para colaboraciones selectas.</h2>
            <ul className="channels-list">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <span>{channel.label}</span>
                  <a href={channel.href}>{channel.value}</a>
                </li>
              ))}
            </ul>
          </article>

          <article className="cascade-card reveal form-card">
            <p className="card-label">Formulario rapido</p>
            <h2>Brief express</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Nombre
                <input name="name" type="text" placeholder="Tu nombre" required />
              </label>

              <label>
                Correo
                <input name="email" type="email" placeholder="mail@empresa.com" required />
              </label>

              <label>
                Asunto
                <input name="subject" type="text" placeholder="Necesito una landing premium" required />
              </label>

              <label>
                Tipo de proyecto
                <select name="scope" defaultValue="Brand site">
                  <option>Brand site</option>
                  <option>Ecommerce visual</option>
                  <option>UI system</option>
                  <option>Campana digital</option>
                </select>
              </label>

              <label>
                Mensaje
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Objetivo, fecha limite y referencias..."
                  required
                />
              </label>

              <button type="submit" className="btn btn-primary full">
                Enviar por correo
              </button>
            </form>
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;
