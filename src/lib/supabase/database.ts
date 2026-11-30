/**
 * Forma de las tablas de Supabase, escrita a mano a partir de la migración
 * `supabase/migrations/0001_progreso.sql`.
 *
 * Sirve de parámetro de tipo del cliente, así que `insert` y `delete` se
 * comprueban en compilación y las filas que vuelven llegan tipadas en vez de
 * sueltas (directriz 2.2). Hay una sola tabla y no hay vistas ni funciones.
 *
 * No hay `Update` con valores: marcar es `insert` y desmarcar es `delete`
 * (`docs/DATOS.md` 2.1), pero el tipo lo exige el cliente, así que se declara
 * con todo opcional y nadie lo usa.
 */

export type SessionProgressRow = {
  user_id: string;
  session_id: string;
  completed_at: string;
};

export type Database = {
  public: {
    Tables: {
      session_progress: {
        Row: SessionProgressRow;
        Insert: {
          user_id: string;
          session_id: string;
          /** Lo pone la base de datos (`default now()`). */
          completed_at?: string;
        };
        Update: Partial<SessionProgressRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};

/** Nombre de la tabla del progreso, en un solo sitio. */
export const SESSION_PROGRESS_TABLE = "session_progress";
