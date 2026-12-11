# PROMPT MESTRE — MALAMAN PORTFOLIO V2 | ENTREGA FUNCIONAL

> **Papel:** Atue como engenheiro de software sênior, designer de interface e responsável de QA. Execute autonomamente, de ponta a ponta, as próximas etapas do projeto **Malaman Portfolio**. Sua missão é entregar uma versão final para homologação, funcional e visualmente consistente, não apenas esboços, um plano ou componentes desconectados.
>
> **Ordem obrigatória de prioridade:** **(1) funcionalidades reais, (2) autenticação/segurança, (3) responsividade e acessibilidade, (4) desempenho, (5) acabamento visual**. A estética é imprescindível, mas não pode sacrificar funcionamento ou segurança.

## 0. Contexto, fontes e estado atual

- Projeto em **HTML5, CSS3 e JavaScript Vanilla com ES Modules**. Não introduza React, TypeScript, Next.js ou um backend próprio. Node pode ser usado apenas como ferramenta local de testes, se necessário.
- Estrutura existente dentro de `WebsiteIA/` (confirme). Site atual publicado em `https://carlos-malaman.vercel.app`, ainda **sem domínio próprio**.
- Repositório GitHub: `jhenriquepro/portfolio-carlos-malaman`. Não pressuponha que o GitHub remoto contenha a branch local atual.
- Ler na íntegra `WebsiteIA/docs/requisitos.txt` e `WebsiteIA/docs/PLANO_IMPLEMENTACAO_MALAMAN.md` (ou localizar os arquivos equivalentes), além do projeto real. Priorizar **as decisões mais recentes deste prompt** em caso de divergência.
- Já houve Fase 1 e Etapa 1C. Segundo o último relatório, branch de trabalho `refactor/etapa-1-estrutura-base`, último commit local `525a3bb`, `main` em `f1d63ef`. **Verifique o estado real; não confie cegamente no relatório**.
- Já existem módulos `config.js`, `i18n.js`, `navigation.js`, `shorts.js`, `main.js`, `videos.data.js`, `video-utils.js`, `player.js`, `portfolio.js`; preservar e evoluir o trabalho, sem retroceder.
- A Etapa 1C já implementou seis vídeos horizontais, quatro Shorts únicos, thumbnails leves, modal acessível 16:9/9:16 e players somente sob demanda; verifique e preserve seus testes.
- Leia **todas as sete imagens** em `WebsiteIA/docs/referencias/`. Elas representam referências visuais, não assets licenciados a copiar para o produto. Consulte especialmente `WebsiteIA/docs/referencias/LEIA-ME.md`.

## 1. Direção visual — fusão das duas referências

Referências: `threshold-editor.com/pt` e `manuedit.com/#projetos`, com capturas anexadas à pasta. Não copiar marcas, mascotes/gatos, fotos, logotipos, layouts pixel a pixel nem textos desses sites. Incorporar **princípios de composição**, criando identidade própria de Carlos Malaman.

### O que absorver de **Threshold Editor**
- Fundo predominantemente preto e camadas de grafismos escuros, textura sutil tipo halftone/noise, profundidade e iluminação pontual.
- Alto contraste, hierarquia tipográfica forte, títulos grandes e objetivos.
- Cards com linhas finas, brilho controlado em hover, botões com CTA forte, interações de expansão/zoom discretas.
- Elementos de interface editorial/tech, porém leves; sem imitação de produto ou UI de downloads.

### O que absorver de **Manu Edit**
- Tons púrpura/violeta em gradientes escuros com destaques âmbar/laranja.
- Distribuição clara entre clientes/canais, portfólio, provas de autoridade e contato.
- Cards de portfólio com thumbnails expressivas, estética criativa, detalhes de interface e sensação de navegação contínua.
- Referência à barra de progresso/seções na parte inferior: usar **apenas se puder ser implementada de modo simples, acessível e sem competir com a navegação atual**. É opcional; nunca bloquear entrega por ela.
- Não copiar tela de loading longa, desenhos de gatos, animações ornamentais pesadas ou filtros/categorias não solicitados.

