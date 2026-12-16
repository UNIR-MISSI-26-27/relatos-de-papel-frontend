import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Code2,
  FlaskConical,
  Library,
  PenTool,
  ScrollText,
} from "lucide-react";
import { Badge } from "../components/common/index.js";
import { useAuth } from "../hooks/useAuth.js";
import "../styles/landing.css";

const LITERARY_CATEGORIES = [
  {
    name: "Ficción",
    description: "Novela contemporánea y narrativa",
    icon: BookOpen,
  },
  {
    name: "Tecnología",
    description: "Ingeniería y desarrollo",
    icon: Code2,
  },
  {
    name: "Diseño UX/UI",
    description: "Producto e interfaces",
    icon: PenTool,
  },
  {
    name: "Ensayo",
    description: "Pensamiento e historia",
    icon: ScrollText,
  },
  {
    name: "Divulgación",
    description: "Ciencia y cultura general",
    icon: FlaskConical,
  },
  {
    name: "Relatos",
    description: "Antologías y cuentos",
    icon: Library,
  },
];

const STORE_HIGHLIGHTS = [
  {
    badge: "Formato físico",
    badgeVariant: "neutral",
    title: "Ediciones impresas en 24-48h",
    description:
      "Envío nacional con seguimiento y embalaje protector para cada ejemplar de tu biblioteca.",
  },
  {
    badge: "Formato digital",
    badgeVariant: "accent",
    title: "Lectura inmediata en EPUB y PDF",
    description:
      "Acceso directo a tus títulos digitales sin gastos de envío ni esperas de entrega.",
  },
  {
    badge: "Compra clara",
    badgeVariant: "success",
    title: "Catálogo abierto y acceso protegido",
    description:
      "Explora libremente y prepara tu carrito sin registrarte; inicia sesión solo al finalizar el pedido.",
  },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="stack-section">
      <section className="landing-hero" aria-labelledby="landing-hero-title">
        <div className="landing-hero__copy">
          <Badge variant="neutral">Libros físicos y digitales</Badge>
          <h1 id="landing-hero-title" className="text-display">
            Tu librería online para ediciones impresas y lectura digital
            inmediata
          </h1>
          <p className="text-body-lg text-muted landing-hero__subtitle">
            Explora nuestro catálogo por género, consulta la disponibilidad de
            cada título y recibe tus ejemplares físicos o accede a tus libros
            digitales sin fricciones.
          </p>
          <div className="landing-hero__actions">
            <Link to="/books" className="button button--primary button--lg">
              <span>Explorar catálogo</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            {isAuthenticated ? (
              <Link
                to="/profile"
                className="button button--secondary button--lg"
              >
                Ir a mi perfil
              </Link>
            ) : (
              <Link to="/login" className="button button--secondary button--lg">
                Iniciar sesión
              </Link>
            )}
          </div>
        </div>

        <aside
          className="landing-metrics"
          aria-label="Resumen del servicio de librería"
        >
          <div className="landing-metric">
            <span className="landing-metric__value">1.240+</span>
            <span className="text-body-md text-muted">Títulos en catálogo</span>
          </div>
          <div className="landing-metric">
            <span className="landing-metric__value">24-48h</span>
            <span className="text-body-md text-muted">
              Envío físico nacional
            </span>
          </div>
          <div className="landing-metric">
            <span className="landing-metric__value">EPUB/PDF</span>
            <span className="text-body-md text-muted">
              Acceso digital directo
            </span>
          </div>
          <div className="landing-metric">
            <span className="landing-metric__value landing-metric__value--accent">
              PAPEL10
            </span>
            <span className="text-body-md text-muted">10% dto. bienvenida</span>
          </div>
        </aside>
      </section>

      <section className="stack-md" aria-labelledby="landing-categories-title">
        <div className="section-header">
          <h2 id="landing-categories-title" className="text-headline-md">
            Categorías literarias
          </h2>
          <Link to="/books" className="link">
            Ver catálogo completo
          </Link>
        </div>

        <div className="landing-categories-grid">
          {LITERARY_CATEGORIES.map(({ name, description, icon: Icon }) => (
            <Link
              key={name}
              to="/books"
              className="card card--interactive landing-category-card"
            >
              <Icon
                size={22}
                className="landing-category-card__icon"
                aria-hidden="true"
              />
              <h3 className="text-title-md">{name}</h3>
              <p className="text-body-md text-muted">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="stack-md" aria-labelledby="landing-formats-title">
        <div className="section-header">
          <h2 id="landing-formats-title" className="text-headline-md">
            Cómo funciona Relatos de Papel
          </h2>
        </div>

        <div className="landing-features-grid">
          {STORE_HIGHLIGHTS.map(
            ({ badge, badgeVariant, title, description }) => (
              <article key={title} className="card landing-feature-card">
                <div>
                  <Badge variant={badgeVariant}>{badge}</Badge>
                </div>
                <h3 className="text-title-lg">{title}</h3>
                <p className="text-body-md text-muted">{description}</p>
              </article>
            ),
          )}
        </div>
      </section>

      <section
        className="landing-cta-banner"
        aria-labelledby="landing-cta-title"
      >
        <div className="stack-xs">
          <h2 id="landing-cta-title" className="text-title-lg">
            ¿Listo para encontrar tu próxima lectura?
          </h2>
          <p className="text-body-md text-muted">
            Accede directamente al catálogo completo y consulta cada ficha en
            detalle.
          </p>
        </div>
        <Link to="/books" className="button button--primary">
          <span>Ir al catálogo</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
