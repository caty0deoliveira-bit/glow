-- 005 · Perfil básico junto a cada opinión (30/11/2026, pedido por Caty)
-- Sexo, rango de edad, país, tipo de piel Baumann, plan, pasos y presupuesto; nombre y email solo si la usuaria
-- ya los dejó en «¿Quieres que Caty te escriba?». Nunca etapa hormonal, enfermedades, medicamentos ni fotos.
-- La usuaria ve exactamente qué se envía y puede desmarcarlo.
alter table public.opiniones add column if not exists perfil jsonb
  check (perfil is null or (jsonb_typeof(perfil) = 'object' and pg_column_size(perfil) <= 2000));
grant insert (perfil) on public.opiniones to authenticated;
