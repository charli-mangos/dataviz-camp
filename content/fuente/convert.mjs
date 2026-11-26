import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(process.argv[2], "utf8");
const data = new Function(`${src}\nreturn { GUIDE, SUBJ, KIND, R, SESS };`)();

const out = {
  _origen:
    "Extraído literalmente del artifact de Claude «Campus Dataviz» (claude.ai/artifact/VhRegQR9dHh5LMT4qGfQvP). No editar a mano sin anotar el cambio.",
  guia: data.GUIDE,
  tiposDeRecurso: data.KIND,
  subjects: data.SUBJ.map((s) => ({
    id: s.id,
    name: s.name,
    description: s.d,
    deliverable: s.ent,
  })),
  resources: Object.values(data.R).map((x) => ({
    id: x.id,
    subjectId: x.s,
    name: x.n,
    url: x.u,
    cost: x.c,
    kind: x.k,
  })),
  sessions: data.SESS.map((x) => ({
    id: x.id,
    subjectId: x.s,
    number: x.n,
    type: x.t,
    title: x.title,
    steps: x.steps,
    resourceIds: x.res,
    activityCode: x.act || null,
    flag: x.flag || null,
    outcome: x.out || null,
  })),
};

writeFileSync(process.argv[3], JSON.stringify(out, null, 2) + "\n");

const ids = new Set(out.resources.map((r) => r.id));
const huerfanos = out.sessions.flatMap((s) =>
  s.resourceIds.filter((id) => !ids.has(id)).map((id) => `${s.id} → ${id}`),
);
console.log("asignaturas:", out.subjects.length);
console.log("sesiones:   ", out.sessions.length);
console.log("recursos:   ", out.resources.length);
console.log("entregas:   ", out.sessions.filter((s) => s.flag === "ent").length);
console.log("hitos:      ", out.sessions.filter((s) => s.flag === "hito").length);
console.log("ids de sesión duplicados:", out.sessions.length - new Set(out.sessions.map((s) => s.id)).size);
console.log("referencias a recursos inexistentes:", huerfanos.length ? huerfanos : "ninguna");
