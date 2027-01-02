# Study Space ENEM 2027

Plataforma pessoal de estudos para o ENEM 2027.

## Acesso

Site publicado: https://misats.github.io/studyenem/

## Salvamento dos estudos

- O progresso é salvo automaticamente no armazenamento local do navegador deste aparelho.
- Para trocar de aparelho ou navegador, use **Baixar backup** e depois **Importar backup**.
- Não limpe os dados do navegador antes de exportar um backup.

## Sincronização na nuvem (configuração necessária)

A sincronização entre aparelhos depende da configuração do projeto Supabase. Ela não é ativada apenas por publicar o site.

1. No Supabase, abra **SQL Editor** e execute o arquivo `supabase/setup.sql`.
2. Em **Authentication → URL Configuration**, configure a Site URL e as Redirect URLs com:
   `https://misats.github.io/studyenem/`
3. No site, abra o ícone de nuvem, crie uma conta e confirme o e-mail, se solicitado.
4. Entre com a mesma conta nos aparelhos que deseja sincronizar.

A tabela de backup usa Row Level Security para restringir os dados à própria conta. O código do site deve conter somente a chave pública (*publishable*), nunca uma chave `secret` ou `service_role`.

## Reorganização de pendências

Atividades pendentes de até 3 dias de atraso permanecem na data original e recebem uma marcação. O botão **Reorganizar pendências** permite movê-las após confirmação; acima de 3 dias, o site propõe a reorganização automaticamente, também com confirmação. A redistribuição preserva a data inicial e as atividades concluídas, respeita o limite de 2 atividades por dia e não atribui novas tarefas aos domingos. Atividades de domingo já existentes permanecem intactas.
