# Aceita financiamento e Aceita permuta (DF Imóveis)

## Situação atual (conferida no código)

- `src/lib/feed-dfimoveis.ts`, linha 220: `lines.push(tag("AceitaFinanciamento", 1))` — valor fixo, enviado em todos os imóveis.
- `AceitaPermuta` não é enviada hoje.
- Não existe nenhum campo no formulário nem coluna correspondente no feed (`SELECT_COLUMNS`, linhas 72–103).

## O que será feito

### 1. Banco (você aplica)

Novo arquivo `supabase-migrations/2026-12-03-accepts-financing-trade.sql`:

```sql
alter table public.properties
  add column if not exists accepts_financing boolean,
  add column if not exists accepts_trade boolean;
```

As duas colunas ficam NULL ("não informado") em todos os imóveis existentes. Eu não executo nada no banco e não publico até você avisar que as colunas existem.

### 2. Formulário do imóvel

Logo abaixo do campo "Valor de venda" (seção de dados comerciais, fora dos blocos por portal), dois campos de três estados:

```text
Aceita financiamento:  ( ) Não informado  ( ) Sim  ( ) Não
Aceita permuta:        ( ) Não informado  ( ) Sim  ( ) Não
```

- Padrão ao criar e ao abrir imóveis antigos: "Não informado".
- Não são obrigatórios e não entram no painel de prontidão nem no resumo de erros.
- Usam o componente de seleção única já existente no projeto, com os mesmos rótulos e tokens do restante do formulário.
- Aparecem para venda e para aluguel (o envio depende só do que você marcar).

### 3. Feed do DF Imóveis

- Incluir `accepts_financing` e `accepts_trade` na lista de colunas lidas.
- Trocar o valor fixo por:
  - Sim → `<AceitaFinanciamento>1</AceitaFinanciamento>`
  - Não → `<AceitaFinanciamento>0</AceitaFinanciamento>`
  - Não informado → tag omitida
- Mesma regra para `<AceitaPermuta>`, posicionada logo depois de `AceitaFinanciamento` (antes das características e de `<Fotos>`).

## O que não muda

- Feeds do Wimóveis e do ZAP, `feed-common.ts`, `evaluateReadiness`, `isReady`, blocos por portal.
- Nada de AceitaPet.
- Nenhum filtro público de "aceita financiamento" (continua proibido no projeto): o dado só existe no painel e no XML.

## Verificação

1. Antes de mexer, salvar cópia dos três feeds atuais.
2. Depois: Wimóveis e ZAP idênticos às cópias; os três com XML bem formado.
3. DF Imóveis com colunas NULL: nenhuma ocorrência de `AceitaFinanciamento` nem `AceitaPermuta`; o resto do arquivo igual à cópia.
4. Teste automático da regra de três estados (true → 1, false → 0, null → sem tag) junto dos testes existentes em `src/lib/feed-dfimoveis.test.ts`.
5. Sim/Não/Não informado pelo formulário: não consigo entrar no painel pelo navegador de teste; esse passo fica com você depois do SQL.

## Detalhes técnicos

- `feed-dfimoveis.ts`: adicionar os dois campos em `FeedProperty` e `SELECT_COLUMNS`; pequena função exportada `dfFlag(value: boolean | null | undefined): 0 | 1 | null` usada com `tagOptional`. Atenção: `tagOptional` não pode descartar o `0` — conferir e, se descartar, emitir com `tag` quando o valor não for null.
- `PropertyForm.tsx`: `FormValues.accepts_financing` / `accepts_trade` como `"" | "sim" | "nao"`; `toForm` converte boolean/null; `toPayload` grava `true` / `false` / `null`. Campos com `RadioGroup` de `@/components/ui/radio-group`.
- Enquanto as colunas não existirem no banco, o feed do DF Imóveis e o salvar do formulário falham — por isso a ordem: SQL primeiro, publicação depois.
