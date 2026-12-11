import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";

function loadData<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return fallback;
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed as T : fallback;
  } catch {
    return fallback;
  }
}

function saveData(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

type View = "dashboard" | "consultores" | "disenos" | "incidencias" | "reportes";
type Status = "Pendiente" | "En revisión" | "Atendida";
type IconName =
  | "home"
  | "users"
  | "layers"
  | "alert"
  | "chart"
  | "logout"
  | "menu"
  | "calendar"
  | "refresh"
  | "plus"
  | "search"
  | "filter"
  | "more"
  | "eye"
  | "edit"
  | "arrow"
  | "check"
  | "clock"
  | "close"
  | "chevron"
  | "download"
  | "mail"
  | "briefcase"
  | "shield"
  | "lock"
  | "user";

type Consultant = {
  id: number;
  code: string;
  name: string;
  email: string;
  reference: string;
};

type Design = {
  id: number;
  code: string;
  name: string;
  consultantId: number;
  reference: string;
};

type Incident = {
  id: number;
  code: string;
  consultantId: number;
  designId: number;
  description: string;
  date: string;
  status: Status;
};

const demoCredentials = {
  email: "administrador@certus.edu.pe",
  password: "certus2025",
};

const consultantsSeed: Consultant[] = [
  {
    id: 1,
    code: "CON-001",
    name: "Andrea Salazar",
    email: "asalazar@consultor.pe",
    reference: "DNI: **** 4821 · Especialista e-learning",
  },
  {
    id: 2,
    code: "CON-002",
    name: "Diego Mendoza",
    email: "dmendoza@consultor.pe",
    reference: "DNI: **** 1395 · Diseño instruccional",
  },
  {
    id: 3,
    code: "CON-003",
    name: "Lucía Torres",
    email: "ltorres@consultor.pe",
    reference: "DNI: **** 7640 · Diseño multimedia",
  },
  {
    id: 4,
    code: "CON-004",
    name: "Carlos Vega",
    email: "cvega@consultor.pe",
    reference: "DNI: **** 2268 · Especialista pedagógico",
  },
  {
    id: 5,
    code: "CON-005",
    name: "Mariana Ríos",
    email: "mrios@consultor.pe",
    reference: "DNI: **** 9017 · Diseño instruccional",
  },
];

const designsSeed: Design[] = [
  {
    id: 1,
    code: "DIS-2025-041",
    name: "Experiencia del Cliente",
    consultantId: 1,
    reference: "Programa: Gestión Comercial · Unidad 2",
  },
  {
    id: 2,
    code: "DIS-2025-038",
    name: "Fundamentos de Marketing",
    consultantId: 2,
    reference: "Programa: Administración · Unidad 4",
  },
  {
    id: 3,
    code: "DIS-2025-035",
    name: "Gestión de Operaciones",
    consultantId: 1,
    reference: "Programa: Logística · Unidad 1",
  },
  {
    id: 4,
    code: "DIS-2025-029",
    name: "Comunicación Efectiva",
    consultantId: 3,
    reference: "Programa: Habilidades Profesionales · Unidad 3",
  },
  {
    id: 5,
    code: "DIS-2025-026",
    name: "Herramientas Digitales",
    consultantId: 4,
    reference: "Programa: Competencias Digitales · Unidad 2",
  },
  {
    id: 6,
    code: "DIS-2025-022",
    name: "Costos y Presupuestos",
    consultantId: 5,
    reference: "Programa: Contabilidad · Unidad 4",
  },
  {
    id: 7,
    code: "DIS-2025-019",
    name: "Seguridad y Salud Laboral",
    consultantId: 2,
    reference: "Programa: Gestión Humana · Unidad 1",
  },
];

const incidentsSeed: Incident[] = [
  {
    id: 1,
    code: "INC-0087",
    consultantId: 1,
    designId: 1,
    description: "Las instrucciones de la actividad no coinciden con la rúbrica de evaluación.",
    date: "2025-06-18",
    status: "Pendiente",
  },
  {
    id: 2,
    code: "INC-0086",
    consultantId: 2,
    designId: 2,
    description: "Enlaces de recursos complementarios sin acceso habilitado.",
    date: "2025-06-17",
    status: "En revisión",
  },
  {
    id: 3,
    code: "INC-0085",
    consultantId: 3,
    designId: 4,
    description: "Error de redacción en la introducción de la unidad 3.",
    date: "2025-06-16",
    status: "Atendida",
  },
  {
    id: 4,
    code: "INC-0084",
    consultantId: 1,
    designId: 3,
    description: "Falta incorporar retroalimentación en dos preguntas del cuestionario.",
    date: "2025-06-14",
    status: "Pendiente",
  },
  {
    id: 5,
    code: "INC-0083",
    consultantId: 4,
    designId: 5,
    description: "La imagen principal no cumple con la resolución solicitada.",
    date: "2025-06-13",
    status: "Atendida",
  },
  {
    id: 6,
    code: "INC-0082",
    consultantId: 2,
    designId: 7,
    description: "Diferencias entre el guion instruccional y el contenido publicado.",
    date: "2025-06-12",
    status: "En revisión",
  },
  {
    id: 7,
    code: "INC-0081",
    consultantId: 5,
    designId: 6,
    description: "Referencias bibliográficas incompletas en la sesión final.",
    date: "2025-06-10",
    status: "Atendida",
  },
  {
    id: 8,
    code: "INC-0080",
    consultantId: 1,
    designId: 1,
    description: "Criterios de evaluación sin ponderación definida.",
    date: "2025-06-09",
    status: "En revisión",
  },
  {
    id: 9,
    code: "INC-0079",
    consultantId: 3,
    designId: 4,
    description: "Video introductorio excede la duración establecida.",
    date: "2025-06-07",
    status: "Atendida",
  },
  {
    id: 10,
    code: "INC-0078",
    consultantId: 2,
    designId: 2,
    description: "Actividad práctica sin plantilla descargable.",
    date: "2025-06-05",
    status: "Pendiente",
  },
  {
    id: 11,
    code: "INC-0077",
    consultantId: 4,
    designId: 5,
    description: "Íconos inconsistentes con la guía gráfica institucional.",
    date: "2025-06-03",
    status: "Atendida",
  },
  {
    id: 12,
    code: "INC-0076",
    consultantId: 1,
    designId: 3,
    description: "Objetivo de aprendizaje no alineado al contenido.",
    date: "2025-06-02",
    status: "Atendida",
  },
];

const iconPaths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v10h13V10M9 20v-6h6v6" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  alert: (
    <>
      <path d="M10.3 3.4 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.4a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 16 4-5 4 3 5-7" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5M15 12H3" />
      <path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 1 0-2.3 5.7" />
      <path d="M20 4v7h-7" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  filter: <path d="M4 5h16l-6 7v5l-4 2v-7L4 5Z" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z" />
    </>
  ),
  arrow: <path d="m9 18 6-6-6-6" />,
  check: <path d="m5 12 4 4L19 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  chevron: <path d="m8 10 4 4 4-4" />,
  download: (
    <>
      <path d="M12 3v12M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V4h6v3M3 12h18M10 12v2h4v-2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
};

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return <div className={`avatar avatar-${size}`}>{initials}</div>;
}

