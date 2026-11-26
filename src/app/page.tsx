export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-12 sm:px-10">
      <p className="text-sm font-medium uppercase tracking-widest text-foreground/60">
        Campus virtual
      </p>

      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Data Viz Camp
      </h1>

      <p className="max-w-prose text-lg leading-relaxed text-foreground/80">
        Andamiaje listo. Los módulos y lecciones del campus se irán montando
        paso a paso sobre esta base.
      </p>

      <ul className="flex flex-col gap-3 text-base text-foreground/70">
        <li>Next.js (App Router) + TypeScript + Tailwind</li>
        <li>Tests con Vitest y Testing Library</li>
        <li>Diseño táctil, con la tablet como dispositivo principal</li>
      </ul>
    </main>
  );
}
