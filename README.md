# Study Space ENEM 2027

Plataforma de estudos para o ENEM 2027.

## Backup e sincronização na nuvem

O progresso é salvo automaticamente no armazenamento local do navegador. Para manter
uma cópia privada na nuvem e sincronizar entre aparelhos:

1. No Supabase, abra **SQL Editor**, cole o conteúdo de `supabase/setup.sql` e execute.
   A tabela usa Row Level Security: cada conta só pode acessar o próprio backup.
2. Em **Authentication → URL Configuration**, defina como **Site URL** e URL permitida:
   `https://misats.github.io/Study-Space-ENEM-2027/`
3. Abra o site, toque no ícone de nuvem, crie uma conta e confirme o e-mail. Entre
   com a mesma conta nos outros aparelhos; o progresso será sincronizado
   automaticamente. O primeiro login mescla os dados locais com os da nuvem.
4. Use **Baixar backup JSON** para manter também uma cópia independente. O arquivo
   pode ser importado pela mesma janela de backup.

O site usa apenas a chave pública `publishable` do Supabase. Nunca coloque uma chave
`secret` ou `service_role` no código ou no repositório.

## Reorganização de atrasos

Atividades pendentes de até 3 dias de atraso continuam na data original e recebem
uma marcação discreta. O botão **Reorganizar pendências** permite movê-las após
confirmação; acima de 3 dias, o site propõe a reorganização automaticamente,
também pedindo confirmação. A redistribuição mantém a data inicial, preserva as
conclusões, respeita o limite de 2 atividades por dia e não atribui novas tarefas
a domingos. As atividades de domingo já existentes permanecem intactas.