function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`status status-${status === "Pendiente" ? "pending" : status === "Atendida" ? "done" : "review"}`}
    >
      <span />
      {status}
    </span>
  );
}

function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: IconName;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button className={`btn btn-${variant}`} type={type} onClick={onClick} disabled={disabled}>
      {icon && <Icon name={icon} size={17} />}
      {children}
    </button>
  );
}

function PageTitle({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="page-title">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}

function Modal({
  title,
  subtitle,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? "modal-wide" : ""}`} role="dialog" aria-modal="true">
        <div className="modal-head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar">
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EmptyRow({
  columns,
  text = "No se encontraron resultados con los filtros seleccionados.",
}: {
  columns: number;
  text?: string;
}) {
  return (
    <tr>
      <td colSpan={columns}>
        <div className="empty-state">
          <Icon name="search" />
          <span>{text}</span>
        </div>
      </td>
    </tr>
  );
}

function Login({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("administrador@certus.edu.pe");
  const [password, setPassword] = useState("certus2025");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Ingresa tus credenciales para continuar.");
      return;
    }

    if (
      email.trim().toLowerCase() !== demoCredentials.email ||
      password !== demoCredentials.password
    ) {
      setError("El correo o la contraseña son incorrectos.");
      return;
    }

    setError("");
    onLogin();
  };

  return (
    <main className="login-page">
      <div className="login-decor login-decor-one" />
      <div className="login-decor login-decor-two" />
      <section className="login-brand">
        <div className="brand-lockup">
          <div className="certus-mark">
            <span>C</span>
          </div>
          <strong>CERTUS</strong>
        </div>
        <div className="login-copy">
          <span className="eyebrow">Área de Contenidos</span>
          <h1>Control y calidad en cada entregable.</h1>
          <p>
            Centraliza el seguimiento de incidencias y facilita la mejora continua de tus proyectos
            educativos.
          </p>
        </div>
        <div className="login-feature">
          <div className="feature-icon">
            <Icon name="shield" />
          </div>
          <div>
            <strong>Gestión confiable</strong>
            <span>Información organizada y seguimiento oportuno.</span>
          </div>
        </div>
      </section>
      <section className="login-panel">
        <form className="login-card" onSubmit={submit}>
          <div className="mobile-brand">
            <div className="certus-mark">
              <span>C</span>
            </div>
            <strong>CERTUS</strong>
          </div>
          <div className="login-heading">
            <span className="login-kicker">Bienvenido</span>
            <h2>Control de Incidencias</h2>
            <p>Plataforma de seguimiento de consultores externos</p>
          </div>
          {error && (
            <div className="error-message">
              <Icon name="alert" size={17} />
              {error}
            </div>
          )}
          <label className="field">
            <span>Correo institucional</span>
            <div className="input-wrap">
              <Icon name="mail" size={18} />
              <input
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                type="email"
                placeholder="nombre@certus.edu.pe"
              />
            </div>
          </label>
          <label className="field">
            <span>Contraseña</span>
            <div className="input-wrap">
              <Icon name="lock" size={18} />
              <input
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                type={showPassword ? "text" : "password"}
                placeholder="Ingresa tu contraseña"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Mostrar contraseña"
              >
                <Icon name="eye" size={18} />
              </button>
            </div>
          </label>
          <div className="login-options">
            <label className="check-label">
              <input type="checkbox" defaultChecked />
              <span>Recordar sesión</span>
            </label>
            <button type="button">¿Olvidaste tu contraseña?</button>
          </div>
          <button className="login-submit" type="submit">
            Iniciar sesión <Icon name="arrow" size={18} />
          </button>
          <div className="demo-hint">
            <span>Acceso de demostración</span>
            <p>Las credenciales ya se encuentran completadas.</p>
          </div>
          <small>© 2025 CERTUS · Uso interno del Área de Contenidos</small>
        </form>
      </section>
    </main>
  );
}

function Sidebar({
  view,
  setView,
  open,
  close,
  logout,
}: {
  view: View;
  setView: (view: View) => void;
  open: boolean;
  close: () => void;
  logout: () => void;
}) {
  const items: { id: View; label: string; icon: IconName }[] = [
    { id: "dashboard", label: "Inicio", icon: "home" },
    { id: "consultores", label: "Consultores", icon: "users" },
    { id: "disenos", label: "Diseños", icon: "layers" },
    { id: "incidencias", label: "Incidencias", icon: "alert" },
    { id: "reportes", label: "Reportes", icon: "chart" },
  ];
  const navigate = (target: View) => {
    setView(target);
    close();
  };
  return (
    <>
      {open && <button className="sidebar-overlay" onClick={close} aria-label="Cerrar menú" />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="certus-mark small">
            <span>C</span>
          </div>
          <div>
            <strong>CERTUS</strong>
            <span>Control de incidencias</span>
          </div>
          <button className="sidebar-close" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <nav>
          <span className="nav-label">MENÚ PRINCIPAL</span>
          {items.map((item) => (
            <button
              key={item.id}
              className={view === item.id ? "active" : ""}
              onClick={() => navigate(item.id)}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {view === item.id && <i />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card">
            <Icon name="shield" size={19} />
            <div>
              <strong>Área de Contenidos</strong>
              <span>Entorno institucional</span>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>
            <Icon name="logout" size={19} />
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
}

function Topbar({ openMenu }: { openMenu: () => void }) {
  return (
    <header className="topbar">
      <button className="menu-toggle" onClick={openMenu} aria-label="Abrir menú">
        <Icon name="menu" />
      </button>
      <div className="topbar-name">
        <strong>Control de Incidencias CERTUS</strong>
        <span>Gestión de calidad de entregables</span>
      </div>
      <div className="topbar-right">
        <div className="date-chip">
          <Icon name="calendar" size={17} />
          <span>Miércoles, 18 de junio</span>
        </div>
        <div className="user-profile">
          <Avatar name="Sofía Ramírez" />
          <div>
            <strong>Sofía Ramírez</strong>
            <span>Administradora</span>
          </div>
          <Icon name="chevron" size={16} />
        </div>
      </div>
    </header>
  );
}

function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((item) => item.value), 1);
  return (
    <div className="bar-chart">
      <div className="chart-y">
        <span>{max}</span>
        <span>{Math.ceil(max / 2)}</span>
        <span>0</span>
      </div>
      <div className="bar-grid">
        <i />
        <i />
        <i />
        {data.map((item) => (
          <div className="bar-item" key={item.label}>
            <div className="bar-value">{item.value}</div>
            <div className="bar" style={{ height: `${(item.value / max) * 85}%` }} />
            <span>{item.label.split(" ")[0]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DonutChart({ incidents, compact = false }: { incidents: Incident[]; compact?: boolean }) {
  const total = incidents.length || 1;
  const pending = incidents.filter((i) => i.status === "Pendiente").length;
  const review = incidents.filter((i) => i.status === "En revisión").length;
  const done = incidents.filter((i) => i.status === "Atendida").length;
  const p1 = (pending / total) * 100;
  const p2 = (review / total) * 100;
  const gradient = `conic-gradient(#e8a92e 0 ${p1}%, #245a91 ${p1}% ${p1 + p2}%, #269b68 ${p1 + p2}% 100%)`;
  return (
    <div className={`donut-layout ${compact ? "compact" : ""}`}>
      <div className="donut" style={{ background: gradient }}>
        <div>
          <strong>{incidents.length}</strong>
          <span>Total</span>
        </div>
      </div>
      <div className="donut-legend">
        <div>
          <span className="legend-dot yellow" />
          <span>Pendientes</span>
          <strong>{pending}</strong>
        </div>
        <div>
          <span className="legend-dot blue" />
          <span>En revisión</span>
          <strong>{review}</strong>
        </div>
        <div>
          <span className="legend-dot green" />
          <span>Atendidas</span>
          <strong>{done}</strong>
        </div>
      </div>
    </div>
  );
}

function LineChart() {
  return (
    <div className="line-chart">
      <div className="line-y">
        <span>12</span>
        <span>8</span>
        <span>4</span>
        <span>0</span>
      </div>
      <div className="line-area">
        <svg viewBox="0 0 600 180" preserveAspectRatio="none">
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#245a91" stopOpacity=".22" />
              <stop offset="100%" stopColor="#245a91" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="area-path"
            d="M0 135 L100 94 L200 112 L300 52 L400 78 L500 30 L600 62 L600 180 L0 180Z"
          />
          <path className="line-path" d="M0 135 L100 94 L200 112 L300 52 L400 78 L500 30 L600 62" />
          {[
            [0, 135],
            [100, 94],
            [200, 112],
            [300, 52],
            [400, 78],
            [500, 30],
            [600, 62],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="5" />
          ))}
        </svg>
        <div className="line-x">
          {["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul"].map((month) => (
            <span key={month}>{month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Dashboard({
  consultants,
  designs,
  incidents,
  openIncident,
  navigate,
  notify,
}: {
  consultants: Consultant[];
  designs: Design[];
  incidents: Incident[];
  openIncident: (incident: Incident) => void;
  navigate: (view: View) => void;
  notify: (message: string) => void;
}) {
  const byConsultant = consultants
    .map((c) => ({ label: c.name, value: incidents.filter((i) => i.consultantId === c.id).length }))
    .sort((a, b) => b.value - a.value);
  const pending = incidents.filter((i) => i.status !== "Atendida").length;
  const done = incidents.filter((i) => i.status === "Atendida").length;
  const latest = [...incidents].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const findConsultant = (id: number) => consultants.find((c) => c.id === id);
  const findDesign = (id: number) => designs.find((d) => d.id === id);
  return (
    <>
      <PageTitle
        title="Tablero de control"
        description="Resumen general de incidencias y seguimiento de consultores."
        actions={
          <>
            <label className="period-select">
              <Icon name="calendar" size={17} />
              <select defaultValue="30">
                <option value="30">Últimos 30 días</option>
                <option value="90">Últimos 3 meses</option>
                <option value="365">Este año</option>
              </select>
              <Icon name="chevron" size={15} />
            </label>
            <Button
              variant="secondary"
              icon="refresh"
              onClick={() => notify("La información se actualizó correctamente.")}
            >
              Actualizar
            </Button>
          </>
        }
      />
      <div className="kpi-grid">
        {[
          {
            label: "Total de incidencias",
            value: incidents.length,
            note: "+8% vs. periodo anterior",
            icon: "alert" as IconName,
            color: "blue",
          },
          {
            label: "Pendientes de revisión",
            value: pending,
            note: "Requieren seguimiento",
            icon: "clock" as IconName,
            color: "yellow",
          },
          {
            label: "Incidencias atendidas",
            value: done,
            note: `${Math.round((done / Math.max(incidents.length, 1)) * 100)}% de resolución`,
            icon: "check" as IconName,
            color: "green",
          },
          {
            label: "Consultores externos",
            value: consultants.length,
            note: `${consultants.length} consultores activos`,
            icon: "users" as IconName,
            color: "navy",
          },
        ].map((kpi) => (
          <article className={`kpi-card kpi-${kpi.color}`} key={kpi.label}>
            <div className="kpi-icon">
              <Icon name={kpi.icon} size={23} />
            </div>
            <div>
              <span>{kpi.label}</span>
              <strong>{kpi.value}</strong>
              <small>{kpi.note}</small>
            </div>
          </article>
        ))}
      </div>
      <div className="dashboard-grid">
        <article className="panel chart-panel chart-large">
          <div className="panel-head">
            <div>
              <h3>Incidencias por consultor</h3>
              <p>Comparativo de incidencias registradas</p>
            </div>
            <button className="icon-btn">
              <Icon name="more" />
            </button>
          </div>
          <BarChart data={byConsultant} />
        </article>
        <article className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h3>Distribución por estado</h3>
              <p>Estado actual de incidencias</p>
            </div>
            <button className="icon-btn">
              <Icon name="more" />
            </button>
          </div>
          <DonutChart incidents={incidents} />
        </article>
        <article className="panel chart-panel chart-line">
          <div className="panel-head">
            <div>
              <h3>Evolución de incidencias</h3>
              <p>Incidencias registradas durante el año</p>
            </div>
            <span className="trend-up">+12.4%</span>
          </div>
          <LineChart />
        </article>
        <article className="panel follow-panel">
          <div className="panel-head">
            <div>
              <h3>Requieren mayor seguimiento</h3>
              <p>Consultores con más incidencias</p>
            </div>
          </div>
          <div className="follow-list">
            {byConsultant.slice(0, 4).map((item, index) => {
              const consultant = consultants.find((c) => c.name === item.label)!;
              return (
                <button key={item.label} onClick={() => navigate("consultores")}>
                  <span className="rank">{index + 1}</span>
                  <Avatar name={item.label} size="sm" />
                  <span className="follow-name">
                    <strong>{item.label}</strong>
                    <small>
                      {designs.filter((d) => d.consultantId === consultant.id).length} diseños
                      asociados
                    </small>
                  </span>
                  <span className="incident-count">{item.value} incid.</span>
                  <Icon name="arrow" size={16} />
                </button>
              );
            })}
          </div>
        </article>
      </div>
      <article className="panel table-panel">
        <div className="panel-head">
          <div>
            <h3>Últimas incidencias registradas</h3>
            <p>Actividad reciente en los entregables</p>
          </div>
          <button className="text-link" onClick={() => navigate("incidencias")}>
            Ver todas <Icon name="arrow" size={15} />
          </button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Consultor</th>
                <th>Diseño</th>
                <th>Descripción de la incidencia</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {latest.map((incident) => (
                <tr key={incident.id}>
                  <td>
                    <strong className="code">{incident.code}</strong>
                  </td>
                  <td>
                    <div className="person-cell">
                      <Avatar name={findConsultant(incident.consultantId)?.name || ""} size="sm" />
                      <span>{findConsultant(incident.consultantId)?.name}</span>
                    </div>
                  </td>
                  <td>{findDesign(incident.designId)?.name}</td>
                  <td>
                    <span className="truncate">{incident.description}</span>
                  </td>
                  <td>{formatDate(incident.date)}</td>
                  <td>
                    <StatusBadge status={incident.status} />
                  </td>
                  <td>
                    <button className="table-action" onClick={() => openIncident(incident)}>
                      <Icon name="eye" size={17} />
                      Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </>
  );
}

function ConsultantsPage({
  consultants,
  designs,
  incidents,
  add,
  update,
  navigate,
}: {
  consultants: Consultant[];
  designs: Design[];
  incidents: Incident[];
  add: (data: Omit<Consultant, "id" | "code">) => void;
  update: (data: Consultant) => void;
  navigate: (view: View) => void;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [modal, setModal] = useState<"add" | "edit" | "view" | null>(null);
  const [selected, setSelected] = useState<Consultant | null>(null);
  const filtered = consultants.filter(
    (c) =>
      (c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.code.toLowerCase().includes(query.toLowerCase())) &&
      (filter === "Todos" ||
        (filter === "Con incidencias"
          ? incidents.some((i) => i.consultantId === c.id)
          : !incidents.some((i) => i.consultantId === c.id))),
  );
  const open = (type: "edit" | "view", consultant: Consultant) => {
    setSelected(consultant);
    setModal(type);
  };
  return (
    <>
      <PageTitle
        title="Consultores externos"
        description="Administración y seguimiento de consultores registrados."
        actions={
          <Button
            icon="plus"
            onClick={() => {
              setSelected(null);
              setModal("add");
            }}
          >
            Agregar consultor
          </Button>
        }
      />
      <div className="toolbar panel">
        <div className="search-box">
          <Icon name="search" size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre o código..."
          />
        </div>
        <div className="filter-group">
          <Icon name="filter" size={17} />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>Todos</option>
            <option>Con incidencias</option>
            <option>Sin incidencias</option>
          </select>
        </div>
        <span className="result-count">{filtered.length} registros encontrados</span>
      </div>
      <article className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre del consultor</th>
                <th>Correo / referencia</th>
                <th>Incidencias</th>
                <th>Diseños asociados</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((consultant) => {
                const count = incidents.filter((i) => i.consultantId === consultant.id).length;
                return (
                  <tr key={consultant.id}>
                    <td>
                      <strong className="code">{consultant.code}</strong>
                    </td>
                    <td>
                      <div className="person-cell">
                        <Avatar name={consultant.name} />
                        <div>
                          <strong>{consultant.name}</strong>
                          <small>Consultor externo</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="stack-cell">
                        <span>{consultant.email}</span>
                        <small>{consultant.reference.split(" · ")[1]}</small>
                      </div>
                    </td>
                    <td>
                      <span className={`number-pill ${count >= 3 ? "high" : ""}`}>{count}</span>
                    </td>
                    <td>
                      {designs.filter((d) => d.consultantId === consultant.id).length} diseños
                    </td>
                    <td>
                      <div className="row-actions">
                        <button title="Ver ficha" onClick={() => open("view", consultant)}>
                          <Icon name="eye" />
                        </button>
                        <button title="Editar" onClick={() => open("edit", consultant)}>
                          <Icon name="edit" />
                        </button>
                        <button
                          title="Consultar incidencias"
                          onClick={() => navigate("incidencias")}
                        >
                          <Icon name="alert" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && <EmptyRow columns={6} />}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>
            Mostrando {filtered.length} de {consultants.length} consultores
          </span>
        </div>
      </article>
      {(modal === "add" || modal === "edit") && (
        <ConsultantForm
          consultant={selected}
          onClose={() => setModal(null)}
          onSave={(data) => {
            if (selected) update({ ...selected, ...data });
            else add(data);
            setModal(null);
          }}
        />
      )}
      {modal === "view" && selected && (
        <ConsultantDetail
          consultant={selected}
          designs={designs.filter((d) => d.consultantId === selected.id)}
          incidents={incidents.filter((i) => i.consultantId === selected.id)}
          onClose={() => setModal(null)}
          onEdit={() => setModal("edit")}
        />
      )}
    </>
  );
}

function ConsultantForm({
  consultant,
  onClose,
  onSave,
}: {
  consultant: Consultant | null;
  onClose: () => void;
  onSave: (data: Omit<Consultant, "id" | "code">) => void;
}) {
  const [name, setName] = useState(consultant?.name || "");
  const [email, setEmail] = useState(consultant?.email || "");
  const [reference, setReference] = useState(consultant?.reference || "");
  return (
    <Modal
      title={consultant ? "Editar consultor" : "Agregar nuevo consultor"}
      subtitle="Completa los datos del diseñador instruccional externo."
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ name, email, reference });
        }}
      >
        <div className="modal-body form-grid">
          <label className="field full">
            <span>Nombre completo *</span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Valeria Campos"
            />
          </label>
          <label className="field full">
            <span>Correo electrónico *</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@consultor.pe"
            />
          </label>
          <label className="field full">
            <span>Información adicional de identificación</span>
            <textarea
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="Especialidad, documento de referencia u otra información"
              rows={3}
            />
          </label>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" icon="check">
            Guardar consultor
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function ConsultantDetail({
  consultant,
  designs,
  incidents,
  onClose,
  onEdit,
}: {
  consultant: Consultant;
  designs: Design[];
  incidents: Incident[];
  onClose: () => void;
  onEdit: () => void;
}) {
  return (
    <Modal
      title="Ficha del consultor"
      subtitle="Información general e historial de incidencias."
      onClose={onClose}
      wide
    >
      <div className="modal-body">
        <div className="profile-summary">
          <Avatar name={consultant.name} size="lg" />
          <div>
            <span>{consultant.code}</span>
            <h3>{consultant.name}</h3>
            <p>{consultant.email}</p>
          </div>
          <Button variant="secondary" icon="edit" onClick={onEdit}>
            Editar información
          </Button>
        </div>
        <div className="detail-stats">
          <div>
            <span>Diseños asociados</span>
            <strong>{designs.length}</strong>
          </div>
          <div>
            <span>Total de incidencias</span>
            <strong>{incidents.length}</strong>
          </div>
          <div>
            <span>Pendientes</span>
            <strong>{incidents.filter((i) => i.status !== "Atendida").length}</strong>
          </div>
        </div>
        <h4 className="section-heading">Historial de incidencias</h4>
        <div className="history-list">
          {incidents.map((incident) => (
            <div key={incident.id}>
              <span className="history-icon">
                <Icon name="alert" size={17} />
              </span>
              <div>
                <strong>
                  {incident.code} · {designs.find((d) => d.id === incident.designId)?.name}
                </strong>
                <p>{incident.description}</p>
                <small>{formatDate(incident.date)}</small>
              </div>
              <StatusBadge status={incident.status} />
            </div>
          ))}
          {incidents.length === 0 && (
            <div className="empty-state">Sin incidencias registradas.</div>
          )}
        </div>
      </div>
      <div className="modal-actions">
        <Button variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
      </div>
    </Modal>
  );
}

function DesignsPage({
  consultants,
  designs,
  incidents,
  add,
  update,
  notify,
}: {
  consultants: Consultant[];
  designs: Design[];
  incidents: Incident[];
  add: (data: Omit<Design, "id" | "code">) => void;
  update: (data: Design) => void;
  notify: (message: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [consultantFilter, setConsultantFilter] = useState("all");
  const [modal, setModal] = useState<"add" | "edit" | "view" | null>(null);
  const [selected, setSelected] = useState<Design | null>(null);
  const filtered = designs.filter(
    (d) =>
      (d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.code.toLowerCase().includes(query.toLowerCase())) &&
      (consultantFilter === "all" || d.consultantId === Number(consultantFilter)),
  );
  const open = (type: "edit" | "view", design: Design) => {
    setSelected(design);
    setModal(type);
  };
  return (
    <>
      <PageTitle
        title="Gestión de diseños"
        description="Consulta y organización de los diseños asociados a los consultores."
        actions={
          <Button
            icon="plus"
            onClick={() => {
              setSelected(null);
              setModal("add");
            }}
          >
            Agregar diseño
          </Button>
        }
      />
      <div className="toolbar panel">
        <div className="search-box">
          <Icon name="search" size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar diseño por nombre o código..."
          />
        </div>
        <div className="filter-group">
          <Icon name="users" size={17} />
          <select value={consultantFilter} onChange={(e) => setConsultantFilter(e.target.value)}>
            <option value="all">Todos los consultores</option>
            {consultants.map((c) => (
              <option value={c.id} key={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <span className="result-count">{filtered.length} diseños</span>
      </div>
      <article className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Código del diseño</th>
                <th>Nombre del diseño</th>
                <th>Consultor participante</th>
                <th>Incidencias asociadas</th>
                <th>Referencia</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((design) => {
                const consultant = consultants.find((c) => c.id === design.consultantId);
                const count = incidents.filter((i) => i.designId === design.id).length;
                return (
                  <tr key={design.id}>
                    <td>
                      <strong className="code">{design.code}</strong>
                    </td>
                    <td>
                      <div className="design-name">
                        <span className="design-icon">
                          <Icon name="layers" size={18} />
                        </span>
                        <strong>{design.name}</strong>
                      </div>
                    </td>
                    <td>
                      <div className="person-cell">
                        <Avatar name={consultant?.name || ""} size="sm" />
                        <span>{consultant?.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`number-pill ${count >= 2 ? "high" : ""}`}>{count}</span>
                    </td>
                    <td>
                      <span className="truncate reference-text">{design.reference}</span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button title="Ver" onClick={() => open("view", design)}>
                          <Icon name="eye" />
                        </button>
                        <button title="Editar" onClick={() => open("edit", design)}>
                          <Icon name="edit" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && <EmptyRow columns={6} />}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>
            Mostrando {filtered.length} de {designs.length} diseños registrados
          </span>
        </div>
      </article>
      {(modal === "add" || modal === "edit") && (
        <DesignForm
          design={selected}
          consultants={consultants}
          onClose={() => setModal(null)}
          onSave={(data) => {
            selected ? update({ ...selected, ...data }) : add(data);
            setModal(null);
          }}
        />
      )}
      {modal === "view" && selected && (
        <Modal title={selected.name} subtitle={selected.code} onClose={() => setModal(null)}>
          <div className="modal-body detail-card">
            <div>
              <span>Consultor participante</span>
              <strong>{consultants.find((c) => c.id === selected.consultantId)?.name}</strong>
            </div>
            <div>
              <span>Información de referencia</span>
              <strong>{selected.reference}</strong>
            </div>
            <div>
              <span>Incidencias asociadas</span>
              <strong>
                {incidents.filter((i) => i.designId === selected.id).length} registros
              </strong>
            </div>
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setModal(null)}>
              Cerrar
            </Button>
            <Button icon="edit" onClick={() => setModal("edit")}>
              Actualizar
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
}

function DesignForm({
  design,
  consultants,
  onClose,
  onSave,
}: {
  design: Design | null;
  consultants: Consultant[];
  onClose: () => void;
  onSave: (data: Omit<Design, "id" | "code">) => void;
}) {
  const [name, setName] = useState(design?.name || "");
  const [consultantId, setConsultantId] = useState(design?.consultantId || consultants[0]?.id);
  const [reference, setReference] = useState(design?.reference || "");
  return (
    <Modal
      title={design ? "Actualizar diseño" : "Registrar nuevo diseño"}
      subtitle="Completa la información del entregable."
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ name, consultantId, reference });
        }}
      >
        <div className="modal-body form-grid">
          <label className="field full">
            <span>Nombre del diseño *</span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Gestión del Talento"
            />
          </label>
          <label className="field full">
            <span>Consultor participante *</span>
            <select value={consultantId} onChange={(e) => setConsultantId(Number(e.target.value))}>
              {consultants.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field full">
            <span>Información de referencia</span>
            <textarea
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="Programa, unidad o información relacionada"
              rows={3}
            />
          </label>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" icon="check">
            Guardar diseño
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function IncidentsPage({
  consultants,
  designs,
  incidents,
  add,
  update,
  initialView,
  clearInitialView,
}: {
  consultants: Consultant[];
  designs: Design[];
  incidents: Incident[];
  add: (data: Omit<Incident, "id" | "code">) => void;
  update: (data: Incident) => void;
  initialView: Incident | null;
  clearInitialView: () => void;
}) {
  const [query, setQuery] = useState("");
  const [consultantFilter, setConsultantFilter] = useState("all");
  const [designFilter, setDesignFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modal, setModal] = useState<"add" | "edit" | "view" | null>(initialView ? "view" : null);
  const [selected, setSelected] = useState<Incident | null>(initialView);
  const close = () => {
    setModal(null);
    clearInitialView();
  };
  const filtered = incidents.filter((i) => {
    const consultant = consultants.find((c) => c.id === i.consultantId);
    const design = designs.find((d) => d.id === i.designId);
    return (
      (i.description.toLowerCase().includes(query.toLowerCase()) ||
        i.code.toLowerCase().includes(query.toLowerCase()) ||
        consultant?.name.toLowerCase().includes(query.toLowerCase()) ||
        design?.name.toLowerCase().includes(query.toLowerCase())) &&
      (consultantFilter === "all" || i.consultantId === Number(consultantFilter)) &&
      (designFilter === "all" || i.designId === Number(designFilter)) &&
      (statusFilter === "all" || i.status === statusFilter)
    );
  });
  const open = (type: "view" | "edit", incident: Incident) => {
    setSelected(incident);
    setModal(type);
  };
  return (
    <>
      <PageTitle
        title="Gestión de incidencias"
        description="Registro y seguimiento de errores detectados en los entregables."
        actions={
          <Button
            icon="plus"
            onClick={() => {
              setSelected(null);
              setModal("add");
            }}
          >
            Registrar incidencia
          </Button>
        }
      />
      <div className="toolbar panel incident-toolbar">
        <div className="search-box">
          <Icon name="search" size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar incidencia..."
          />
        </div>
        <div className="filter-group">
          <select value={consultantFilter} onChange={(e) => setConsultantFilter(e.target.value)}>
            <option value="all">Todos los consultores</option>
            {consultants.map((c) => (
              <option value={c.id} key={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <select value={designFilter} onChange={(e) => setDesignFilter(e.target.value)}>
            <option value="all">Todos los diseños</option>
            {designs.map((d) => (
              <option value={d.id} key={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">Todos los estados</option>
            <option>Pendiente</option>
            <option>En revisión</option>
            <option>Atendida</option>
          </select>
        </div>
      </div>
      <article className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Consultor externo</th>
                <th>Diseño relacionado</th>
                <th>Descripción</th>
                <th>Fecha de registro</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((incident) => (
                <tr key={incident.id}>
                  <td>
                    <strong className="code">{incident.code}</strong>
                  </td>
                  <td>
                    <div className="person-cell">
                      <Avatar
                        name={consultants.find((c) => c.id === incident.consultantId)?.name || ""}
                        size="sm"
                      />
                      <span>{consultants.find((c) => c.id === incident.consultantId)?.name}</span>
                    </div>
                  </td>
                  <td>{designs.find((d) => d.id === incident.designId)?.name}</td>
                  <td>
                    <span className="truncate incident-description">{incident.description}</span>
                  </td>
                  <td>{formatDate(incident.date)}</td>
                  <td>
                    <StatusBadge status={incident.status} />
                  </td>
                  <td>
                    <div className="row-actions">
                      <button title="Ver" onClick={() => open("view", incident)}>
                        <Icon name="eye" />
                      </button>
                      <button title="Editar" onClick={() => open("edit", incident)}>
                        <Icon name="edit" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <EmptyRow columns={7} />}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>{filtered.length} incidencias encontradas</span>
        </div>
      </article>
      {(modal === "add" || modal === "edit") && (
        <IncidentForm
          incident={selected}
          consultants={consultants}
          designs={designs}
          onClose={close}
          onSave={(data) => {
            selected ? update({ ...selected, ...data }) : add(data);
            close();
          }}
        />
      )}
      {modal === "view" && selected && (
        <IncidentDetail
          incident={selected}
          consultant={consultants.find((c) => c.id === selected.consultantId)}
          design={designs.find((d) => d.id === selected.designId)}
          onClose={close}
          onEdit={() => setModal("edit")}
          onStatus={(status) => {
            update({ ...selected, status });
            setSelected({ ...selected, status });
          }}
        />
      )}
    </>
  );
}

function IncidentForm({
  incident,
  consultants,
  designs,
  onClose,
  onSave,
}: {
  incident: Incident | null;
  consultants: Consultant[];
  designs: Design[];
  onClose: () => void;
  onSave: (data: Omit<Incident, "id" | "code">) => void;
}) {
  const [consultantId, setConsultantId] = useState(incident?.consultantId || consultants[0]?.id);
  const availableDesigns = designs.filter((d) => d.consultantId === consultantId);
  const [designId, setDesignId] = useState(incident?.designId || availableDesigns[0]?.id);
  const [description, setDescription] = useState(incident?.description || "");
  const [date, setDate] = useState(incident?.date || (() => {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    return today.toISOString().slice(0, 10);
  })());
  const [status, setStatus] = useState<Status>(incident?.status || "Pendiente");
  const changeConsultant = (id: number) => {
    setConsultantId(id);
    setDesignId(designs.find((d) => d.consultantId === id)?.id || 0);
  };
  return (
    <Modal
      title={incident ? "Actualizar incidencia" : "Registrar nueva incidencia"}
      subtitle="Relaciona el error con el consultor y el diseño correspondiente."
      onClose={onClose}
      wide
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ consultantId, designId, description, date, status });
        }}
      >
        <div className="modal-body form-grid two-col">
          <label className="field">
            <span>Consultor externo *</span>
            <select value={consultantId} onChange={(e) => changeConsultant(Number(e.target.value))}>
              {consultants.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Diseño relacionado *</span>
            <select required value={designId} onChange={(e) => setDesignId(Number(e.target.value))}>
              {availableDesigns.map((d) => (
                <option value={d.id} key={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field full">
            <span>Descripción detallada *</span>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe el error detectado y el ajuste requerido..."
              rows={4}
            />
          </label>
          <label className="field">
            <span>Fecha de registro *</span>
            <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="field">
            <span>Estado *</span>
            <select value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              <option>Pendiente</option>
              <option>En revisión</option>
              <option>Atendida</option>
            </select>
          </label>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" icon="check">
            {incident ? "Guardar cambios" : "Guardar incidencia"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function IncidentDetail({
  incident,
  consultant,
  design,
  onClose,
  onEdit,
  onStatus,
}: {
  incident: Incident;
  consultant?: Consultant;
  design?: Design;
  onClose: () => void;
  onEdit: () => void;
  onStatus: (status: Status) => void;
}) {
  return (
    <Modal
      title={`Detalle de ${incident.code}`}
      subtitle="Información y seguimiento de la incidencia."
      onClose={onClose}
      wide
    >
      <div className="modal-body">
        <div className="incident-detail-head">
          <div>
            <span>Estado actual</span>
            <StatusBadge status={incident.status} />
          </div>
          <label>
            <span>Cambiar estado</span>
            <select value={incident.status} onChange={(e) => onStatus(e.target.value as Status)}>
              <option>Pendiente</option>
              <option>En revisión</option>
              <option>Atendida</option>
            </select>
          </label>
        </div>
        <div className="detail-grid">
          <div>
            <span>Consultor externo</span>
            <strong>{consultant?.name}</strong>
            <small>{consultant?.email}</small>
          </div>
          <div>
            <span>Diseño relacionado</span>
            <strong>{design?.name}</strong>
            <small>{design?.code}</small>
          </div>
          <div>
            <span>Fecha de registro</span>
            <strong>{formatDate(incident.date)}</strong>
          </div>
          <div>
            <span>Código de incidencia</span>
            <strong>{incident.code}</strong>
          </div>
          <div className="full">
            <span>Descripción de la incidencia</span>
            <p>{incident.description}</p>
          </div>
        </div>
      </div>
      <div className="modal-actions">
        <Button variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
        <Button icon="edit" onClick={onEdit}>
          Editar información
        </Button>
      </div>
    </Modal>
  );
}

function ReportsPage({
  consultants,
  designs,
  incidents,
  notify,
}: {
  consultants: Consultant[];
  designs: Design[];
  incidents: Incident[];
  notify: (message: string) => void;
}) {
  const [tab, setTab] = useState<"individual" | "consolidated">("individual");
  const [consultantId, setConsultantId] = useState(consultants[0]?.id ?? 0);
  const [period, setPeriod] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reportConsultant, setReportConsultant] = useState("all");
  const selected = consultants.find((c) => c.id === consultantId);
  const periodStart = (() => {
    if (period === "all") return "";
    const date = new Date();
    if (period === "30") date.setDate(date.getDate() - 30);
    else if (period === "90") date.setDate(date.getDate() - 90);
    else date.setMonth(0, 1);
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 10);
  })();
  const individual = incidents.filter((i) => i.consultantId === consultantId && (!periodStart || i.date >= periodStart));
  const consolidated = incidents.filter((i) =>
    (!fromDate || i.date >= fromDate) && (!toDate || i.date <= toDate) &&
    (reportConsultant === "all" || i.consultantId === Number(reportConsultant)),
  );
  const byConsultant = consultants
    .map((c) => ({ label: c.name, value: consolidated.filter((i) => i.consultantId === c.id).length }))
    .sort((a, b) => b.value - a.value);
  const exportReport = (rows: Incident[], filename: string) => {
    const escape = (value: string) => {
      const safeValue = /^\s*[=+@-]/.test(value) ? "'" + value : value;
      return "\"" + safeValue.replace(/\"/g, "\"\"") + "\"";
    };
    const csv = [
      ["Código", "Consultor", "Diseño", "Descripción", "Fecha", "Estado"],
      ...rows.map((i) => [
        i.code,
        consultants.find((c) => c.id === i.consultantId)?.name ?? "",
        designs.find((d) => d.id === i.designId)?.name ?? "",
        i.description,
        i.date,
        i.status,
      ]),
    ].map((row) => row.map(escape).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify("Reporte descargado en formato CSV.");
  };
  return (
    <>
      <PageTitle
        title="Reportes"
        description="Consulta de incidencias registradas por consultor y de manera general."
      />
      <div className="report-tabs">
        <button
          className={tab === "individual" ? "active" : ""}
          onClick={() => setTab("individual")}
        >
          <Icon name="user" size={18} />
          Reporte individual
        </button>
        <button
          className={tab === "consolidated" ? "active" : ""}
          onClick={() => setTab("consolidated")}
        >
          <Icon name="chart" size={18} />
          Reporte consolidado
        </button>
      </div>
      {tab === "individual" ? (
        <>
          <div className="report-filter panel">
            <label>
              <span>Seleccionar consultor</span>
              <select
                value={consultantId}
                disabled={!selected}
                onChange={(e) => setConsultantId(Number(e.target.value))}
              >
                {consultants.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Periodo de consulta</span>
              <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                <option value="all">Todo el periodo</option>
                <option value="30">Últimos 30 días</option>
                <option value="90">Últimos 3 meses</option>
                <option value="year">Este año</option>
              </select>
            </label>
            <Button
              icon="download"
              disabled={!selected}
              onClick={() => selected && exportReport(individual, `reporte-${selected.name.toLowerCase().replace(/\s+/g, "-")}.csv`)}
            >
              Exportar reporte
            </Button>
          </div>
          {selected ? <div className="report-header panel">
            <div className="report-person">
              <Avatar name={selected.name} size="lg" />
              <div>
                <span>REPORTE INDIVIDUAL</span>
                <h2>{selected.name}</h2>
                <p>
                  {selected.code} · {selected.email}
                </p>
              </div>
            </div>
            <div className="report-total">
              <span>Total de incidencias</span>
              <strong>{individual.length}</strong>
              <small>{individual.filter((i) => i.status === "Atendida").length} atendidas</small>
            </div>
          </div> : <div className="panel empty-state">Registra un consultor para generar un reporte individual.</div>}
          <div className="report-grid">
            <article className="panel chart-panel">
              <div className="panel-head">
                <div>
                  <h3>Distribución por estado</h3>
                  <p>Incidencias del consultor seleccionado</p>
                </div>
              </div>
              <DonutChart incidents={individual} compact />
            </article>
            <article className="panel report-insight">
              <span className="insight-icon">
                <Icon name="chart" />
              </span>
              <div>
                <span>Tasa de resolución</span>
                <strong>
                  {Math.round(
                    (individual.filter((i) => i.status === "Atendida").length /
                      Math.max(individual.length, 1)) *
                      100,
                  )}
                  %
                </strong>
                <p>Porcentaje de incidencias atendidas dentro del periodo seleccionado.</p>
              </div>
            </article>
          </div>
          <ReportTable incidents={individual} consultants={consultants} designs={designs} />
        </>
      ) : (
        <>
          <div className="report-filter panel">
            <label>
              <span>Desde</span>
              <input type="date" value={fromDate} max={toDate || undefined} onChange={(e) => setFromDate(e.target.value)} />
            </label>
            <label>
              <span>Hasta</span>
              <input type="date" value={toDate} min={fromDate || undefined} onChange={(e) => setToDate(e.target.value)} />
            </label>
            <label>
              <span>Consultores</span>
              <select value={reportConsultant} onChange={(e) => setReportConsultant(e.target.value)}>
                <option value="all">Todos los consultores</option>
                {consultants.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </label>
            <Button
              icon="download"
              onClick={() => exportReport(consolidated, "reporte-consolidado.csv")}
            >
              Exportar reporte
            </Button>
          </div>
          <div className="mini-kpis">
            <div className="panel">
              <span>Total general</span>
                <strong>{consolidated.length}</strong>
              <small>incidencias registradas</small>
            </div>
            <div className="panel">
              <span>Consultores</span>
              <strong>{new Set(consolidated.map((incident) => incident.consultantId)).size}</strong>
              <small>consultores en el reporte</small>
            </div>
            <div className="panel">
              <span>Tasa de resolución</span>
              <strong>
                {Math.round(
                  (consolidated.filter((i) => i.status === "Atendida").length / Math.max(consolidated.length, 1)) *
                    100,
                )}
                %
              </strong>
              <small>incidencias atendidas</small>
            </div>
          </div>
          <div className="report-grid consolidated">
            <article className="panel chart-panel">
              <div className="panel-head">
                <div>
                  <h3>Comparativo por consultor</h3>
                  <p>Total de incidencias registradas</p>
                </div>
              </div>
              <BarChart data={byConsultant} />
            </article>
            <article className="panel chart-panel">
              <div className="panel-head">
                <div>
                  <h3>Distribución general</h3>
                  <p>Estado de todas las incidencias</p>
                </div>
              </div>
              <DonutChart incidents={incidents} compact />
            </article>
          </div>
            <ReportTable incidents={consolidated} consultants={consultants} designs={designs} />
        </>
      )}
    </>
  );
}

function ReportTable({
  incidents,
  consultants,
  designs,
}: {
  incidents: Incident[];
  consultants: Consultant[];
  designs: Design[];
}) {
  return (
    <article className="panel table-panel report-table">
      <div className="panel-head">
        <div>
          <h3>Detalle de incidencias</h3>
          <p>{incidents.length} registros incluidos en el reporte</p>
        </div>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Consultor</th>
              <th>Diseño</th>
              <th>Descripción</th>
              <th>Fecha</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((i) => (
              <tr key={i.id}>
                <td>
                  <strong className="code">{i.code}</strong>
                </td>
                <td>{consultants.find((c) => c.id === i.consultantId)?.name}</td>
                <td>{designs.find((d) => d.id === i.designId)?.name}</td>
                <td>
                  <span className="truncate">{i.description}</span>
                </td>
                <td>{formatDate(i.date)}</td>
                <td>
                  <StatusBadge status={i.status} />
                </td>
              </tr>
            ))}
            {incidents.length === 0 && <EmptyRow columns={6} />}
          </tbody>
        </table>
      </div>
    </article>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("es-PE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(`${date}T00:00:00Z`))
    .replace(".", "");
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [view, setView] = useState<View>("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [consultants, setConsultants] = useState<Consultant[]>(() => loadData("certus-consultants", consultantsSeed));
  const [designs, setDesigns] = useState<Design[]>(() => loadData("certus-designs", designsSeed));
  const [incidents, setIncidents] = useState<Incident[]>(() => loadData("certus-incidents", incidentsSeed));
  const [toast, setToast] = useState("");
  const [initialIncident, setInitialIncident] = useState<Incident | null>(null);

  useEffect(() => {
    if (!saveData("certus-consultants", consultants)) setToast("No se pudieron guardar los consultores en este navegador.");
  }, [consultants]);
  useEffect(() => {
    if (!saveData("certus-designs", designs)) setToast("No se pudieron guardar los diseños en este navegador.");
  }, [designs]);
  useEffect(() => {
    if (!saveData("certus-incidents", incidents)) setToast("No se pudieron guardar las incidencias en este navegador.");
  }, [incidents]);

  const notify = (message: string) => {
    setToast(message);
  };
  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);
  const navigate = (next: View) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const addConsultant = (data: Omit<Consultant, "id" | "code">) => {
    const id = Math.max(...consultants.map((c) => c.id), 0) + 1;
    setConsultants([...consultants, { ...data, id, code: `CON-${String(id).padStart(3, "0")}` }]);
    notify("Consultor registrado correctamente.");
  };
  const addDesign = (data: Omit<Design, "id" | "code">) => {
    const id = Math.max(...designs.map((d) => d.id), 0) + 1;
    const sequence = Math.max(0, ...designs.map((design) => Number(design.code.match(/(\d+)$/)?.[1] || 0))) + 1;
    setDesigns([...designs, { ...data, id, code: `DIS-2025-${String(sequence).padStart(3, "0")}` }]);
    notify("Diseño registrado correctamente.");
  };
  const addIncident = (data: Omit<Incident, "id" | "code">) => {
    const id = Math.max(...incidents.map((i) => i.id), 0) + 1;
    const number = Math.max(0, ...incidents.map((incident) => Number(incident.code.match(/(\d+)$/)?.[1] || 0))) + 1;
    setIncidents([{ ...data, id, code: `INC-${String(number).padStart(4, "0")}` }, ...incidents]);
    notify("Incidencia registrada correctamente. Los indicadores fueron actualizados.");
  };
  const openIncident = (incident: Incident) => {
    setInitialIncident(incident);
    navigate("incidencias");
  };
  const page = useMemo(() => {
    if (view === "dashboard")
      return (
        <Dashboard
          consultants={consultants}
          designs={designs}
          incidents={incidents}
          openIncident={openIncident}
          navigate={navigate}
          notify={notify}
        />
      );
    if (view === "consultores")
      return (
        <ConsultantsPage
          consultants={consultants}
          designs={designs}
          incidents={incidents}
          add={addConsultant}
          update={(item) => {
            setConsultants(consultants.map((c) => (c.id === item.id ? item : c)));
            notify("Información del consultor actualizada.");
          }}
          navigate={navigate}
        />
      );
    if (view === "disenos")
      return (
        <DesignsPage
          consultants={consultants}
          designs={designs}
          incidents={incidents}
          add={addDesign}
          update={(item) => {
            setDesigns(designs.map((d) => (d.id === item.id ? item : d)));
            notify("Información del diseño actualizada.");
          }}
          notify={notify}
        />
      );
    if (view === "incidencias")
      return (
        <IncidentsPage
          consultants={consultants}
          designs={designs}
          incidents={incidents}
          add={addIncident}
          update={(item) => {
            setIncidents(incidents.map((i) => (i.id === item.id ? item : i)));
            notify("Incidencia actualizada correctamente.");
          }}
          initialView={initialIncident}
          clearInitialView={() => setInitialIncident(null)}
        />
      );
    return (
      <ReportsPage
        consultants={consultants}
        designs={designs}
        incidents={incidents}
        notify={notify}
      />
    );
  }, [view, consultants, designs, incidents, initialIncident]);

  if (!authenticated) return <Login onLogin={() => setAuthenticated(true)} />;
  return (
    <div className="app-shell">
      <Sidebar
        view={view}
        setView={navigate}
        open={menuOpen}
        close={() => setMenuOpen(false)}
        logout={() => {
          setAuthenticated(false);
          setView("dashboard");
        }}
      />
      <div className="main-shell">
        <Topbar openMenu={() => setMenuOpen(true)} />
        <main className="content">
          {page}
          <footer className="app-footer">
            <span>Control de Incidencias CERTUS</span>
            <span>Área de Contenidos · Versión 1.0</span>
          </footer>
        </main>
      </div>
      {toast && (
        <div className="toast">
          <span>
            <Icon name="check" size={17} />
          </span>
          <div>
            <strong>Operación exitosa</strong>
            <p>{toast}</p>
          </div>
          <button onClick={() => setToast("")}>
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