### Identidade final Malaman
- **Dark · geek · editorial · cinematográfico · autoral**, sem aparência de template gerado por IA.
- Paleta indicativa (ajustável por bom julgamento): fundo #090710; superfícies #150E21 e #20142E; violeta #7134AD; âmbar/laranja #FF9B32; vermelho coral #F04456 para destaques pontuais; texto #F6F2FA; secundário #BBAFC7.
- **Violeta e âmbar** como identidade principal; vermelho **apenas como acento**, não transformar tudo em vermelho.
- **Manter as famílias tipográficas existentes Raleway e Roboto**. Harmonizar pesos, espaços e escala; não incorporar fontes adicionais desnecessariamente.
- Espaçamento generoso, bordas moderadamente arredondadas, grafismos discretos, sombras suaves. Evitar excessos de glow, glassmorphism, emojis decorativos e gradientes aleatórios.
- Criar tokens CSS para cores, tipografia, raios e espaçamento. Responsividade sem overflow e contraste legível.
- Desktop é prioridade estética; mobile precisa ser 100% utilizável.

## 2. Experiência pública final e seções

### Cabeçalho e navegação
- Manter navegação intuitiva entre Home, Portfólio, Shorts e Contato, com links âncora e controles de rolagem existentes quando úteis; preservar menu mobile e troca EN/PT com persistência.
- Inglês como idioma padrão, português completo como alternativo. Nenhum texto truncado ou misturado; atualizar também `document.title`, `lang`, textos acessíveis e estados dinâmicos.
- Opcional: navegador de seções segmentado e discreto no rodapé da viewport **somente desktop**, se não adicionar complexidade, duplicação confusa ou obstáculo ao conteúdo/modal.

### Hero/Home
- Carlos Malaman deve aparecer com foto e assinatura visual preservadas, headline curta com personalidade relacionada a storytelling/edição. Mostrar o CTA **View Portfolio** de imediato.
- Prever um **showreel único, em loop, sem áudio** como atmosfera do Hero, com `<video muted autoplay loop playsinline>` **somente quando houver arquivo local real e otimizado**, pôster local e overlay para legibilidade. Respeitar `prefers-reduced-motion`, Data Saver e carregamento lento; não exigir vídeo para mostrar a Home.
- **Se showreel/pôster não existirem:** usar hero com arte CSS leve e composição forte, sem link quebrado, vídeo inventado, tela preta ou placeholder visual tosco; registrar na documentação onde inserir `showreel.webm/mp4` e poster. Não gerar nem baixar material de terceiros sem permissão.
- CTAs desejados: **Portfolio** e **YTJobs**. **Não inventar URL do YTJobs**; configurar como campo opcional e, se ausente, destacar **Portfolio + Contact/Discord** sem botão morto. Link para Discord deve ser verificado como URL configurada; avisar se a validade do convite não puder ser comprovada.
- Manter apresentação breve de serviços já oferecidos: Video Editing, Motion Design e Sound Design; não anunciar 3D como serviço atual.

### Portfólio
- **Seis vídeos horizontais iniciais**, número futuro flexível. Grid responsivo, priorizando imagens grandes e narrativa visual. Sem filtros por categoria e sem descrições longas.
- Cards devem mostrar título, duração e ferramentas quando disponíveis; destaque visual controlado para `featured`. Hover dá leve escala à thumb e exibe CTA/play overlay, **sem carregar player no hover**.
- Vídeo abre modal existente acessível e carrega iframe somente depois do clique; não regredir segurança ou performance da Etapa 1C. Garantir thumbnails, player, `startSeconds`, foco/teclado e fallback YouTube.
- Exibir estados de carregamento, vazio e erro sem deixar a página quebrada.

