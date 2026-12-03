-- Aceita financiamento / Aceita permuta. NULL = "não informado" (intencional).
alter table public.properties
  add column if not exists accepts_financing boolean,
  add column if not exists accepts_trade boolean;
