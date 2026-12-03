# Datos y cuentas — Supabase

Decisión tomada: **Supabase** (plan Free) para cuentas y seguimiento.
Razones: Postgres de verdad, autenticación incluida, RLS para que cada persona
sólo vea lo suyo, y el esquema se versiona como SQL en el repo.

## 1. Reparto: qué es estático y qué va a la base de datos

| Dato | Dónde | Por qué |
| --- | --- | --- |
| Asignaturas, sesiones, recursos (el temario) | `content/campus.json`, en el repo | No cambia por persona. Y si el proyecto Free se pausa por inactividad, el campus sigue navegable. |
| Cuenta de la persona | Supabase Auth (`auth.users`) | Lo gestiona Supabase. |
| Qué sesiones ha hecho | Tabla `session_progress` | Es lo único verdaderamente de cada persona. |

## 2. Esquema

Una tabla. Una fila significa «esta persona ha hecho esta sesión»; desmarcar
borra la fila.

```sql
-- supabase/migrations/0001_progreso.sql

create table public.session_progress (
  user_id      uuid        not null references auth.users (id) on delete cascade,
  session_id   text        not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, session_id)
);

comment on table public.session_progress is
  'Sesiones del campus marcadas como hechas. session_id referencia content/campus.json.';

alter table public.session_progress enable row level security;

create policy "cada uno ve su progreso"
  on public.session_progress for select
  using (auth.uid() = user_id);

create policy "cada uno marca su progreso"
  on public.session_progress for insert
  with check (auth.uid() = user_id);

create policy "cada uno desmarca su progreso"
  on public.session_progress for delete
  using (auth.uid() = user_id);

create index session_progress_user_idx on public.session_progress (user_id);
```

2.1 **RLS activado y tres políticas explícitas** (directriz 5.3). No hay
política de `update`: marcar y desmarcar son `insert` y `delete`.

2.2 `session_id` es `text` y **no** tiene clave ajena: el catálogo de sesiones
es un fichero del repo, no una tabla. Quien valide que el id existe es la app,
contra `content/campus.json`, **antes** de escribir (directriz 5.2).

2.3 La clave primaria compuesta evita duplicados: marcar dos veces la misma
sesión no crea dos filas.

## 2.6 El cuaderno: notas por sesión

El campus incorpora el cuaderno que hasta ahora vivía fuera, en un fichero
suelto. Una nota por persona y sesión, escrita en la pantalla de la sesión.

```sql
-- supabase/migrations/0002_notas.sql

create table public.session_notes (
  user_id    uuid        not null references auth.users (id) on delete cascade,
  session_id text        not null,
  body       text        not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, session_id)
);

comment on table public.session_notes is
  'Cuaderno del campus: una nota por persona y sesión. session_id referencia content/campus.json.';

alter table public.session_notes enable row level security;

create policy "cada uno ve sus notas"
  on public.session_notes for select
  using (auth.uid() = user_id);

create policy "cada uno escribe sus notas"
  on public.session_notes for insert
  with check (auth.uid() = user_id);

create policy "cada uno edita sus notas"
  on public.session_notes for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "cada uno borra sus notas"
  on public.session_notes for delete
  using (auth.uid() = user_id);

create index session_notes_user_idx on public.session_notes (user_id, updated_at desc);
```

2.6.1 **Aquí sí hay `update`**, al revés que en `session_progress`: una nota se
reescribe, no se marca y se desmarca. Guardar es un `upsert` sobre la clave
primaria; vaciarla del todo **borra la fila**, para no dejar notas vacías.

2.6.2 Mismas reglas que el progreso: `session_id` validado contra
`content/campus.json` antes de escribir (directriz 5.2), RLS con políticas
explícitas (5.3), y el acceso a datos en `src/lib/` (5.1).

2.6.3 **Límite de tamaño**: la nota se corta en 10.000 caracteres antes de
llegar a la base de datos, y la interfaz lo dice. Es un campo de texto libre
en un proyecto de plan gratuito; sin tope, una pegada accidental puede meter
megas.

2.6.4 **Sin JavaScript**, como todo lo demás: un `<form>` con su Server Action
y un botón de guardar. Nada de autoguardado, que exigiría cliente y además
escribe en la base de datos en cada tecla.

2.6.5 El índice va por `(user_id, updated_at desc)` porque la pantalla
`/cuaderno` lista las notas de una persona por orden de edición.

## 3. Autenticación

3.1 **Email y contraseña.** Es lo que permite entregar un usuario de prueba,
que la prueba técnica pide. Sin OAuth: añadiría configuración de terceros sin
aportar nada aquí.

3.2 **Confirmación por email desactivada** en el panel de Supabase
(*Authentication → Sign In / Providers → Confirm email*: off). Decisión
consciente: quien revise la prueba puede crear una cuenta y ver el seguimiento
funcionando en el momento. Lo protege RLS, no la confirmación.

3.3 **Registro abierto.** El riesgo es que alguien cree cuentas basura; el daño
máximo es filas en `session_progress` que sólo ve su dueño. Asumido a cambio de
que la app se pueda probar sin credenciales.

3.4 La sesión se mantiene con **`@supabase/ssr`** y cookies, que es lo que
funciona con el App Router: cliente de servidor para Server Components y rutas,
cliente de navegador para lo interactivo, y refresco en el middleware.

3.5 **Sin `service_role` en la app.** Todo se hace con la clave anónima más
RLS. Si algún día hiciera falta, iría sólo en servidor y nunca con prefijo
`NEXT_PUBLIC_` (directriz 1.3).

## 4. Qué ve quien no ha entrado

4.1 El campus **se puede mirar sin cuenta**: temario, sesiones y recursos son
contenido estático. Sin cuenta no hay progreso: las casillas invitan a entrar.

4.2 La URL de producción tiene que cargar en incógnito sin pedir nada (es
requisito de la prueba): por eso la portada no está detrás del login.

## 5. Lo que tiene que hacer Carlos en el panel

1. **supabase.com** → *New project*, plan **Free**. Región Europa (`eu-west-3`
   o similar). Guardar la contraseña de la base de datos en su gestor.
2. *Project Settings → API*: copiar **Project URL** y la **anon / publishable
   key** a `.env.local` (`cp .env.example .env.local`).
3. *Authentication → Sign In / Providers → Email*: activado, y **Confirm email
   desactivado**.
4. *SQL Editor*: pegar y ejecutar `supabase/migrations/0001_progreso.sql`.
5. *Authentication → Users → Add user*: crear el usuario de prueba de la
   entrega (por ejemplo `demo@dataviz-camp.dev`) con «Auto Confirm User»
   marcado. La contraseña se anota fuera del repo.
6. Comprobar en *Table Editor* que `session_progress` existe y que el escudo de
   RLS aparece activado.

Ninguno de estos pasos lo hace un agente: la cuenta es de Carlos.
