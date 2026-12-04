# Aplicar a migração de financiamento e permuta

## Escopo
Adicionar apenas as duas colunas solicitadas em `public.properties` no banco externo de produção, preservando o stack atual. Não alterar formulário, feeds, anúncios ou publicar o site.

## Acesso necessário
A migração já existe em `supabase-migrations/2026-12-03-accepts-financing-trade.sql`. Nesta sessão, `PGHOST` está ausente e não há ferramenta de execução SQL disponível para esse banco externo. As credenciais da API disponíveis não equivalem a uma conexão SQL.

Nenhuma migração foi executada e nenhum resultado de consulta foi obtido. A execução fica bloqueada até haver acesso SQL autorizado ao banco de produção; aprovar este plano não fornece esse acesso. Não conectar Lovable Cloud nem criar outro banco.

## Execução quando o acesso estiver disponível
1. Confirmar que a conexão corresponde ao banco externo de produção.
2. Executar exatamente:

```sql
alter table public.properties
  add column if not exists accepts_financing boolean,
  add column if not exists accepts_trade boolean;
```

3. Rodar a consulta solicitada:

```sql
select column_name, data_type, is_nullable
from information_schema.columns
where table_name = 'properties'
  and column_name in ('accepts_financing', 'accepts_trade');
```

4. Mostrar o resultado real, sem substituí-lo por um resultado esperado. Confirmar sucesso somente se houver duas linhas, ambas `boolean` e `is_nullable = YES`, e confirmar que pertencem ao schema `public`.
5. Se ocorrer falha, apresentar a mensagem de erro exata, sem declarar sucesso.

## Critério de conclusão
As duas colunas existem em produção como booleanos que aceitam NULL, comprovadas pela consulta. Nenhum valor dos anúncios será modificado por esta migração.