### Shorts/Reels
- Preservar **carrossel de duas faixas**, quatro Shorts originais, vídeos 9:16, autoplay do movimento quando permitido, controle pausa/retomar, drag e navegação acessível.
- Usar thumbnails e modal 9:16. Clones não podem ser focáveis, duplicados por leitores de tela nem disparar player involuntariamente durante drag.
- O cadastro poderá, inicialmente, aceitar links YouTube; Instagram/TikTok podem ser links externos validados, sem prometer embed uniforme. Se não houver tempo para provedores adicionais, documentar como melhoria posterior, sem quebrar o fluxo atual.

### Autoridade / canais
- Criar seção compacta de **canais/clientes com autorização de divulgação** quando houver dados reais fornecidos. Disponibilizar estrutura configurável local (somente código; admin continua exclusivo para vídeos), com nome, logo permitido e link validado.
- **Não inventar clientes, depoimentos, números de inscritos, resultados, avaliações, badges de verificação ou métricas.** Se faltarem insumos, ocultar cards/seção vazia elegantemente e documentar como habilitar. Não publicar dados privados de clientes.
- Depoimentos são opcionais; não construir carrossel de feedback sem conteúdo real autorizado.

### Contato
- **Discord como contato primário**, botão de e-mail com `mailto:` como secundário e X/Twitter como opção de apoio se o link existente for válido. Não recolocar formulário antigo, EmailJS, anexos ou WhatsApp.
- Chamada clara para enviar link de vídeo de referência e uma descrição breve no contato posterior, não exigir esses dados dentro do site.
- Contato responsivo, claro e acessível.

## 3. Firebase + painel real `/admin` (parte crítica)

**Entregável obrigatório:** o editor consegue autenticar-se com e-mail e senha e **adicionar, editar, remover, reordenar e publicar/despublicar** vídeos sem abrir arquivos, sem fazer commit e sem redeploy.

### Arquitetura de dados
- Preservar ES Modules e criar serviço `firebase.js`, repositório `videos.repository.js`, interface em `admin/index.html` e módulos JS/CSS administrativos. Adaptar nomenclatura à estrutura real e evitar duplicação.
- Firestore como fonte de verdade dos vídeos publicados. Coleção sugerida: `videos` com `type` (`portfolio`/`short`), `platform`, `sourceUrl` ou ID validado, `title`, `durationSeconds`, `tools` (array), `featured`, `sortOrder`, `published`, `startSeconds` (opcional). ID estável; registros podem incluir `createdAt`/`updatedAt` técnicos, sem exibir dados pessoais.
- Leitura pública **somente de `published == true`**, ordenação consistente e renderização escapada por DOM/textContent. Administrador autenticado lê inclusive rascunhos.
- Manter `videos.data.js` **como fallback somente de leitura enquanto Firebase não estiver configurado**, permitindo rodar a versão local. Uma vez configurado Firebase, não mascarar coleções vazias nem falhas com dados antigos sem informar; apresentar estados corretos.
- Criar fluxo documentado e **idempotente** para importar os seis vídeos e quatro Shorts existentes para o Firestore após configuração, acionado apenas por um administrador autenticado. Não importar duplicado, sobrescrever conteúdo remoto sem confirmação nem criar credenciais de serviço no frontend.
- Se o Firestore permitir, usar listener em tempo real para que alterações administrativas sejam refletidas para visitantes sem deploy. Evitar renderizações duplicadas e vazamento de listeners.

