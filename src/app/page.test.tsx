import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import HomePage from "@/app/page";
import { campusProgress, getSessions, getSubjects } from "@/lib/campus";
import { sessionCode } from "@/lib/session-code";

/*
 * Ciclo 3: la vista lee de Supabase, así que es asíncrona y la capa de datos
 * se simula (directriz 6.4). Por defecto se mira el campus sin cuenta, que es
 * lo que comprobaban estos tests: todo el temario y nada hecho.
 */
const mocks = vi.hoisted(() => ({
  auth: { user: null as { id: string; email: string | null } | null, unavailable: false },
  completed: { ids: [] as readonly string[], unavailable: false },
}));

vi.mock("@/lib/auth", () => ({ getAuthState: () => Promise.resolve(mocks.auth) }));
vi.mock("@/lib/completed-sessions", () => ({
  getCompletedSessions: () => Promise.resolve(mocks.completed),
}));

beforeEach(() => {
  mocks.auth = { user: null, unavailable: false };
  mocks.completed = { ids: [], unavailable: false };
});

// Sin cuenta no hay nada hecho y el campus entero sale pendiente.
const progress = campusProgress([]);
const firstSession = getSessions()[0];
const firstSubject = getSubjects()[0];

if (firstSession === undefined || firstSubject === undefined) {
  throw new Error("el campus tiene que traer sesiones y asignaturas");
}

describe("Inicio", () => {
  it("muestra la marca como único encabezado de nivel 1 (Diseño 2.5.1)", async () => {
    render(await HomePage());

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("dataViz");
  });

  it("muestra la bajada del campus", async () => {
    render(await HomePage());

    expect(
      screen.getByText("Campus de visualización y análisis de datos"),
    ).toBeInTheDocument();
  });

  it("explica cómo funcionan las sesiones, con el texto del artifact", async () => {
    render(await HomePage());

    expect(
      screen.getByText(
        "Cada sesión dura unas 2,5 h. Alterna aprender y practicar, sin fechas: haz las que puedas y márcalas.",
      ),
    ).toBeInTheDocument();
  });

  it("muestra el expediente con las tres cifras del campus", async () => {
    render(await HomePage());

    const record = screen.getByRole("region", { name: "Expediente" });

    expect(record).toHaveTextContent(`${progress.done}/${progress.total}`);
    expect(record).toHaveTextContent(`${progress.hoursLeft} h`);
    expect(record).toHaveTextContent(
      `${progress.deliverablesDone}/${progress.deliverablesTotal}`,
    );
  });

  it("muestra la rejilla de progreso con una celda por sesión", async () => {
    render(await HomePage());

    expect(
      screen.getByRole("img", {
        name: `Progreso por sesión: ${progress.done} de ${progress.total} sesiones hechas`,
      }),
    ).toBeInTheDocument();
  });

  it("propone la primera sesión pendiente con su código y su asignatura", async () => {
    render(await HomePage());

    const next = screen.getByRole("region", { name: "Tu siguiente sesión" });

    expect(next).toHaveTextContent(sessionCode(firstSession));
    expect(next).toHaveTextContent(firstSubject.name);
    expect(
      screen.getByRole("heading", { level: 3, name: firstSession.title }),
    ).toBeInTheDocument();
  });

  /*
   * «Abrir sesión» se leía como «entrar en la cuenta», y este botón aparece
   * justo cuando ya has entrado con la tuya: ahora dice «Ir a la sesión».
   */
  it("enlaza la siguiente sesión con su pantalla", async () => {
    render(await HomePage());

    expect(screen.getByRole("link", { name: "Ir a la sesión" })).toHaveAttribute(
      "href",
      `/sesiones/${firstSession.id}`,
    );
  });

  it("no dice «abrir sesión» en ninguna parte de la pantalla", async () => {
    render(await HomePage());

    expect(screen.queryByText(/abrir sesión/i)).not.toBeInTheDocument();
  });

  it("muestra las ocho asignaturas con su enlace a las sesiones", async () => {
    render(await HomePage());

    const subjects = getSubjects();

    expect(screen.getAllByRole("article")).toHaveLength(subjects.length);

    for (const subject of subjects) {
      expect(
        screen.getByRole("heading", { level: 3, name: subject.name }),
      ).toBeInTheDocument();

      expect(
        screen.getByRole("link", { name: `Ver sesiones de ${subject.name}` }),
      ).toHaveAttribute("href", `/sesiones?asignatura=${subject.id}`);
    }
  });

  it("muestra la barra de progreso de cada asignatura", async () => {
    render(await HomePage());

    expect(
      screen.getByRole("progressbar", { name: `Progreso de ${firstSubject.name}` }),
    ).toBeInTheDocument();
  });

  it("muestra la entrega de cada asignatura", async () => {
    render(await HomePage());

    expect(screen.getByText(firstSubject.deliverable)).toBeInTheDocument();
  });
});

/*
 * Lo que añade el ciclo 3 a esta pantalla: quién ha entrado, el progreso de
 * verdad y el aviso cuando Supabase no responde.
 */
describe("Inicio con cuenta", () => {
  const secondSession = getSessions()[1];

  it("sin cuenta ofrece entrar y dice por qué no hay progreso", async () => {
    render(await HomePage());

    expect(screen.getByRole("link", { name: "Entrar" })).toHaveAttribute(
      "href",
      "/entrar",
    );
    expect(screen.getByText("Sin cuenta")).toBeInTheDocument();
  });

  it("con cuenta enseña el correo y el botón de salir", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };

    render(await HomePage());

    expect(screen.getByText("alumna@ejemplo.es")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Salir" })).toBeInTheDocument();
  });

  it("cuenta las sesiones hechas en el expediente y en la rejilla", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };
    mocks.completed = { ids: [firstSession.id], unavailable: false };

    const done = campusProgress([firstSession.id]);

    render(await HomePage());

    expect(screen.getByRole("region", { name: "Expediente" })).toHaveTextContent(
      `1/${done.total}`,
    );
    expect(
      screen.getByRole("img", {
        name: `Progreso por sesión: 1 de ${done.total} sesiones hechas`,
      }),
    ).toBeInTheDocument();
  });

  it("la siguiente sesión avanza a la primera pendiente", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };
    mocks.completed = { ids: [firstSession.id], unavailable: false };

    render(await HomePage());

    expect(secondSession).toBeDefined();
    expect(screen.getByRole("region", { name: "Tu siguiente sesión" })).toHaveTextContent(
      secondSession?.title ?? "",
    );
  });

  it("si Supabase no responde, la pantalla se ve igual y avisa", async () => {
    mocks.auth = { user: null, unavailable: true };
    mocks.completed = { ids: [], unavailable: true };

    render(await HomePage());

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("dataViz");
    expect(screen.getByText(/No se ha podido cargar tu progreso/)).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(getSubjects().length);
  });
});
