import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionDetail, type SessionDetailProps } from "@/components/session-detail";
import type { Session, Subject } from "@/lib/campus";
import { SESSIONS_PATH, type SessionDoneContext } from "@/lib/session-done";

const subject: Subject = {
  id: "A1",
  name: "Fundamentos de visualización",
  description: "Lo que hace que un gráfico se entienda.",
  deliverable: "5 gráficos rehechos",
};

/**
 * `wilke` y `cairo` son recursos reales del campus: el componente los resuelve
 * contra `content/campus.json`, igual que el desplegable del listado.
 */
function makeSession(overrides: Partial<Session> = {}): Session {
  return {
    id: "A1-03",
    subjectId: "A1",
    number: 3,
    type: "learn",
    title: "Codificación, ejes y color",
    steps: ["Lee el capítulo 2.", "Apunta tres ideas en el cuaderno."],
    resourceIds: ["wilke", "cairo"],
    activityCode: "A1.2",
    flag: null,
    outcome: "Tres ideas aplicables en tu cuaderno.",
    ...overrides,
  };
}

function withAccount(completedIds: string[] = []): SessionDoneContext {
  return {
    completed: new Set(completedIds),
    signedIn: true,
    returnPath: "/sesiones/A1-03",
  };
}

const WITHOUT_ACCOUNT: SessionDoneContext = {
  completed: new Set<string>(),
  signedIn: false,
  returnPath: SESSIONS_PATH,
};

function renderDetail(overrides: Partial<SessionDetailProps> = {}): void {
  render(
    <SessionDetail
      session={makeSession()}
      subject={subject}
      neighbours={{ previous: null, next: null }}
      doneContext={WITHOUT_ACCOUNT}
      {...overrides}
    />,
  );
}

describe("SessionDetail", () => {
  it("titula la pantalla con la sesión, en un solo nivel 1", () => {
    renderDetail();

    const headings = screen.getAllByRole("heading", { level: 1 });

    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Codificación, ejes y color");
  });

  it("antetitula con la asignatura, el código y las marcas", () => {
    renderDetail({ session: makeSession({ flag: "ent" }) });

    expect(screen.getByText("Fundamentos de visualización")).toBeInTheDocument();
    expect(screen.getByText("A1 · 03")).toBeInTheDocument();
    expect(screen.getByText("Aprender")).toBeInTheDocument();
    expect(screen.getByText("Entrega")).toBeInTheDocument();
  });

  it("lleva el id de la sesión, que es a donde vuelve la casilla al guardar", () => {
    renderDetail();

    // La salida al listado vive en la cabecera fija (`CampusBar`), que pone
    // la pantalla; aquí sólo tiene que existir el ancla a la que se vuelve.
    expect(document.getElementById("A1-03")).not.toBeNull();
  });

  it("enumera los pasos en orden", () => {
    renderDetail();

    const steps = screen.getByRole("list", { name: "Qué hacer" });
    const items = within(steps).getAllByRole("listitem");

    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("Lee el capítulo 2.");
    expect(items[1]).toHaveTextContent("Apunta tres ideas en el cuaderno.");
  });

  it("dice qué pasa con una sesión sin pasos escritos", () => {
    renderDetail({ session: makeSession({ steps: [] }) });

    expect(screen.getByText("Esta sesión no trae pasos escritos.")).toBeInTheDocument();
    expect(screen.queryByRole("list", { name: "Qué hacer" })).toBeNull();
  });

  it("destaca el resultado de la sesión", () => {
    renderDetail();

    const block = screen.getByRole("region", { name: "Al terminar tendrás" });

    expect(block).toHaveTextContent("Tres ideas aplicables en tu cuaderno.");
  });

  it("no pinta el resultado cuando la sesión no lo tiene", () => {
    renderDetail({ session: makeSession({ outcome: null }) });

    expect(screen.queryByRole("region", { name: "Al terminar tendrás" })).toBeNull();
  });

  it("pone los recursos en tarjetas, con su coste y su dominio", () => {
    renderDetail();

    const resources = screen.getByRole("list", { name: "Recursos" });
    const cards = within(resources).getAllByRole("listitem");

    expect(cards).toHaveLength(2);
    expect(
      within(resources).getByRole("link", { name: /Fundamentals of Data Visualization/ }),
    ).toHaveAttribute("href", "https://clauswilke.com/dataviz/");
    expect(resources).toHaveTextContent("gratis");
    expect(resources).toHaveTextContent("clauswilke.com");
  });

  it("cuando la sesión no trae recursos, remite a la guía", () => {
    renderDetail({ session: makeSession({ resourceIds: [] }) });

    expect(screen.getByText(/Trabajo propio con lo que ya tienes/)).toBeInTheDocument();
    expect(screen.queryByRole("list", { name: "Recursos" })).toBeNull();
  });

  it("con cuenta trae la casilla de marcar, con el nombre de la sesión", () => {
    renderDetail({ doneContext: withAccount() });

    expect(
      screen.getByRole("button", { name: "Marcar como hecha: Codificación, ejes y color" }),
    ).toBeInTheDocument();
  });

  it("una sesión ya marcada ofrece desmarcarla y lo dice", () => {
    renderDetail({ doneContext: withAccount(["A1-03"]) });

    expect(
      screen.getByRole("button", {
        name: "Desmarcar como hecha: Codificación, ejes y color",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/La tienes marcada como hecha/)).toBeInTheDocument();
  });

  it("sin cuenta no hay casilla: hay un enlace a entrar", () => {
    renderDetail();

    expect(screen.queryByRole("button", { name: /como hecha/ })).toBeNull();
    expect(
      screen.getByRole("link", {
        name: "Entra para guardar el progreso de: Codificación, ejes y color",
      }),
    ).toHaveAttribute("href", "/entrar");
  });

  it("avisa cuando no se ha podido leer el progreso", () => {
    renderDetail({ doneContext: withAccount(), progressUnavailable: true });

    expect(screen.getByText(/No se ha podido cargar tu progreso/)).toBeInTheDocument();
  });

  it("avisa cuando el último cambio no se ha guardado", () => {
    renderDetail({ doneContext: withAccount(), saveFailed: true });

    expect(screen.getByText(/No se ha podido guardar ese cambio/)).toBeInTheDocument();
  });

  it("enlaza la sesión anterior y la siguiente", () => {
    renderDetail({
      neighbours: {
        previous: makeSession({ id: "A1-02", number: 2, title: "Tipos de datos" }),
        next: makeSession({ id: "A1-04", number: 4, title: "Color y escalas" }),
      },
    });

    expect(screen.getByRole("link", { name: /Sesión anterior/ })).toHaveAttribute(
      "href",
      "/sesiones/A1-02",
    );
    expect(screen.getByRole("link", { name: /Sesión siguiente/ })).toHaveAttribute(
      "href",
      "/sesiones/A1-04",
    );
  });

  it("aguanta una sesión cuya asignatura no se encuentra", () => {
    renderDetail({ subject: null });

    expect(
      screen.queryByText("Fundamentos de visualización"),
    ).not.toBeInTheDocument();
    expect(screen.getByText("A1 · 03")).toBeInTheDocument();
  });

  it("no enseña la navegación de secciones: la sesión es inmersiva", () => {
    renderDetail();

    expect(screen.queryByRole("navigation", { name: "Secciones" })).toBeNull();
  });
});