### Auth e autorização
- Firebase Authentication **Email/Senha**, **sem registro público** de novos usuários. Apenas um administrador autorizado, identificado pelo **UID do Firebase Auth**, nunca apenas por um e-mail informado no frontend.
- Criar `firestore.rules` restritivas: leitura pública somente dos publicados; criação/edição/exclusão somente do UID explicitamente autorizado ou de `admins/{uid}` provisionado manualmente com escrita proibida para clientes; negar escrita a usuários anônimos ou autenticados não autorizados. Validar tipos e campos sensíveis quando possível.
- Não aceitar HTML de embed arbitrário. Aplicar whitelist/normalização do domínio YouTube antes de criar players, rejeitar URLs inválidas e protocolos inseguros.
- No `/admin`, bloquear operações sem sessão; exibir login, logout, estado de carregamento, mensagens de erro e revalidação de autorização. Uma restrição visual no cliente não substitui regras no servidor.
- Não incluir senhas, private keys, tokens de serviço ou segredos no Git. Firebase Web API Key pública **não é senha**, mas nenhuma credencial privilegiada deve estar no cliente. Provisionamento inicial do administrador deve ser explicado na documentação com passos exatos.
- Se Firebase ainda não estiver criado/configurado: **implementar todo o painel e serviço reais mesmo assim**, deixar configuração pública pendente claramente documentada e apresentar estado de configuração necessário (não simular autenticação real com senha fixa). Distinguir funcionalidades testadas de funcionalidades ainda não validadas em ambiente real.

### Operações da interface
- Tabela/lista com miniatura, título, tipo, status, ordem e ações. Cadastro/edição com URL, título, duração, ferramentas, tipo, início, destaque e publicação.
- Validação client-side com mensagens claras; visualização prévia sem execução automática de scripts externos; feedback de gravação e erro.
- Ordenação por controles **subir/descer** é suficiente e mais simples que drag-and-drop. Confirmar exclusão; fornecer opção de despublicar como alternativa segura.
- Visual consistente com site público, mas interface de gestão objetiva, funcional e com foco teclado.

## 4. Rotas, hospedagem e versionamento

- **Preservar a configuração existente do Root Directory `WebsiteIA/` na Vercel, caso confirmada.** Garantir que `https://<host>/admin` e `/admin/` resolvam a `admin/index.html` via rotas/rewrite compatíveis (configurar apenas o necessário e testar). Sem domínio novo por ora.
- Não migrar hospedagem, comprar domínio, alterar DNS nem efetuar deploy de produção automaticamente. Se necessário, sugerir hospedagem alternativa depois da entrega.
- Git: preservar `main` e backups; trabalhar na branch existente apropriada ou criar nova branch de feature a partir do trabalho já realizado. Commits pequenos, com mensagens claras por etapa interna; não fazer force push, rebase destrutivo ou merge em `main`.
- Push para branch de trabalho **se houver acesso e não causar publicação automática**, caso contrário manter commits locais e documentar. Não expor segredos via logs ou arquivos versionados.
- Manter uma arquitetura simples, legível, sem bundler/framework obrigatório; no máximo dependências justificadas e mínimas (Firebase SDK modular, ferramentas de teste opcionais).

## 5. Requisitos de qualidade e testes reais

- Performance: thumbnails leves + iframes sob demanda; nenhuma requisição de player YouTube no carregamento inicial; evitar vídeo de Hero pesado bloqueando paint. Verificar `load`, LCP, CLS e console em condições comparáveis. Não prometer 1s em qualquer rede.
- Acessibilidade: semântica correta, `alt`, labels ARIA, foco visível, Escape e foco no modal, foco restaurado, controle de movimento, teclado, contraste, `prefers-reduced-motion`.
- Mobile: testar pelo menos 375px e 390px, tablet e desktop 1280/1440px. Sem overflow horizontal, menu funcionando, carrossel arrastável, cards legíveis.
- Traduções: EN/PT para público e estados relevantes do admin, com fallback seguro. Preservar localStorage, sem flashes de idioma.
- Segurança: testar acesso `/admin` anônimo, usuário não autorizado, UID administrador, leitura publicada vs. não publicada e tentativa de escrita inválida. Se não for possível testar o Firebase real por falta de credenciais, testar lógica localmente e registrar claramente a limitação; não declarar segurança comprovada sem testar regras.
- SEO inicial: título/meta description EN/PT adequados, Open Graph básico, favicon, links válidos, heading hierarchy e conteúdo textual indexável. `robots.txt` e sitemap só quando rota pública efetiva estiver definida. Proibir indexação do `/admin` sem tratar isso como mecanismo de segurança.
- Validar links externos e não inventar contatos, YTJobs, clientes ou resultados.
- Rodar teste real em browser, não só `node --check`. Implementar/salvar smoke tests e um checklist reproduzível. Identificar e corrigir bugs descobertos antes de encerrar.

## 6. Forma de execução — máxima autonomia

1. **Inspecione arquivos e estado Git**, documentações, screenshots e módulos existentes. Faça diagnóstico rápido internamente; **não pare para pedir aprovação intermediária**.
2. Execute, autonomamente, em **fases internas**: (A) redesign público, (B) Firebase e regras, (C) painel administrativo, (D) integração de dados e migração, (E) QA/ajustes finais. Faça commits conforme necessário e mantenha site funcional após cada fase.
3. Quando faltarem dados não técnicos (showreel, YTJobs, canais autorizados, Firebase config, UID), escolha fallback elegante e **implemente a estrutura que dependa deles**. Não invente dados, não deixe CTAs quebrados e **não interrompa o restante do trabalho**.
4. Se algo for muito complexo/dispensável (tela de loading elaborada, progress bar animada, ilustrações próprias, efeitos 3D, animação de reprodução no hover), **descarte ou simplifique**. Jamais sacrifique P0 para embelezamento.
5. Instalações e mudanças locais não destrutivas estão autorizadas quando necessárias. **Peça intervenção do usuário apenas para ações externas sensíveis ou impossíveis de automatizar com segurança**, como criar/prover credenciais, configurar billing, alterar DNS, conceder acesso a serviços, publicar em produção ou destruir dados.
6. Se alguma etapa estiver bloqueada, continue todas as demais. **Não declare concluído o que depende de configuração ou testes reais ainda não realizados**.
7. **Conclua o máximo possível em uma única execução**. Só apresente a mensagem final quando tiver implementado e testado tudo o que for possível no ambiente atual, ou quando houver bloqueio técnico real incontornável.

## 7. Critérios de aceitação que definem produto pronto

- Home nova e profissional, com identidade dark/púrpura/âmbar e influência sutil de contraste da Threshold, sem copiar telas.
- Site público funcional e responsivo em EN/PT; navegadores e menus corretos; seis projetos e quatro Shorts existentes preservados.
- Performance da Etapa 1C preservada: **nenhum iframe inicialmente**, modal acessível funcionando para vídeo horizontal/vertical e fechamento interrompendo reprodução.
- `/admin` com UI real, login e controles de CRUD/ordenação/publicação operando contra Firestore **quando configurado**; regras impedem gravação não autorizada.
- Alteração de vídeo no painel reflete no site público sem mexer no código ou refazer deploy.
- Sem segredos, clientes falsos, depoimentos fabricados, links fantasmas ou formulários antigos.
- Testes em navegador e relatórios de resultados concretos. Sem erros críticos de console ou 404 de recursos locais.
- Documentação clara de setup Firebase, provisionamento UID, importação inicial, URL `/admin`, deploy e manutenção.

## 8. Entrega final que espero de você

Ao terminar, informe de modo **objetivo e auditável**:

1. **O que está 100% funcional** e o que foi implementado (com principais caminhos de arquivos).
2. **O que ainda exige minha ação**, em lista curtíssima, com passos exatos (ex.: criar projeto Firebase, habilitar e-mail/senha, obter config pública, UID, publicar regras e importar dados; fornecer showreel e URL YTJobs).
3. **Quais testes foram executados** e quais não foram possíveis; resultados de segurança e performance sem afirmações não verificadas.
4. **Branch, commits e status Git**; informar explicitamente que `main` e produção não foram alteradas.
5. **Como abrir e testar localmente** tanto `/` quanto `/admin` e, se disponível, link para preview seguro.
6. Resumo de decisões de design e pequenas pendências opcionais.

**Não responda com apenas um plano. Implemente o produto, faça QA, corrija o que encontrar e entregue uma versão utilizável para homologação, respeitando as salvaguardas acima.**
